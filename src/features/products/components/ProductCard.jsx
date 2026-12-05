import { Link } from 'react-router';
import Badge from '@/components/ui/Badge';
import Price from '@/components/ui/Price';
import StarRating from '@/components/ui/StarRating';
import { discountPercent } from '@/lib/format';
import AddToCartButton from './AddToCartButton';
import ProductImage from './ProductImage';
import StockStatus from './StockStatus';

// The whole card is not one big link: the title is the link (so screen readers
// get one clear link per product) and the button stays a separate control.
const ProductCard = ({ product }) => {
  const off = discountPercent(product.price, product.mrp);

  return (
    <article className="group border-line bg-paper flex flex-col overflow-hidden rounded-xl border transition duration-150 hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative">
        <ProductImage product={product} className="aspect-[4/3] w-full" />
        {off >= 10 && (
          <Badge tone="dark" className="absolute top-3 left-3">
            {off}% off
          </Badge>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-muted text-xs tracking-wider uppercase">{product.brand}</p>
        <h3 className="font-sans text-base leading-snug font-semibold">
          <Link to={`/products/${product._id}`} className="underline-offset-4 group-hover:underline">
            {product.title}
          </Link>
        </h3>
        <StarRating value={product.rating} count={product.numReviews} />
        <StockStatus stock={product.stock} />
        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <Price amount={product.price} mrp={product.mrp} />
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
