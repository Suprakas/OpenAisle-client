import clsx from 'clsx';

const QuantityStepper = ({ value, onChange, min = 1, max = 10, label = 'Quantity', size = 'md' }) => {
  const button = clsx(
    'grid cursor-pointer place-items-center text-lg disabled:cursor-not-allowed disabled:opacity-40',
    size === 'sm' ? 'size-9' : 'size-11',
  );
  return (
    <div
      role="group"
      aria-label={label}
      className="border-line-strong inline-flex items-center rounded-lg border"
    >
      <button
        type="button"
        className={button}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={`Decrease ${label.toLowerCase()}`}
      >
        −
      </button>
      <output aria-live="polite" className="min-w-8 text-center font-semibold">
        {value}
      </output>
      <button
        type="button"
        className={button}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label={`Increase ${label.toLowerCase()}`}
      >
        +
      </button>
    </div>
  );
};

export default QuantityStepper;
