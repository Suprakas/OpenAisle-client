import Button from '@/components/ui/Button';
import { Textarea } from '@/components/ui/FormField';
import { Alert } from '@/components/ui/States';
import { PAYMENT_METHODS } from '@/constants/catalog';

const ReviewStep = ({ state, dispatch, onPlaceOrder }) => {
  const { address } = state;
  const payment = PAYMENT_METHODS.find((m) => m.value === state.paymentMethod)?.label;

  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-2xl font-bold">Review your order</h2>

      {state.submitError && <Alert>{state.submitError}</Alert>}

      <dl className="bg-surface grid gap-4 rounded-xl p-5 text-[15px] sm:grid-cols-2">
        <div>
          <dt className="flex items-center justify-between font-semibold">
            Ship to
            <button
              type="button"
              className="cursor-pointer text-sm underline"
              onClick={() => dispatch({ type: 'go_to', step: 0 })}
            >
              Change
            </button>
          </dt>
          <dd className="text-body mt-1">
            {address.fullName}, {address.phone}
            <br />
            {address.line1}, {address.city}, {address.state} {address.pincode}
          </dd>
        </div>
        <div>
          <dt className="flex items-center justify-between font-semibold">
            Payment
            <button
              type="button"
              className="cursor-pointer text-sm underline"
              onClick={() => dispatch({ type: 'go_to', step: 1 })}
            >
              Change
            </button>
          </dt>
          <dd className="text-body mt-1">{payment}</dd>
        </div>
      </dl>

      <Textarea
        label="Order note (optional)"
        hint="Delivery instructions or a gift message. Up to 300 characters."
        maxLength={300}
        value={state.note}
        onChange={(e) => dispatch({ type: 'note_changed', value: e.target.value })}
      />

      <div className="flex justify-between gap-3">
        <Button variant="secondary" onClick={() => dispatch({ type: 'back' })}>
          Back
        </Button>
        <Button size="lg" onClick={onPlaceOrder} isLoading={state.status === 'submitting'}>
          Place order
        </Button>
      </div>
    </div>
  );
};

export default ReviewStep;
