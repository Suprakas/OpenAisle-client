import clsx from 'clsx';

const TONES = {
  neutral: 'bg-surface text-body',
  brand: 'bg-brand-50 text-brand-800',
  success: 'bg-success-bg text-success',
  warning: 'bg-warning-bg text-warning',
  danger: 'bg-danger-bg text-danger',
  dark: 'bg-ink text-white',
};

const Badge = ({ tone = 'neutral', className, children }) => (
  <span
    className={clsx(
      'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
      TONES[tone],
      className,
    )}
  >
    {children}
  </span>
);

export default Badge;
