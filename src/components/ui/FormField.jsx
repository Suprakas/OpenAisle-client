import { useId } from 'react';
import clsx from 'clsx';

const inputClasses = (hasError) =>
  clsx(
    'w-full rounded-lg border bg-paper px-3 text-[15px] text-ink placeholder:text-muted',
    'disabled:bg-surface disabled:text-muted',
    hasError ? 'border-2 border-danger' : 'border-line-strong',
  );

// Label + control + hint + error, wired together with ids so screen readers
// announce the hint and the error when the field is focused.
const FormField = ({ label, hint, error, required, className, children }) => {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={clsx('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-ink text-sm font-medium">
        {label}
        {required && (
          <span aria-hidden="true" className="text-danger">
            {' '}
            *
          </span>
        )}
      </label>
      {children({ id, 'aria-describedby': describedBy, 'aria-invalid': error ? true : undefined, required })}
      {hint && (
        <p id={hintId} className="text-muted text-xs">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-danger text-sm">
          {error}
        </p>
      )}
    </div>
  );
};

export const Input = ({ label, hint, error, required, className, inputClassName, ...rest }) => (
  <FormField label={label} hint={hint} error={error} required={required} className={className}>
    {(field) => <input className={clsx(inputClasses(error), 'h-11', inputClassName)} {...field} {...rest} />}
  </FormField>
);

export const Select = ({ label, hint, error, required, className, children, ...rest }) => (
  <FormField label={label} hint={hint} error={error} required={required} className={className}>
    {(field) => (
      <select className={clsx(inputClasses(error), 'h-11')} {...field} {...rest}>
        {children}
      </select>
    )}
  </FormField>
);

export const Textarea = ({ label, hint, error, required, className, ...rest }) => (
  <FormField label={label} hint={hint} error={error} required={required} className={className}>
    {(field) => <textarea className={clsx(inputClasses(error), 'py-2.5')} rows={3} {...field} {...rest} />}
  </FormField>
);

export default FormField;
