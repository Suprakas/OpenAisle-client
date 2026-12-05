import { useDispatch } from 'react-redux';
import { Link } from 'react-router';
import QuantityStepper from '@/components/ui/QuantityStepper';
import { MAX_QTY } from '@/constants/catalog';
import ProductImage from '@/features/products/components/ProductImage';
import { formatPrice } from '@/lib/format';
import { removeItem, setQty } from '../cartSlice';

const CartItem = ({ item, onRemove }) => {
  const dispatch = useDispatch();

  return (
    <li className="border-line flex flex-wrap items-center gap-5 border-b py-5">
      <ProductImage product={item} iconSize={32} className="size-24 shrink-0 rounded-xl" />
      <div className="flex min-w-48 flex-1 flex-col gap-1">
        <h2 className="font-sans text-lg font-semibold">
          <Link to={`/products/${item.id}`} className="underline-offset-4 hover:underline">
            {item.title}
          </Link>
        </h2>
        <p className="text-muted text-sm">{item.brand}</p>
        <p className="text-body text-sm">{formatPrice(item.price)} each</p>
      </div>
      <QuantityStepper
        value={item.qty}
        max={Math.min(MAX_QTY, item.stock)}
        label={`Quantity of ${item.title}`}
        onChange={(qty) => dispatch(setQty({ id: item.id, qty }))}
      />
      <div className="flex min-w-28 flex-col items-end gap-1.5">
        <strong className="text-lg">{formatPrice(item.price * item.qty)}</strong>
        <button
          type="button"
          onClick={() => (onRemove ? onRemove(item) : dispatch(removeItem(item.id)))}
          className="hover:text-danger cursor-pointer text-sm underline underline-offset-4"
          aria-label={`Remove ${item.title} from cart`}
        >
          Remove
        </button>
      </div>
    </li>
  );
};

export default CartItem;
