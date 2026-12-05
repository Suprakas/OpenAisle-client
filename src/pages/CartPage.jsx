import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Button from '@/components/ui/Button';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import { EmptyState } from '@/components/ui/States';
import { useToast } from '@/components/ui/Toast';
import { removeItem, selectCartCount, selectCartItems } from '@/features/cart/cartSlice';
import CartItem from '@/features/cart/components/CartItem';
import OrderSummary from '@/features/cart/components/OrderSummary';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const CartPage = () => {
  useDocumentTitle('Your cart');
  const dispatch = useDispatch();
  const { show } = useToast();
  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  const [pendingRemove, setPendingRemove] = useState(null);

  const confirmRemove = () => {
    dispatch(removeItem(pendingRemove.id));
    show(`Removed ${pendingRemove.title}`);
    setPendingRemove(null);
  };

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6">
      <h1 className="text-4xl font-bold">
        Your cart{' '}
        {count > 0 && (
          <span className="text-muted text-lg font-medium">
            ({count} {count === 1 ? 'item' : 'items'})
          </span>
        )}
      </h1>

      {items.length === 0 ? (
        <EmptyState
          title="Your cart is empty"
          message="Browse the shop and add something you like."
          action={<Button to="/products">Browse products</Button>}
        />
      ) : (
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <section aria-label="Cart items" className="min-w-0 flex-1">
            <ul className="border-line border-t">
              {items.map((item) => (
                <CartItem key={item.id} item={item} onRemove={setPendingRemove} />
              ))}
            </ul>
          </section>
          <div className="lg:w-96">
            <OrderSummary
              editable
              action={
                <Button to="/checkout" size="lg" fullWidth>
                  Proceed to checkout
                </Button>
              }
            />
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(pendingRemove)}
        title="Remove item?"
        description={pendingRemove ? `${pendingRemove.title} will be removed from your cart.` : ''}
        confirmLabel="Remove"
        onConfirm={confirmRemove}
        onCancel={() => setPendingRemove(null)}
      />
    </div>
  );
};

export default CartPage;
