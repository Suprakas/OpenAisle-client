import { NavLink, Outlet } from 'react-router';
import clsx from 'clsx';
import Badge from '@/components/ui/Badge';

const link = ({ isActive }) =>
  clsx(
    'rounded-lg px-3 py-2.5 text-[15px]',
    isActive ? 'bg-brand-700 font-semibold text-white' : 'hover:bg-surface',
  );

const Soon = ({ children }) => (
  <span className="text-muted flex items-center justify-between rounded-lg px-3 py-2.5 text-[15px]">
    {children} <span className="text-xs">v2</span>
  </span>
);

const AdminLayout = () => (
  <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 md:flex-row">
    <aside className="flex shrink-0 flex-col gap-3 md:w-56">
      <Badge tone="dark" className="self-start">
        Admin
      </Badge>
      <nav aria-label="Admin" className="flex flex-row flex-wrap gap-1 md:flex-col">
        <NavLink to="/admin/products" className={link}>
          Products
        </NavLink>
        <Soon>Orders</Soon>
        <Soon>Dashboard</Soon>
        <Soon>Users</Soon>
      </nav>
    </aside>
    <div className="min-w-0 flex-1">
      <Outlet />
    </div>
  </div>
);

export default AdminLayout;
