import { PAYMENT_METHODS } from '@/constants/catalog';
import { formatPrice } from '@/lib/format';

// Shared by the order success page and the order detail page.
const OrderBreakdown = ({ order }) => {
  const payment = PAYMENT_METHODS.find((m) => m.value === order.paymentMethod)?.label;
  const a = order.shippingAddress;

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_320px]">
      <div className="border-line rounded-2xl border">
        <h2 className="border-line border-b px-5 py-4 text-lg font-bold">Items</h2>
        <ul>
          {order.items.map((item) => (
            <li
              key={item.product}
              className="border-line flex justify-between gap-4 border-b px-5 py-4 last:border-b-0"
            >
              <span>
                {item.title} <span className="text-muted">× {item.qty}</span>
              </span>
              <span>{formatPrice(item.price * item.qty)}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-4">
        <dl className="bg-surface flex flex-col gap-2 rounded-2xl p-5 text-[15px]">
          <div className="flex justify-between">
            <dt>Items</dt>
            <dd>{formatPrice(order.itemsTotal)}</dd>
          </div>
          {order.discount > 0 && (
            <div className="text-success flex justify-between">
              <dt>Promo {order.promoCode}</dt>
              <dd>−{formatPrice(order.discount)}</dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt>Delivery</dt>
            <dd>{order.deliveryFee ? formatPrice(order.deliveryFee) : 'Free'}</dd>
          </div>
          <div className="border-line flex justify-between border-t pt-2 text-lg font-bold">
            <dt>Total</dt>
            <dd>{formatPrice(order.total)}</dd>
          </div>
        </dl>
        <div className="border-line rounded-2xl border p-5 text-[15px]">
          <h2 className="mb-1 font-sans font-semibold">Shipping to</h2>
          <p className="text-body">
            {a.fullName}, {a.phone}
            <br />
            {a.line1}, {a.city}, {a.state} {a.pincode}
          </p>
          <h2 className="mt-3 mb-1 font-sans font-semibold">Payment</h2>
          <p className="text-body">{payment}</p>
          {order.note && (
            <>
              <h2 className="mt-3 mb-1 font-sans font-semibold">Note</h2>
              <p className="text-body">{order.note}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderBreakdown;
