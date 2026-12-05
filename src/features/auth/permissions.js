// Mirrors openaisle-api/src/constants/permissions.js.
// The UI uses it to hide controls; the API still checks every request.
export const PERMISSIONS = {
  guest: ['product:read'],
  user: ['product:read', 'order:create', 'order:read:own', 'profile:update:own'],
  admin: [
    'product:read',
    'product:create',
    'product:update',
    'product:delete',
    'order:create',
    'order:read:own',
    'order:read:all',
    'order:update:status',
    'profile:update:own',
    'user:read',
    'user:update',
  ],
};

export const hasPermission = (role, action) => (PERMISSIONS[role ?? 'guest'] ?? []).includes(action);
