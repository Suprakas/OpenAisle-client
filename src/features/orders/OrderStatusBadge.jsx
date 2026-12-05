import Badge from '@/components/ui/Badge';
import { ORDER_STATUS } from '@/constants/catalog';

const OrderStatusBadge = ({ status }) => {
  const config = ORDER_STATUS[status] ?? ORDER_STATUS.placed;
  return <Badge tone={config.tone}>{config.label}</Badge>;
};

export default OrderStatusBadge;
