import clsx from 'clsx';
import Button from '@/components/ui/Button';
import { PAYMENT_METHODS } from '@/constants/catalog';

const PaymentStep = ({ state, dispatch }) => (
  <div className="flex flex-col gap-5">
    <h2 className="text-2xl font-bold">Payment</h2>
    <p className="bg-brand-50 text-brand-800 rounded-lg px-4 py-3 text-sm">
      This is a demo store. No real payment is taken.
    </p>
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-3 font-medium">Payment method</legend>
      {PAYMENT_METHODS.map((method) => {
        const checked = state.paymentMethod === method.value;
        return (
          <label
            key={method.value}
            className={clsx(
              'flex cursor-pointer items-center gap-3 rounded-lg p-4 text-[15px]',
              checked ? 'border-brand-700 border-2' : 'border-line-strong border',
            )}
          >
            <input
              type="radio"
              name="payment"
              value={method.value}
              checked={checked}
              onChange={() => dispatch({ type: 'payment_selected', method: method.value })}
              className="accent-brand-700 size-4"
            />
            {method.label}
          </label>
        );
      })}
    </fieldset>
    <div className="flex justify-between gap-3">
      <Button variant="secondary" onClick={() => dispatch({ type: 'back' })}>
        Back
      </Button>
      <Button onClick={() => dispatch({ type: 'next' })}>Review order</Button>
    </div>
  </div>
);

export default PaymentStep;
