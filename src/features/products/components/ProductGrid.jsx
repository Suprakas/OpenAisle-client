import { EmptyState, ErrorState, Skeleton } from '@/components/ui/States';
import ProductCard from './ProductCard';

export const ProductCardSkeleton = () => (
  <div className="border-line flex flex-col overflow-hidden rounded-xl border">
    <Skeleton className="aspect-[4/3] w-full rounded-none" />
    <div className="flex flex-col gap-3 p-4">
      <Skeleton className="h-3 w-1/3" />
      <Skeleton className="h-4 w-4/5" />
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="mt-3 h-9 w-full" />
    </div>
  </div>
);

// 'auto' fills the row with as many cards as fit; 'four' is a fixed 4-up row (home, related)
const GRID = {
  auto: 'grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-5',
  four: 'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4',
};

// Handles all four states in one place: loading, error, empty, and the list.
const ProductGrid = ({
  products,
  isLoading,
  error,
  onRetry,
  skeletonCount = 8,
  emptyState,
  layout = 'auto',
}) => {
  const gridClasses = GRID[layout];
  if (isLoading) {
    return (
      <div className={gridClasses} aria-busy="true" aria-label="Loading products">
        {Array.from({ length: skeletonCount }, (_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }
  if (error) return <ErrorState message={error.message} onRetry={onRetry} />;
  if (!products?.length) return emptyState ?? <EmptyState title="No products found" />;

  return (
    <ul className={gridClasses}>
      {products.map((product) => (
        <li key={product._id} className="flex">
          <div className="flex w-full flex-col [&>article]:flex-1">
            <ProductCard product={product} />
          </div>
        </li>
      ))}
    </ul>
  );
};

export default ProductGrid;
