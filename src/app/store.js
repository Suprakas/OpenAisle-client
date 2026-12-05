import { configureStore } from '@reduxjs/toolkit';
import cartReducer from '@/features/cart/cartSlice';
import { storage, STORAGE_KEYS } from '@/lib/storage';

export function createStore(preloadedCart = storage.get(STORAGE_KEYS.cart)) {
  const store = configureStore({
    reducer: { cart: cartReducer },
    preloadedState: preloadedCart ? { cart: preloadedCart } : undefined,
  });

  // Save the cart whenever it changes (guests keep their cart after refresh or login)
  let lastCart = store.getState().cart;
  store.subscribe(() => {
    const { cart } = store.getState();
    if (cart !== lastCart) {
      lastCart = cart;
      storage.set(STORAGE_KEYS.cart, cart);
    }
  });

  return store;
}

export const store = createStore();
