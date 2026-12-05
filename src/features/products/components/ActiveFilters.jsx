import { formatPrice } from '@/lib/format';

const Chip = ({ label, onRemove }) => (
  <li>
    <span className="bg-brand-700 inline-flex h-8 items-center gap-2 rounded-full pr-1 pl-3 text-sm text-white">
      {label}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove filter: ${label}`}
        className="grid size-6 cursor-pointer place-items-center rounded-full hover:bg-white/20"
      >
        ×
      </button>
    </span>
  </li>
);

const ActiveFilters = ({ filters, onChange, onClear }) => {
  const chips = [
    ...filters.category.map((c) => ({
      label: c,
      remove: () => onChange({ category: filters.category.filter((x) => x !== c) }),
    })),
    ...filters.brand.map((b) => ({
      label: b,
      remove: () => onChange({ brand: filters.brand.filter((x) => x !== b) }),
    })),
    filters.minRating && {
      label: `${filters.minRating}★ & up`,
      remove: () => onChange({ minRating: undefined }),
    },
    filters.maxPrice && {
      label: `Up to ${formatPrice(filters.maxPrice)}`,
      remove: () => onChange({ maxPrice: undefined }),
    },
    filters.inStock && { label: 'In stock', remove: () => onChange({ inStock: false }) },
    filters.q && { label: `“${filters.q}”`, remove: () => onChange({ q: '' }) },
  ].filter(Boolean);

  if (!chips.length) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <ul className="flex flex-wrap gap-2" aria-label="Active filters">
        {chips.map((chip) => (
          <Chip key={chip.label} label={chip.label} onRemove={chip.remove} />
        ))}
      </ul>
      <button
        type="button"
        onClick={onClear}
        className="h-8 cursor-pointer px-2 text-sm underline underline-offset-4"
      >
        Clear all
      </button>
    </div>
  );
};

export default ActiveFilters;
