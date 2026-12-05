import { NavLink, Outlet } from 'react-router';
import clsx from 'clsx';

const link = ({ isActive }) =>
  clsx(
    'rounded-lg px-3 py-2.5 text-[15px]',
    isActive ? 'bg-brand-700 font-semibold text-white' : 'hover:bg-surface',
  );

const AccountLayout = () => (
  <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 md:flex-row">
    <nav aria-label="Account" className="flex shrink-0 flex-row flex-wrap gap-1 md:w-56 md:flex-col">
      <NavLink to="/account/orders" className={link}>
        Orders
      </NavLink>
      <NavLink to="/account/profile" className={link}>
        Profile &amp; addresses
      </NavLink>
      <NavLink to="/account/accessibility" className={link}>
        Accessibility
      </NavLink>
    </nav>
    <div className="min-w-0 flex-1">
      <Outlet />
    </div>
  </div>
);

export default AccountLayout;
