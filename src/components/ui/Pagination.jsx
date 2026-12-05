import clsx from 'clsx';
import { getPageItems } from '@/lib/pagination';

const base = 'inline-flex h-10 min-w-10 cursor-pointer items-center justify-center rounded-lg px-3 text-sm';

const Pagination = ({ page, pages, onChange }) => {
  if (pages <= 1) return null;
  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-2">
      <button
        type="button"
        className={clsx(base, 'border-line-strong border disabled:cursor-not-allowed disabled:opacity-40')}
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
      >
        Previous
      </button>
      {getPageItems(page, pages).map((item, i) =>
        item === '…' ? (
          <span key={`gap-${i}`} className="text-muted px-1" aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            aria-current={item === page ? 'page' : undefined}
            aria-label={`Page ${item}`}
            className={clsx(base, item === page ? 'bg-brand-700 text-white' : 'border-line-strong border')}
          >
            {item}
          </button>
        ),
      )}
      <button
        type="button"
        className={clsx(base, 'border-line-strong border disabled:cursor-not-allowed disabled:opacity-40')}
        onClick={() => onChange(page + 1)}
        disabled={page >= pages}
      >
        Next
      </button>
    </nav>
  );
};

export default Pagination;
