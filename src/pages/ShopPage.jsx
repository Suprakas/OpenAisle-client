import { useEffect, useState } from 'react';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Button from '@/components/ui/Button';
import Pagination from '@/components/ui/Pagination';
import { EmptyState } from '@/components/ui/States';
import { PAGE_SIZE, SORT_OPTIONS } from '@/constants/catalog';
import ActiveFilters from '@/features/products/components/ActiveFilters';
import ProductFilters from '@/features/products/components/ProductFilters';
import ProductGrid from '@/features/products/components/ProductGrid';
import { productsApi } from '@/features/products/productsApi';
import { useProductFilters } from '@/features/products/useProductFilters';
import { useDebounce } from '@/hooks/useDebounce';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useRequest } from '@/hooks/useRequest';

const ShopPage = () => {
  const { filters, setFilters, clearFilters, activeCount } = useProductFilters();
  const [showFilters, setShowFilters] = useState(false);
  const [search, setSearch] = useState(filters.q);
  const debouncedSearch = useDebounce(search, 400);
  useDocumentTitle(filters.q ? `Results for “${filters.q}”` : 'Shop');

  // Search box → URL, after the user pauses typing
  useEffect(() => {
    if (debouncedSearch.trim() !== filters.q) setFilters({ q: debouncedSearch.trim() });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  // URL → search box, when q changed somewhere else (header search, Back button, chip removed).
  // Done during render (React's "adjust state when a prop changes" pattern) instead of in an effect.
  const [syncedQ, setSyncedQ] = useState(filters.q);
  if (filters.q !== syncedQ) {
    setSyncedQ(filters.q);
    if (filters.q !== debouncedSearch.trim()) setSearch(filters.q);
  }

  const facets = useRequest((signal) => productsApi.facets({ signal }), []);
  const results = useRequest(
    (signal) =>
      productsApi.list(
        {
          q: filters.q,
          category: filters.category,
          brand: filters.brand,
          minRating: filters.minRating,
          maxPrice: filters.maxPrice,
          inStock: filters.inStock || undefined,
          sort: filters.sort,
          page: filters.page,
          limit: PAGE_SIZE,
        },
        { signal },
      ),
    [JSON.stringify(filters)],
  );

  const { data } = results;
  const from = data ? (data.page - 1) * data.limit + 1 : 0;
  const to = data ? Math.min(data.page * data.limit, data.total) : 0;

  const changePage = (page) => {
    setFilters({ page });
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Shop' }]} />

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold">
            {filters.category.length === 1 ? filters.category[0] : 'All products'}
          </h1>
          <p role="status" className="text-muted mt-1 text-[15px]">
            {results.isLoading
              ? 'Loading products…'
              : data?.total
                ? `Showing ${from}–${to} of ${data.total} results${filters.q ? ` for “${filters.q}”` : ''}`
                : 'No results'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor="shop-search" className="sr-only">
            Search in shop
          </label>
          <input
            id="shop-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search…"
            className="border-line-strong h-11 w-full rounded-lg border px-3 text-[15px] sm:w-52"
          />
          <label htmlFor="sort" className="text-sm font-medium">
            Sort by
          </label>
          <select
            id="sort"
            value={filters.sort}
            onChange={(e) => setFilters({ sort: e.target.value })}
            className="border-line-strong bg-paper h-11 rounded-lg border px-3 text-[15px]"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <Button
            variant="secondary"
            className="lg:hidden"
            aria-expanded={showFilters}
            aria-controls="filters-panel"
            onClick={() => setShowFilters((s) => !s)}
          >
            Filters{activeCount ? ` (${activeCount})` : ''}
          </Button>
        </div>
      </div>

      <ActiveFilters filters={filters} onChange={setFilters} onClear={clearFilters} />

      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        <aside
          id="filters-panel"
          aria-label="Filters"
          className={`${showFilters ? 'block' : 'hidden'} border-line rounded-xl border p-5 lg:block lg:w-64 lg:shrink-0`}
        >
          <ProductFilters
            filters={filters}
            onChange={setFilters}
            brands={facets.data?.brands}
            maxPrice={facets.data?.maxPrice}
          />
        </aside>

        <section aria-label="Results" className="flex min-w-0 flex-1 flex-col gap-8">
          <ProductGrid
            products={data?.data}
            isLoading={results.isLoading}
            error={results.error}
            onRetry={results.reload}
            emptyState={
              <EmptyState
                title="No products match"
                message="Try removing a filter or searching for something else."
                action={
                  <Button variant="secondary" onClick={clearFilters}>
                    Clear all filters
                  </Button>
                }
              />
            }
          />
          {data && <Pagination page={data.page} pages={data.pages} onChange={changePage} />}
        </section>
      </div>
    </div>
  );
};

export default ShopPage;
