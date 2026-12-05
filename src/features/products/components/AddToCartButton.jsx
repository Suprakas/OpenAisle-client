import { useDispatch } from 'react-redux';
import Button from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { addItem } from '@/features/cart/cartSlice';

const AddToCartButton = ({ product, qty = 1, size = 'sm', fullWidth, children = 'Add to cart' }) => {
  const dispatch = useDispatch();
  const { show } = useToast();
  const outOfStock = product.stock <= 0;

  const add = () => {
    dispatch(addItem({ product, qty }));
    show(`Added ${qty > 1 ? `${qty} × ` : ''}${product.title} to your cart`);
  };

  return (
    <Button
      size={size}
      fullWidth={fullWidth}
      onClick={add}
      disabled={outOfStock}
      aria-label={outOfStock ? `${product.title} is out of stock` : `Add ${product.title} to cart`}
    >
      {outOfStock ? 'Out of stock' : children}
    </Button>
  );
};

export default AddToCartButton;
