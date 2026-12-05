import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router';
import Badge from '@/components/ui/Badge';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Button from '@/components/ui/Button';
import Price from '@/components/ui/Price';
import QuantityStepper from '@/components/ui/QuantityStepper';
import StarRating from '@/components/ui/StarRating';
import { EmptyState, ErrorState, Skeleton } from '@/components/ui/States';
import Tabs from '@/components/ui/Tabs';
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD, MAX_QTY } from '@/constants/catalog';
import { addItem } from '@/features/cart/cartSlice';
import AddToCartButton from '@/features/products/components/AddToCartButton';
import ProductGrid from '@/features/products/components/ProductGrid';
import ProductImage from '@/features/products/components/ProductImage';
import StockStatus from '@/features/products/components/StockStatus';
import { productsApi } from '@/features/products/productsApi';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useRequest } from '@/hooks/useRequest';
import { formatPrice } from '@/lib/format';

const DetailSkeleton = () => (
  <div className="grid gap-10 lg:grid-cols-2" aria-busy="true" aria-label="Loading product">
    <Skeleton className="aspect-square w-full" />
    <div className="flex flex-col gap-4">
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-10 w-3/4" />
      <Skeleton className="h-5 w-40" />
      <Skeleton className="h-8 w-32" />
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-12 w-full" />
    </div>
  </div>
);

const RelatedProducts = ({ product }) => {
  const related = useRequest(
    (signal) => productsApi.list({ category: product.category, sort: 'rating', limit: 5 }, { signal }),
    [product.category],
  );
  const items = related.data?.data.filter((p) => p._id !== product._id).slice(0, 4);
  if (related.status === 'success' && !items.length) return null;

  return (
    <section aria-labelledby="related-heading" className="flex flex-col gap-5">
      <h2 id="related-heading" className="text-2xl font-bold">
        You may also like
      </h2>
      <ProductGrid
        products={items}
        isLoading={related.isLoading}
        error={related.error}
        skeletonCount={4}
        layout="four"
      />
    </section>
  );
};

const ProductDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const {
    data: product,
    isLoading,
    error,
    reload,
  } = useRequest((signal) => productsApi.get(id, { signal }), [id]);
  useDocumentTitle(product?.title ?? 'Product');

  const buyNow = () => {
    dispatch(addItem({ product, qty }));
    navigate('/checkout');
  };

  if (error?.status === 404 || error?.status === 400) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <EmptyState
          title="Product not found"
          message="It may have been removed from the store."
          action={<Button to="/products">Back to shop</Button>}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-6 sm:px-6">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          {
            label: product?.category ?? 'Shop',
            to: product ? `/products?category=${encodeURIComponent(product.category)}` : '/products',
          },
          { label: product?.title ?? 'Loading…' },
        ]}
      />

      {isLoading && <DetailSkeleton />}
      {error && <ErrorState message={error.message} onRetry={reload} />}

      {product && (
        <>
          <div className="grid gap-10 lg:grid-cols-2">
            <ProductImage
              product={product}
              eager
              iconSize={120}
              className="aspect-square w-full rounded-2xl"
            />

            <div className="flex flex-col gap-5">
              <p className="text-muted text-sm tracking-wider uppercase">
                {product.brand} · {product.category}
              </p>
              <h1 className="text-4xl leading-tight font-bold">{product.title}</h1>
              <StarRating value={product.rating} count={product.numReviews} size="lg" />
              <Price amount={product.price} mrp={product.mrp} size="lg" showDiscount />
              <StockStatus stock={product.stock} className="font-medium" />
              {product.description && (
                <p className="text-body text-lg leading-relaxed">{product.description}</p>
              )}

              {product.stock > 0 && (
                <div className="flex flex-wrap items-end gap-3">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-sm font-medium" id="qty-label">
                      Quantity
                    </span>
                    <QuantityStepper value={qty} onChange={setQty} max={Math.min(MAX_QTY, product.stock)} />
                  </div>
                  <div className="min-w-48 flex-1">
                    <AddToCartButton product={product} qty={qty} size="lg" fullWidth />
                  </div>
                  <Button variant="secondary" size="lg" onClick={buyNow} className="min-w-36 flex-1">
                    Buy now
                  </Button>
                </div>
              )}

              <ul className="border-line text-body flex flex-col gap-2 border-t pt-5 text-[15px]">
                <li>
                  {product.price >= FREE_DELIVERY_THRESHOLD
                    ? 'Free delivery'
                    : `Delivery ${formatPrice(DELIVERY_FEE)}, free over ${formatPrice(FREE_DELIVERY_THRESHOLD)}`}
                </li>
                <li>7-day easy returns</li>
                <li>Accessible support: accessibility@openaisle.dev</li>
              </ul>
            </div>
          </div>

          <Tabs defaultValue="description">
            <Tabs.List label="Product information">
              <Tabs.Tab value="description">Description</Tabs.Tab>
              <Tabs.Tab value="features">Features</Tabs.Tab>
              <Tabs.Tab value="delivery">Delivery &amp; returns</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel value="description">
              <p className="text-body max-w-3xl text-lg leading-relaxed">
                {product.description || 'No description yet.'}
              </p>
            </Tabs.Panel>
            <Tabs.Panel value="features">
              {product.features?.length ? (
                <ul className="flex flex-wrap gap-2">
                  {product.features.map((feature) => (
                    <li key={feature}>
                      <Badge tone="brand" className="px-3 py-1 text-sm">
                        {feature}
                      </Badge>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-body">No features listed.</p>
              )}
            </Tabs.Panel>
            <Tabs.Panel value="delivery">
              <p className="text-body max-w-3xl text-lg leading-relaxed">
                Orders ship within 24 hours and arrive in 3–5 business days. Delivery is free over{' '}
                {formatPrice(FREE_DELIVERY_THRESHOLD)}. Unused items can be returned within 7 days.
              </p>
            </Tabs.Panel>
          </Tabs>

          <RelatedProducts product={product} />
        </>
      )}
    </div>
  );
};

export default ProductDetailPage;
