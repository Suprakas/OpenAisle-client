import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { storage, STORAGE_KEYS } from '@/lib/storage';
import { authApi } from './authApi';
import { hasPermission } from './permissions';

const AuthContext = createContext(null);

// Auth state changes rarely and many components read it, so it lives in Context.
// status: 'checking' (validating a saved token) | 'authenticated' | 'guest'
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState(() => (storage.get(STORAGE_KEYS.token) ? 'checking' : 'guest'));

  const clearSession = useCallback(() => {
    storage.remove(STORAGE_KEYS.token);
    setUser(null);
    setStatus('guest');
  }, []);

  const startSession = useCallback(({ user: nextUser, token }) => {
    storage.set(STORAGE_KEYS.token, token);
    setUser(nextUser);
    setStatus('authenticated');
  }, []);

  // On first load, confirm the saved token is still valid
  useEffect(() => {
    if (status !== 'checking') return undefined;
    const controller = new AbortController();
    authApi
      .me({ signal: controller.signal })
      .then(({ user: me }) => {
        setUser(me);
        setStatus('authenticated');
      })
      .catch((error) => {
        if (error.name !== 'AbortError') clearSession();
      });
    return () => controller.abort();
  }, [status, clearSession]);

  // The API client fires this when any request gets a 401
  useEffect(() => {
    window.addEventListener('auth:unauthorized', clearSession);
    return () => window.removeEventListener('auth:unauthorized', clearSession);
  }, [clearSession]);

  // Logging out (or in) in another tab updates this tab too
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key !== STORAGE_KEYS.token) return;
      if (!event.newValue) clearSession();
      else setStatus('checking');
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [clearSession]);

  const value = useMemo(
    () => ({
      user,
      status,
      isAuthenticated: status === 'authenticated',
      login: async (credentials) => startSession(await authApi.login(credentials)),
      register: async (data) => startSession(await authApi.register(data)),
      logout: clearSession,
      updateUser: setUser,
      can: (action) => hasPermission(user?.role, action),
    }),
    [user, status, startSession, clearSession],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>');
  return context;
};
