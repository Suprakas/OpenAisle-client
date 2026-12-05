import { api } from '@/lib/apiClient';

export const authApi = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (data) => api.post('/auth/register', data),
  me: (options) => api.get('/auth/me', options),
  updateProfile: (data) => api.patch('/users/me', data),
  updatePreferences: (prefs) => api.patch('/users/me/preferences', prefs),
};
