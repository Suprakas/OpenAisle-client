import { api } from '@/lib/apiClient';

export const ordersApi = {
  create: (data) => api.post('/orders', data),
  listMine: (options) => api.get('/orders/me', options),
  get: (id, options) => api.get(`/orders/${id}`, options),
};
