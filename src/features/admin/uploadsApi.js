import { api } from '@/lib/apiClient';

export const uploadProductImage = (file) => {
  const form = new FormData();
  form.append('image', file);
  return api.post('/uploads/product-image', form); // → { url, storage }
};
