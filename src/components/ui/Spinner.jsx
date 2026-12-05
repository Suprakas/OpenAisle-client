import clsx from 'clsx';

const Spinner = ({ size = 'md', label, className }) => (
  <span className={clsx('inline-flex items-center gap-2', className)} role={label ? 'status' : undefined}>
    <span
      aria-hidden="true"
      className={clsx(
        'animate-spin rounded-full border-2 border-current border-t-transparent',
        size === 'sm' ? 'size-4' : 'size-6',
      )}
    />
    {label && <span>{label}</span>}
  </span>
);

export default Spinner;
