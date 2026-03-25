import { configureStore } from '@reduxjs/toolkit';
import cartReducer from '../features/cart/cartSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

// Save to localStorage
store.subscribe(() => {
  localStorage.setItem(
    'cart',
    JSON.stringify(store.getState().cart.items)
  );
});