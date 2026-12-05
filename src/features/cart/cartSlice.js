import { createSelector, createSlice } from '@reduxjs/toolkit';
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD, MAX_QTY } from '@/constants/catalog';

// The cart is used on many pages (navbar badge, product page, cart, checkout),
// changes often and must survive refresh, so it lives in Redux and is saved to localStorage.
// Item: { id, title, brand, price, mrp, image, alt, stock, qty }
// Prices here are only for display: the server recalculates everything when the order is placed.
const initialState = { items: [], promo: null }; // promo: { code, percent }

const clampQty = (qty, stock) => Math.max(1, Math.min(qty, MAX_QTY, stock ?? MAX_QTY));

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action) {
      const { product, qty = 1 } = action.payload;
      const existing = state.items.find((item) => item.id === product._id);
      if (existing) {
        existing.qty = clampQty(existing.qty + qty, product.stock);
      } else {
        state.items.push({
          id: product._id,
          title: product.title,
          brand: product.brand,
          price: product.price,
          mrp: product.mrp,
          image: product.image,
          alt: product.alt,
          category: product.category,
          stock: product.stock,
          qty: clampQty(qty, product.stock),
        });
      }
    },
    setQty(state, action) {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item) item.qty = clampQty(action.payload.qty, item.stock);
    },
    removeItem(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    applyPromo(state, action) {
      state.promo = action.payload;
    },
    removePromo(state) {
      state.promo = null;
    },
    clearCart() {
      return initialState;
    },
  },
});

export const { addItem, setQty, removeItem, applyPromo, removePromo, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

// ---- Selectors ----
export const selectCartItems = (state) => state.cart.items;
export const selectPromo = (state) => state.cart.promo;
export const selectCartCount = (state) => state.cart.items.reduce((sum, item) => sum + item.qty, 0);

// Memoised: recalculates only when items or promo change
export const selectCartTotals = createSelector([selectCartItems, selectPromo], (items, promo) => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = promo ? Math.round((subtotal * promo.percent) / 100) : 0;
  const deliveryFee = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  return { subtotal, discount, deliveryFee, total: subtotal - discount + deliveryFee };
});
