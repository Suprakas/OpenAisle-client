import { LOW_STOCK } from '@/constants/catalog';

const StockStatus = ({ stock, className = 'text-sm font-medium' }) => {
  if (stock <= 0) return <span className={`${className} text-danger`}>Out of stock</span>;
  if (stock <= LOW_STOCK) return <span className={`${className} text-warning`}>Only {stock} left</span>;
  return <span className={`${className} text-success`}>In stock</span>;
};

export default StockStatus;
