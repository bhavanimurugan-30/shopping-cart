import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartItem, Product } from '../../types';
interface CartState { items: CartItem[] }
const loadCart = (): CartItem[] => {
  try { return JSON.parse(localStorage.getItem('zeit-cart') ?? '[]') as CartItem[]; }
  catch { return []; }
};
const initialState: CartState = { items: loadCart() };
const cartSlice = createSlice({
  name: 'cart', initialState,
  reducers: {
    addToCart(state, action: PayloadAction<Product>) {
      const found = state.items.find((item) => item.id === action.payload.id);
      if (found) found.quantity += 1;
      else state.items.push({ ...action.payload, quantity: 1 });
    },
    increaseQuantity(state, action: PayloadAction<string>) {
      const item = state.items.find((entry) => entry.id === action.payload);
      if (item) item.quantity += 1;
    },
    decreaseQuantity(state, action: PayloadAction<string>) {
      const item = state.items.find((entry) => entry.id === action.payload);
      if (item) item.quantity -= 1;
      state.items = state.items.filter((entry) => entry.quantity > 0);
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    clearCart(state) { state.items = []; },
  },
});
export const { addToCart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
