import clsx from 'clsx';
import { discountPercent, formatPrice } from '@/lib/format';

const Price = ({ amount, mrp, size = 'md', showDiscount = false }) => {
  const off = discountPercent(amount, mrp);
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-2">
      <strong className={clsx('font-display font-bold', size === 'lg' ? 'text-3xl' : 'text-lg')}>
        {formatPrice(amount)}
      </strong>
      {off > 0 && (
        <>
          <s className="text-muted text-sm">
            <span className="sr-only">Original price </span>
            {formatPrice(mrp)}
          </s>
          {showDiscount && <span className="text-success text-sm font-semibold">{off}% off</span>}
        </>
      )}
    </span>
  );
};

export default Price;
