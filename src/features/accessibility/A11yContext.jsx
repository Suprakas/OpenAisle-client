import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { storage, STORAGE_KEYS } from '@/lib/storage';
import { authApi } from '@/features/auth/authApi';
import { useAuth } from '@/features/auth/AuthContext';

const A11yContext = createContext(null);

const DEFAULT_PREFS = { highContrast: false, textSize: 'md', reduceMotion: false };

// Accessibility preferences. They are applied as attributes on <html>, and the
// CSS in index.css reacts to them, so the whole app re-themes without re-rendering.
// Guests: saved in localStorage. Logged-in users: also saved to their account.
export const A11yProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const [prefs, setPrefs] = useState(() => ({ ...DEFAULT_PREFS, ...storage.get(STORAGE_KEYS.a11y, {}) }));

  // When a user logs in, their saved account preferences win
  const [syncedFrom, setSyncedFrom] = useState(null);
  if (user?.preferences && user.preferences !== syncedFrom) {
    setSyncedFrom(user.preferences);
    setPrefs({ ...DEFAULT_PREFS, ...user.preferences });
  }

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.contrast = prefs.highContrast ? 'high' : 'normal';
    root.dataset.textSize = prefs.textSize;
    root.dataset.reduceMotion = String(prefs.reduceMotion);
    storage.set(STORAGE_KEYS.a11y, prefs);
  }, [prefs]);

  const value = useMemo(
    () => ({
      prefs,
      update: (changes) => {
        setPrefs((current) => ({ ...current, ...changes }));
        // Best effort: the local change already applied, so a failed save is not shown as an error
        if (isAuthenticated) authApi.updatePreferences(changes).catch(() => {});
      },
      reset: () => {
        setPrefs(DEFAULT_PREFS);
        if (isAuthenticated) authApi.updatePreferences(DEFAULT_PREFS).catch(() => {});
      },
    }),
    [prefs, isAuthenticated],
  );

  return <A11yContext.Provider value={value}>{children}</A11yContext.Provider>;
};

export const useA11y = () => {
  const context = useContext(A11yContext);
  if (!context) throw new Error('useA11y must be used inside <A11yProvider>');
  return context;
};
