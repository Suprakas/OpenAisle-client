import clsx from 'clsx';

const Stepper = ({ steps, current }) => (
  <ol aria-label="Checkout progress" className="flex flex-wrap gap-2 sm:gap-3">
    {steps.map((label, i) => {
      const done = i < current;
      const active = i === current;
      return (
        <li
          key={label}
          aria-current={active ? 'step' : undefined}
          className={clsx(
            'flex items-center gap-2.5 rounded-full border px-4 py-2 text-[15px] font-semibold',
            active && 'border-brand-700 bg-brand-700 text-white',
            done && 'border-line-strong text-success',
            !active && !done && 'border-line-strong text-muted',
          )}
        >
          <span
            aria-hidden="true"
            className="grid size-6 place-items-center rounded-full border-2 border-current text-xs"
          >
            {done ? '✓' : i + 1}
          </span>
          {label}
          {done && <span className="sr-only">(completed)</span>}
        </li>
      );
    })}
  </ol>
);

export default Stepper;
