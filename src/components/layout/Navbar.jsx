import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router';
import clsx from 'clsx';
import Icon from '@/components/ui/Icon';
import { useAuth } from '@/features/auth/AuthContext';
import { selectCartCount } from '@/features/cart/cartSlice';

const navLinkClass = ({ isActive }) =>
  clsx(
    'rounded-md px-1 py-2 text-[15px] underline-offset-[6px] hover:underline',
    isActive && 'font-semibold underline',
  );

const SearchForm = ({ onDone, className }) => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const location = useLocation();
  const [value, setValue] = useState(location.pathname === '/products' ? (params.get('q') ?? '') : '');

  const submit = (event) => {
    event.preventDefault();
    const q = value.trim();
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : '/products');
    onDone?.();
  };

  return (
    <form
      role="search"
      onSubmit={submit}
      className={clsx(
        'border-line-strong focus-within:border-brand-700 flex h-11 items-center gap-2 rounded-lg border px-3',
        className,
      )}
    >
      <Icon name="search" size={18} className="text-muted" />
      <label htmlFor={onDone ? 'mobile-search' : 'site-search'} className="sr-only">
        Search products
      </label>
      <input
        id={onDone ? 'mobile-search' : 'site-search'}
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search headphones, speakers, keyboards…"
        className="placeholder:text-muted h-full min-w-0 flex-1 bg-transparent text-[15px] outline-none"
      />
    </form>
  );
};

const AccountMenu = () => {
  const { user, logout, can } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  // Close when clicking outside or pressing Escape
  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const item = 'block rounded-md px-3 py-2 text-[15px] hover:bg-surface';

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`Account menu for ${user.name}`}
        onClick={() => setOpen((o) => !o)}
        className="border-ink hover:bg-surface inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 text-[15px]"
      >
        <Icon name="user" size={18} />
        <span aria-hidden="true" className="hidden max-w-28 truncate sm:inline">
          {user.name.split(' ')[0]}
        </span>
      </button>
      {open && (
        <div className="animate-fade-in border-line bg-paper absolute right-0 z-40 mt-2 w-56 rounded-xl border p-2 shadow-lg">
          <p className="text-muted truncate px-3 py-2 text-sm">{user.email}</p>
          <Link to="/account/orders" className={item} onClick={() => setOpen(false)}>
            My orders
          </Link>
          <Link to="/account/profile" className={item} onClick={() => setOpen(false)}>
            Profile &amp; addresses
          </Link>
          <Link to="/account/accessibility" className={item} onClick={() => setOpen(false)}>
            Accessibility settings
          </Link>
          {can('product:create') && (
            <Link to="/admin/products" className={item} onClick={() => setOpen(false)}>
              Admin: Products
            </Link>
          )}
          <button
            type="button"
            className={clsx(item, 'text-danger w-full cursor-pointer text-left')}
            onClick={() => {
              logout();
              setOpen(false);
              navigate('/');
            }}
          >
            Log out
          </button>
        </div>
      )}
    </div>
  );
};

const CartButton = () => {
  const count = useSelector(selectCartCount);
  return (
    <Link
      to="/cart"
      aria-label={`Cart, ${count} ${count === 1 ? 'item' : 'items'}`}
      className="bg-brand-700 hover:bg-brand-800 inline-flex h-11 items-center gap-2 rounded-lg px-3 text-[15px] font-semibold text-white sm:px-4"
    >
      <Icon name="cart" size={18} />
      <span aria-hidden="true" className="hidden sm:inline">
        Cart
      </span>
      {/* key={count} replays the bump animation whenever the count changes */}
      <span
        key={count}
        aria-hidden="true"
        className="animate-bump text-brand-800 grid min-w-6 place-items-center rounded-full bg-white px-1.5 text-xs"
      >
        {count}
      </span>
    </Link>
  );
};

const Navbar = () => {
  const { isAuthenticated, status } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu after navigating
  const [menuPath, setMenuPath] = useState(location.pathname);
  if (menuPath !== location.pathname) {
    setMenuPath(location.pathname);
    setMenuOpen(false);
  }

  return (
    <header className="border-line bg-paper border-b">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 sm:px-6">
        <Link to="/" className="font-display text-2xl font-bold tracking-tight">
          OpenAisle
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-5 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/products" className={navLinkClass}>
            Shop
          </NavLink>
          <NavLink
            to="/products?sort=price_asc&maxPrice=3000"
            className={() => navLinkClass({ isActive: false })}
          >
            Deals
          </NavLink>
        </nav>

        <div className="order-last hidden w-full md:order-none md:flex md:w-auto md:flex-1">
          <SearchForm className="flex-1" />
        </div>

        <div className="ml-auto flex items-center gap-2">
          {status !== 'checking' &&
            (isAuthenticated ? (
              <AccountMenu />
            ) : (
              <Link
                to="/login"
                className="border-ink hover:bg-surface inline-flex h-11 items-center rounded-lg border px-4 text-[15px]"
              >
                Log in
              </Link>
            ))}
          <CartButton />
          <button
            type="button"
            className="border-line-strong grid size-11 cursor-pointer place-items-center rounded-lg border md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>

        {menuOpen && (
          <div id="mobile-menu" className="flex w-full flex-col gap-3 pb-2 md:hidden">
            <SearchForm onDone={() => setMenuOpen(false)} />
            <nav aria-label="Mobile" className="flex gap-5">
              <NavLink to="/" end className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/products" className={navLinkClass}>
                Shop
              </NavLink>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
