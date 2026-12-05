import { describe, expect, it } from 'vitest';
import reducer, {
  addItem,
  applyPromo,
  removeItem,
  selectCartCount,
  selectCartTotals,
  setQty,
} from './cartSlice';

const headphones = { _id: 'p1', title: 'Over-Ear Pro', price: 7999, stock: 3 };
const cable = { _id: 'p2', title: 'USB-C Cable', price: 499, stock: 50 };
const stateOf = (cart) => ({ cart });

describe('cartSlice', () => {
  it('adds a product and merges repeat adds', () => {
    let cart = reducer(undefined, addItem({ product: headphones }));
    cart = reducer(cart, addItem({ product: headphones, qty: 1 }));
    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].qty).toBe(2);
  });

  it('never goes above the stock available', () => {
    const cart = reducer(undefined, addItem({ product: headphones, qty: 9 }));
    expect(cart.items[0].qty).toBe(3);
    expect(reducer(cart, setQty({ id: 'p1', qty: 0 })).items[0].qty).toBe(1);
  });

  it('removes an item', () => {
    const cart = reducer(reducer(undefined, addItem({ product: cable })), removeItem('p2'));
    expect(cart.items).toEqual([]);
  });

  it('calculates count, delivery and promo discount', () => {
    let cart = reducer(undefined, addItem({ product: cable, qty: 1 }));
    expect(selectCartTotals(stateOf(cart))).toEqual({
      subtotal: 499,
      discount: 0,
      deliveryFee: 99,
      total: 598,
    });

    cart = reducer(cart, addItem({ product: headphones }));
    cart = reducer(cart, applyPromo({ code: 'OPEN10', percent: 10 }));
    expect(selectCartCount(stateOf(cart))).toBe(2);
    expect(selectCartTotals(stateOf(cart))).toEqual({
      subtotal: 8498,
      discount: 850,
      deliveryFee: 0,
      total: 7648,
    });
  });
});
