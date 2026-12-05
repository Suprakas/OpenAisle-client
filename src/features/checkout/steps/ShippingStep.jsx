import { useEffect, useRef } from 'react';
import Button from '@/components/ui/Button';
import { Input } from '@/components/ui/FormField';
import { Alert } from '@/components/ui/States';

const FIELDS = [
  { name: 'fullName', label: 'Full name', autoComplete: 'name', span: true },
  {
    name: 'phone',
    label: 'Mobile number',
    autoComplete: 'tel-national',
    inputMode: 'numeric',
    hint: '10 digits, no country code',
  },
  { name: 'pincode', label: 'PIN code', autoComplete: 'postal-code', inputMode: 'numeric' },
  { name: 'line1', label: 'Street address', autoComplete: 'street-address', span: true },
  { name: 'city', label: 'City', autoComplete: 'address-level2' },
  { name: 'state', label: 'State', autoComplete: 'address-level1' },
];

const ShippingStep = ({ state, dispatch, savedAddresses = [] }) => {
  const formRef = useRef(null);
  const errorCount = Object.keys(state.errors).length;

  // After a failed submit, move focus to the first invalid field
  useEffect(() => {
    if (errorCount) formRef.current?.querySelector('[aria-invalid="true"]')?.focus();
  }, [errorCount, state.errors]);

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        dispatch({ type: 'shipping_submitted' });
      }}
      className="flex flex-col gap-5"
    >
      <h2 className="text-2xl font-bold">Shipping address</h2>

      {errorCount > 0 && (
        <Alert>
          Please fix {errorCount} {errorCount === 1 ? 'field' : 'fields'} below.
        </Alert>
      )}

      {savedAddresses.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="font-medium">Use a saved address:</span>
          {savedAddresses.map((address) => (
            <Button
              key={address._id}
              size="sm"
              variant="secondary"
              onClick={() => dispatch({ type: 'prefill', address })}
            >
              {address.fullName}, {address.city}
            </Button>
          ))}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map((field) => (
          <Input
            key={field.name}
            label={field.label}
            name={field.name}
            required
            hint={field.hint}
            autoComplete={field.autoComplete}
            inputMode={field.inputMode}
            value={state.address[field.name]}
            error={state.errors[field.name]}
            onChange={(e) => dispatch({ type: 'field_changed', field: field.name, value: e.target.value })}
            className={field.span ? 'sm:col-span-2' : undefined}
          />
        ))}
      </div>

      <label className="flex cursor-pointer items-center gap-2.5 text-[15px]">
        <input
          type="checkbox"
          checked={state.saveAddress}
          onChange={() => dispatch({ type: 'save_address_toggled' })}
          className="accent-brand-700 size-4"
        />
        Save this address to my account
      </label>

      <div className="flex justify-between gap-3">
        <Button to="/cart" variant="secondary">
          Back to cart
        </Button>
        <Button type="submit">Continue to payment</Button>
      </div>
    </form>
  );
};

export default ShippingStep;
