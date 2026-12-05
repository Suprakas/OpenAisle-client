import { Link } from 'react-router';
import Button from '@/components/ui/Button';
import { EmptyState, ErrorState, Skeleton } from '@/components/ui/States';
import OrderStatusBadge from '@/features/orders/OrderStatusBadge';
import { ordersApi } from '@/features/orders/ordersApi';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useRequest } from '@/hooks/useRequest';
import { formatDate, formatPrice } from '@/lib/format';

const OrdersPage = () => {
  useDocumentTitle('My orders');
  const {
    data: orders,
    isLoading,
    error,
    reload,
  } = useRequest((signal) => ordersApi.listMine({ signal }), []);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">My orders</h1>
      {isLoading && (
        <div className="flex flex-col gap-3" aria-busy="true" aria-label="Loading orders">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24 w-full" />
          ))}
        </div>
      )}
      {error && <ErrorState message={error.message} onRetry={reload} />}
      {orders?.length === 0 && (
        <EmptyState
          title="No orders yet"
          message="When you place an order, it will show up here."
          action={<Button to="/products">Start shopping</Button>}
        />
      )}
      {orders?.length > 0 && (
        <ul className="flex flex-col gap-3">
          {orders.map((order) => (
            <li key={order._id}>
              <Link
                to={`/account/orders/${order._id}`}
                className="border-line hover:border-brand-700 flex flex-wrap items-center justify-between gap-4 rounded-xl border p-5 transition"
              >
                <span className="flex flex-col gap-1">
                  <strong className="font-semibold">{order.orderNumber}</strong>
                  <span className="text-muted text-sm">
                    {formatDate(order.createdAt)} · {order.items.reduce((n, i) => n + i.qty, 0)} items
                  </span>
                </span>
                <span className="flex items-center gap-4">
                  <OrderStatusBadge status={order.status} />
                  <strong>{formatPrice(order.total)}</strong>
                  <span aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default OrdersPage;
