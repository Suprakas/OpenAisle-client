import clsx from 'clsx';
import { useA11y } from './A11yContext';

const TEXT_SIZES = [
  { value: 'md', label: 'A', name: 'Default text size' },
  { value: 'lg', label: 'A+', name: 'Large text' },
  { value: 'xl', label: 'A++', name: 'Extra large text' },
];

const Toggle = ({ label, description, checked, onChange }) => (
  <label className="flex cursor-pointer items-start justify-between gap-4">
    <span className="flex flex-col">
      <span className="font-semibold">{label}</span>
      {description && <span className="text-muted text-sm">{description}</span>}
    </span>
    {/* A real checkbox with role="switch": keyboard and screen readers get it for free */}
    <input
      type="checkbox"
      role="switch"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      className="peer sr-only"
    />
    <span
      aria-hidden="true"
      className="bg-line-strong peer-checked:bg-brand-700 peer-focus-visible:outline-brand-700 relative mt-0.5 h-7 w-12 shrink-0 rounded-full transition-colors peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 after:absolute after:top-1 after:left-1 after:size-5 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-5"
    />
  </label>
);

// compact = the strip on the home page; full = the Accessibility settings page
const A11yControls = ({ compact = false }) => {
  const { prefs, update } = useA11y();

  const sizeButtons = (
    <div role="group" aria-label="Text size" className="border-line-strong inline-flex rounded-lg border p-1">
      {TEXT_SIZES.map((size) => (
        <button
          key={size.value}
          type="button"
          aria-pressed={prefs.textSize === size.value}
          aria-label={size.name}
          onClick={() => update({ textSize: size.value })}
          className={clsx(
            'h-9 min-w-11 cursor-pointer rounded-md px-3 font-semibold',
            prefs.textSize === size.value ? 'bg-brand-700 text-white' : 'hover:bg-surface',
          )}
        >
          {size.label}
        </button>
      ))}
    </div>
  );

  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          aria-pressed={prefs.highContrast}
          onClick={() => update({ highContrast: !prefs.highContrast })}
          className={clsx(
            'h-11 cursor-pointer rounded-lg border px-4 font-semibold',
            prefs.highContrast ? 'border-brand-700 bg-brand-700 text-white' : 'border-ink hover:bg-surface',
          )}
        >
          High contrast: {prefs.highContrast ? 'On' : 'Off'}
        </button>
        {sizeButtons}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <Toggle
        label="High contrast"
        description="Darker text and borders for easier reading."
        checked={prefs.highContrast}
        onChange={(highContrast) => update({ highContrast })}
      />
      <Toggle
        label="Reduce motion"
        description="Turns off animations and transitions."
        checked={prefs.reduceMotion}
        onChange={(reduceMotion) => update({ reduceMotion })}
      />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="flex flex-col">
          <span className="font-semibold">Text size</span>
          <span className="text-muted text-sm">Scales all text and spacing on the site.</span>
        </span>
        {sizeButtons}
      </div>
    </div>
  );
};

export default A11yControls;
