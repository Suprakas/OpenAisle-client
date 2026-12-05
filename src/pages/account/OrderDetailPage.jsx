import { useParams } from 'react-router';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Button from '@/components/ui/Button';
import { EmptyState, ErrorState, Skeleton } from '@/components/ui/States';
import OrderBreakdown from '@/features/orders/OrderBreakdown';
import OrderStatusBadge from '@/features/orders/OrderStatusBadge';
import { ordersApi } from '@/features/orders/ordersApi';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useRequest } from '@/hooks/useRequest';
import { formatDate } from '@/lib/format';

const OrderDetailPage = () => {
  const { id } = useParams();
  const {
    data: order,
    isLoading,
    error,
    reload,
  } = useRequest((signal) => ordersApi.get(id, { signal }), [id]);
  useDocumentTitle(order ? `Order ${order.orderNumber}` : 'Order');

  if (error?.status === 404 || error?.status === 400) {
    return (
      <EmptyState title="Order not found" action={<Button to="/account/orders">Back to my orders</Button>} />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumb
        items={[{ label: 'My orders', to: '/account/orders' }, { label: order?.orderNumber ?? 'Order' }]}
      />
      {isLoading && <Skeleton className="h-64 w-full" />}
      {error && <ErrorState message={error.message} onRetry={reload} />}
      {order && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-3xl font-bold">Order {order.orderNumber}</h1>
              <p className="text-muted">Placed on {formatDate(order.createdAt)}</p>
            </div>
            <OrderStatusBadge status={order.status} />
          </div>
          <OrderBreakdown order={order} />
        </>
      )}
    </div>
  );
};

export default OrderDetailPage;
