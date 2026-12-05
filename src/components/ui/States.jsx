import clsx from 'clsx';
import Button from './Button';

export const EmptyState = ({ title, message, action, className }) => (
  <div
    className={clsx(
      'border-line-strong flex flex-col items-center gap-3 rounded-xl border border-dashed px-6 py-12 text-center',
      className,
    )}
  >
    <h2 className="text-xl font-bold">{title}</h2>
    {message && <p className="text-body max-w-md text-[15px]">{message}</p>}
    {action}
  </div>
);

export const ErrorState = ({ message = 'Something went wrong.', onRetry }) => (
  <div
    role="alert"
    className="bg-danger-bg flex flex-col items-center gap-3 rounded-xl px-6 py-10 text-center"
  >
    <h2 className="text-danger text-xl font-bold">We couldn’t load this</h2>
    <p className="text-body text-[15px]">{message}</p>
    {onRetry && (
      <Button variant="secondary" onClick={onRetry}>
        Try again
      </Button>
    )}
  </div>
);

export const Skeleton = ({ className }) => (
  <span aria-hidden="true" className={clsx('bg-placeholder block animate-pulse rounded-md', className)} />
);

export const Alert = ({ tone = 'danger', children }) => (
  <div
    role={tone === 'danger' ? 'alert' : 'status'}
    className={clsx(
      'rounded-lg px-4 py-3 text-sm',
      tone === 'danger' && 'bg-danger-bg text-danger',
      tone === 'success' && 'bg-success-bg text-success',
      tone === 'info' && 'bg-brand-50 text-brand-800',
    )}
  >
    {children}
  </div>
);
