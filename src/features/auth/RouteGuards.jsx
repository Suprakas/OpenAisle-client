import { Navigate, Outlet, useLocation } from 'react-router';
import Spinner from '@/components/ui/Spinner';
import { useAuth } from './AuthContext';

const Checking = () => (
  <div className="text-muted grid min-h-[50vh] place-items-center">
    <Spinner label="Checking your session…" />
  </div>
);

// Logged-in users only. Others go to /login and come back here afterwards.
export const ProtectedRoute = () => {
  const { status } = useAuth();
  const location = useLocation();

  if (status === 'checking') return <Checking />;
  if (status === 'guest') {
    const redirect = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/login?redirect=${redirect}`} replace />;
  }
  return <Outlet />;
};

// Users with a given permission only (e.g. the admin area).
export const PermissionRoute = ({ permission }) => {
  const { status, can } = useAuth();
  const location = useLocation();

  if (status === 'checking') return <Checking />;
  if (status === 'guest') {
    return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname)}`} replace />;
  }
  if (!can(permission)) return <Navigate to="/" replace />;
  return <Outlet />;
};
