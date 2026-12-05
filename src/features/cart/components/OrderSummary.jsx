import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Button from '@/components/ui/Button';
import { FREE_DELIVERY_THRESHOLD } from '@/constants/catalog';
import { formatPrice } from '@/lib/format';
import { applyPromo, removePromo, selectCartTotals, selectPromo } from '../cartSlice';
import { checkPromo } from '../promoApi';

const Row = ({ label, value, className }) => (
  <div className={`flex justify-between gap-4 ${className ?? ''}`}>
    <dt>{label}</dt>
    <dd>{value}</dd>
  </div>
);

const PromoForm = ({ subtotal }) => {
  const dispatch = useDispatch();
  const promo = useSelector(selectPromo);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (!code.trim()) return;
    setLoading(true);
    setError('');
    try {
      const result = await checkPromo(code.trim(), subtotal);
      const percent = Math.round((result.discount / subtotal) * 100);
      dispatch(applyPromo({ code: result.code, percent }));
      setCode('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (promo) {
    return (
      <p className="bg-success-bg text-success flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm">
        <span>
          Code <strong>{promo.code}</strong> applied
        </span>
        <button type="button" onClick={() => dispatch(removePromo())} className="cursor-pointer underline">
          Remove
        </button>
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-1.5" noValidate>
      <label htmlFor="promo" className="text-sm font-medium">
        Promo code
      </label>
      <div className="flex gap-2">
        <input
          id="promo"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'promo-error' : 'promo-hint'}
          className={`h-11 min-w-0 flex-1 rounded-lg border px-3 ${error ? 'border-danger border-2' : 'border-line-strong'}`}
        />
        <Button type="submit" variant="secondary" isLoading={loading}>
          Apply
        </Button>
      </div>
      {error ? (
        <p id="promo-error" className="text-danger text-sm">
          {error}
        </p>
      ) : (
        <p id="promo-hint" className="text-muted text-xs">
          Try OPEN10 for 10% off.
        </p>
      )}
    </form>
  );
};

// Used on the Cart page (with promo form + button) and in Checkout (read-only).
const OrderSummary = ({ items, editable = false, action }) => {
  const promo = useSelector(selectPromo);
  const totals = useSelector(selectCartTotals);
  const toFree = FREE_DELIVERY_THRESHOLD - totals.subtotal;

  return (
    <aside
      aria-labelledby="summary-heading"
      className="border-line bg-surface/60 flex flex-col gap-4 rounded-2xl border p-6 lg:sticky lg:top-6"
    >
      <h2 id="summary-heading" className="text-xl font-bold">
        Order summary
      </h2>
      {items && (
        <ul className="flex flex-col gap-2 text-[15px]">
          {items.map((item) => (
            <li key={item.id} className="flex justify-between gap-4">
              <span>
                {item.title} × {item.qty}
              </span>
              <span>{formatPrice(item.price * item.qty)}</span>
            </li>
          ))}
        </ul>
      )}
      <dl className="flex flex-col gap-2 text-[15px]">
        <Row label="Subtotal" value={formatPrice(totals.subtotal)} />
        {promo && (
          <Row
            label={`Promo ${promo.code}`}
            value={`−${formatPrice(totals.discount)}`}
            className="text-success"
          />
        )}
        <Row label="Delivery" value={totals.deliveryFee ? formatPrice(totals.deliveryFee) : 'Free'} />
        <Row
          label="Total"
          value={formatPrice(totals.total)}
          className="border-line border-t pt-3 text-lg font-bold"
        />
      </dl>
      {toFree > 0 && totals.subtotal > 0 && (
        <p className="text-body text-sm">Add {formatPrice(toFree)} more for free delivery.</p>
      )}
      {editable && <PromoForm subtotal={totals.subtotal} />}
      {action}
      <p className="text-muted text-xs">
        Final prices are confirmed by the server when you place your order.
      </p>
    </aside>
  );
};

export default OrderSummary;
