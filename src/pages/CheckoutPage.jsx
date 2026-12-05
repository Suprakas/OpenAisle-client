import { useEffect, useReducer, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import Button from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/States';
import Stepper from '@/components/ui/Stepper';
import { useAuth } from '@/features/auth/AuthContext';
import { authApi } from '@/features/auth/authApi';
import { clearCart, selectCartItems, selectPromo } from '@/features/cart/cartSlice';
import OrderSummary from '@/features/cart/components/OrderSummary';
import { checkoutReducer, initialCheckoutState, STEPS } from '@/features/checkout/checkoutReducer';
import PaymentStep from '@/features/checkout/steps/PaymentStep';
import ReviewStep from '@/features/checkout/steps/ReviewStep';
import ShippingStep from '@/features/checkout/steps/ShippingStep';
import { ordersApi } from '@/features/orders/ordersApi';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

// Server errors come back as "shippingAddress.pincode"; the form uses "pincode"
const addressErrorsFrom = (error) =>
  Object.fromEntries(
    Object.entries(error.fieldErrors ?? {})
      .filter(([field]) => field.startsWith('shippingAddress.'))
      .map(([field, message]) => [field.replace('shippingAddress.', ''), message]),
  );

const CheckoutPage = () => {
  useDocumentTitle('Checkout');
  const { user, updateUser } = useAuth();
  const items = useSelector(selectCartItems);
  const promo = useSelector(selectPromo);
  const reduxDispatch = useDispatch();
  const navigate = useNavigate();
  const [state, dispatch] = useReducer(checkoutReducer, initialCheckoutState);
  const headingRef = useRef(null);
  const savedAddresses = user?.addresses ?? [];

  // Prefill from the first saved address, once
  useEffect(() => {
    if (savedAddresses[0]) dispatch({ type: 'prefill', address: savedAddresses[0] });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Move focus to the step heading when the step changes, so screen readers announce it
  useEffect(() => {
    headingRef.current?.focus();
  }, [state.step]);

  const placeOrder = async () => {
    dispatch({ type: 'submit_started' });
    try {
      const order = await ordersApi.create({
        items: items.map((item) => ({ productId: item.id, qty: item.qty })),
        shippingAddress: state.address,
        paymentMethod: state.paymentMethod,
        promoCode: promo?.code,
        note: state.note || undefined,
      });

      // Optionally remember the address for next time (failure here shouldn't block the order)
      if (state.saveAddress && savedAddresses.length < 5) {
        const { _id: _ignored, ...address } = state.address;
        authApi
          .updateProfile({ addresses: [...savedAddresses.map(({ _id, ...a }) => a), address] })
          .then(({ user: updated }) => updateUser(updated))
          .catch(() => {});
      }

      reduxDispatch(clearCart());
      navigate(`/orders/${order._id}/success`, { replace: true, state: { order } });
    } catch (error) {
      dispatch({ type: 'submit_failed', message: error.message, fieldErrors: addressErrorsFrom(error) });
    }
  };

  if (!items.length) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <EmptyState
          title="Nothing to check out"
          message="Your cart is empty."
          action={<Button to="/products">Browse products</Button>}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6">
      <h1 ref={headingRef} tabIndex={-1} className="text-4xl font-bold outline-none">
        Checkout{' '}
        <span className="sr-only">
          , step {state.step + 1} of {STEPS.length}: {STEPS[state.step]}
        </span>
      </h1>
      <Stepper steps={STEPS} current={state.step} />

      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        <section className="border-line min-w-0 flex-1 rounded-2xl border p-6 sm:p-8">
          {state.step === 0 && (
            <ShippingStep state={state} dispatch={dispatch} savedAddresses={savedAddresses} />
          )}
          {state.step === 1 && <PaymentStep state={state} dispatch={dispatch} />}
          {state.step === 2 && <ReviewStep state={state} dispatch={dispatch} onPlaceOrder={placeOrder} />}
        </section>
        <div className="lg:w-96">
          <OrderSummary items={items} />
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
