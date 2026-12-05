export const CATEGORIES = ['Headphones', 'Speakers', 'Accessories', 'Assistive tech'];

export const CATEGORY_BLURBS = {
  Headphones: 'Over-ear, in-ear, open-ear',
  Speakers: 'Portable and home audio',
  Accessories: 'Chargers, cables, stands',
  'Assistive tech': 'Ergonomic keyboards and mice',
};

export const SORT_OPTIONS = [
  { value: 'popular', label: 'Most popular' },
  { value: 'rating', label: 'Top rated' },
  { value: 'price_asc', label: 'Price: low to high' },
  { value: 'price_desc', label: 'Price: high to low' },
  { value: 'newest', label: 'Newest' },
];

export const RATING_OPTIONS = [4, 3, 2];
export const PRICE_STEP = 500;
export const PAGE_SIZE = 12;
export const LOW_STOCK = 5;
export const FREE_DELIVERY_THRESHOLD = 999;
export const DELIVERY_FEE = 99;
export const MAX_QTY = 10;

export const PAYMENT_METHODS = [
  { value: 'upi', label: 'UPI (demo)' },
  { value: 'card', label: 'Card (demo)' },
  { value: 'cod', label: 'Cash on delivery' },
];

export const ORDER_STATUS = {
  placed: { label: 'Placed', tone: 'neutral' },
  shipped: { label: 'Shipped', tone: 'warning' },
  delivered: { label: 'Delivered', tone: 'success' },
  cancelled: { label: 'Cancelled', tone: 'danger' },
};
