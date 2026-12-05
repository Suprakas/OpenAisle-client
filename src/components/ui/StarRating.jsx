// Visual stars are hidden from screen readers; they hear "Rated 4.5 out of 5" instead.
const StarRating = ({ value = 0, count, size = 'sm' }) => {
  const rounded = Math.round(value);
  return (
    <span className="text-body inline-flex items-center gap-1.5 text-sm">
      <span className="sr-only">Rated {value} out of 5</span>
      <span aria-hidden="true" className={size === 'lg' ? 'text-lg tracking-wide' : 'tracking-wide'}>
        <span className="text-ink">{'★'.repeat(rounded)}</span>
        <span className="text-line-strong">{'★'.repeat(5 - rounded)}</span>
      </span>
      <span aria-hidden="true">{value.toFixed(1)}</span>
      {count !== undefined && <span className="text-muted">({count})</span>}
    </span>
  );
};

export default StarRating;
