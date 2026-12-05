import { api } from '@/lib/apiClient';

export const productsApi = {
  list: (params, options) => api.get('/products', { ...options, params }),
  facets: (options) => api.get('/products/facets', options),
  get: (id, options) => api.get(`/products/${id}`, options),
  create: (data) => api.post('/products', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  remove: (id) => api.del(`/products/${id}`),
};
