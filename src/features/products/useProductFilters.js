import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';

// Shop filters live in the URL (?q=…&category=…&page=2) instead of useState:
// refresh keeps them, Back/Forward work, and a filtered list can be shared as a link.
export function useProductFilters() {
  const [params, setParams] = useSearchParams();

  const filters = useMemo(
    () => ({
      q: params.get('q') ?? '',
      category: params.get('category')?.split(',').filter(Boolean) ?? [],
      brand: params.get('brand')?.split(',').filter(Boolean) ?? [],
      minRating: params.get('minRating') ? Number(params.get('minRating')) : undefined,
      maxPrice: params.get('maxPrice') ? Number(params.get('maxPrice')) : undefined,
      inStock: params.get('inStock') === 'true',
      sort: params.get('sort') ?? 'popular',
      page: Number(params.get('page')) || 1,
    }),
    [params],
  );

  // Any filter change goes back to page 1, unless the page itself is what changed
  const setFilters = useCallback(
    (changes) => {
      setParams(
        (current) => {
          const next = new URLSearchParams(current);
          Object.entries(changes).forEach(([key, value]) => {
            const empty =
              value === undefined ||
              value === '' ||
              value === false ||
              (Array.isArray(value) && !value.length);
            if (empty) next.delete(key);
            else next.set(key, Array.isArray(value) ? value.join(',') : String(value));
          });
          if (!('page' in changes)) next.delete('page');
          if (next.get('sort') === 'popular') next.delete('sort');
          if (next.get('page') === '1') next.delete('page');
          return next;
        },
        // Typing in search shouldn't fill the Back history with every keystroke
        { replace: 'q' in changes },
      );
    },
    [setParams],
  );

  const clearFilters = useCallback(() => setParams({}), [setParams]);

  const activeCount =
    filters.category.length +
    filters.brand.length +
    (filters.minRating ? 1 : 0) +
    (filters.maxPrice ? 1 : 0) +
    (filters.inStock ? 1 : 0);

  return { filters, setFilters, clearFilters, activeCount };
}
