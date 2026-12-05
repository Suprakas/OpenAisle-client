import { useLocation, useParams } from 'react-router';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import { ErrorState, Skeleton } from '@/components/ui/States';
import OrderBreakdown from '@/features/orders/OrderBreakdown';
import { ordersApi } from '@/features/orders/ordersApi';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useRequest } from '@/hooks/useRequest';

const OrderSuccessPage = () => {
  useDocumentTitle('Order placed');
  const { id } = useParams();
  const location = useLocation();
  const passed = location.state?.order;

  // Checkout passes the order in navigation state; after a refresh we fetch it instead
  const { data, isLoading, error, reload } = useRequest(
    (signal) => (passed ? Promise.resolve(passed) : ordersApi.get(id, { signal })),
    [id],
  );

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-10 sm:px-6">
      {isLoading && <Skeleton className="h-40 w-full" />}
      {error && <ErrorState message={error.message} onRetry={reload} />}
      {data && (
        <>
          <div
            role="status"
            className="bg-success-bg flex flex-col items-center gap-3 rounded-2xl px-6 py-10 text-center"
          >
            <span className="bg-success grid size-14 place-items-center rounded-full text-white">
              <Icon name="check" size={28} />
            </span>
            <h1 className="text-3xl font-bold">Thank you, your order is placed</h1>
            <p className="text-body">
              Order <strong>{data.orderNumber}</strong> is confirmed. You can track it in My orders.
            </p>
          </div>
          <OrderBreakdown order={data} />
          <div className="flex flex-wrap justify-center gap-3">
            <Button to={`/account/orders/${data._id}`}>View order</Button>
            <Button to="/products" variant="secondary">
              Continue shopping
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

export default OrderSuccessPage;
