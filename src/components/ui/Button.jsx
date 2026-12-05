import { Link } from 'react-router';
import clsx from 'clsx';
import Spinner from './Spinner';

const VARIANTS = {
  primary: 'bg-brand-700 text-white hover:bg-brand-800',
  secondary: 'border border-ink bg-paper text-ink hover:bg-surface',
  ghost: 'text-ink underline-offset-4 hover:underline',
  danger: 'bg-danger text-white hover:brightness-90',
  'danger-outline': 'border border-danger/40 bg-paper text-danger hover:bg-danger-bg',
};

const SIZES = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-4 text-[15px]',
  lg: 'h-12 px-6 text-base',
};

const buttonClasses = ({ variant = 'primary', size = 'md', fullWidth = false, className } = {}) =>
  clsx(
    'inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap',
    'transition-colors duration-150 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50',
    VARIANTS[variant],
    SIZES[size],
    fullWidth && 'w-full',
    className,
  );

// <Button to="/shop"> renders a router Link that looks like a button.
const Button = ({ variant, size, fullWidth, isLoading = false, to, className, children, ...rest }) => {
  const classes = buttonClasses({ variant, size, fullWidth, className });

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      disabled={isLoading || rest.disabled}
      aria-busy={isLoading || undefined}
      {...rest}
    >
      {isLoading && <Spinner size="sm" />}
      {children}
    </button>
  );
};

export default Button;
