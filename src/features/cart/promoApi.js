import { api } from '@/lib/apiClient';

// Ask the server whether a code is valid for this subtotal
export const checkPromo = (code, subtotal) => api.post('/promos/check', { code, subtotal });
