import { storage, STORAGE_KEYS } from './storage';

// VITE_BASE_URL is the old variable name, still accepted so existing Vercel settings keep working
const BASE_URL = (
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_BASE_URL ||
  'http://localhost:5000'
).replace(/\/$/, '');

// Thrown for every non-2xx response, so callers can show err.message
// and form fields can read err.fieldErrors.
export class ApiError extends Error {
  constructor(status, message, details = []) {
    super(message);
    this.status = status;
    this.details = details;
  }

  get fieldErrors() {
    return Object.fromEntries(this.details.map((d) => [d.field, d.message]));
  }
}

const toQuery = (params = {}) => {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return;
    search.set(key, Array.isArray(value) ? value.join(',') : String(value));
  });
  const query = search.toString();
  return query ? `?${query}` : '';
};

async function request(method, path, { params, body, signal } = {}) {
  const token = storage.get(STORAGE_KEYS.token);
  const headers = { Accept: 'application/json' };
  // FormData (file uploads): the browser sets the multipart Content-Type and boundary itself
  const isFormData = body instanceof FormData;
  if (body !== undefined && !isFormData) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${BASE_URL}/api${path}${toQuery(params)}`, {
      method,
      headers,
      body: body === undefined || isFormData ? body : JSON.stringify(body),
      signal,
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new ApiError(0, 'Cannot reach the server. Check your connection and try again');
  }

  if (response.status === 204) return null;
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    // Tell the auth layer the session is gone (expired token, deleted user...)
    if (response.status === 401 && token) window.dispatchEvent(new Event('auth:unauthorized'));
    throw new ApiError(response.status, data?.message || 'Something went wrong', data?.details);
  }
  return data;
}

export const api = {
  get: (path, options) => request('GET', path, options),
  post: (path, body, options) => request('POST', path, { ...options, body }),
  put: (path, body, options) => request('PUT', path, { ...options, body }),
  patch: (path, body, options) => request('PATCH', path, { ...options, body }),
  del: (path, options) => request('DELETE', path, options),
};
