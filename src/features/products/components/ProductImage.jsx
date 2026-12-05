import { useState } from 'react';
import clsx from 'clsx';
import Icon from '@/components/ui/Icon';

const CATEGORY_ICON = {
  Headphones: 'headphones',
  Speakers: 'speaker',
  Accessories: 'plug',
  'Assistive tech': 'keyboard',
};

// Shows the product photo, or a neutral placeholder with a category icon
// when there is no image (or it fails to load).
const ProductImage = ({ product, className, iconSize = 48, eager = false }) => {
  const [failed, setFailed] = useState(false);

  if (!product.image || failed) {
    return (
      <div className={clsx('bg-placeholder text-muted grid place-items-center', className)}>
        <Icon name={CATEGORY_ICON[product.category] ?? 'headphones'} size={iconSize} />
      </div>
    );
  }

  return (
    <img
      src={product.image}
      alt={product.alt || product.title}
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={clsx('bg-placeholder object-cover', className)}
    />
  );
};

export default ProductImage;
