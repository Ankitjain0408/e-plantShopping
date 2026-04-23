import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  totalQuantity: 0,
  totalPrice: 0
};

const CartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action) {
      const newItem = action.payload;
      const existingItem = state.items.find(item => item.id === newItem.id);

      if (existingItem) {
        existingItem.quantity++;
        existingItem.totalPrice += newItem.price;
      } else {
        state.items.push({
          id: newItem.id,
          name: newItem.name,
          price: newItem.price,
          image: newItem.image,
          quantity: 1,
          totalPrice: newItem.price,
          category: newItem.category
        });
      }

      state.totalQuantity++;
      state.totalPrice += newItem.price;
    },

    updateQuantity(state, action) {
      const { itemId, quantity } = action.payload;
      const item = state.items.find(item => item.id === itemId);

      if (item) {
        const oldQuantity = item.quantity;
        const quantityDiff = quantity - oldQuantity;
        
        item.quantity = quantity;
        item.totalPrice = item.price * quantity;
        state.totalQuantity += quantityDiff;
        state.totalPrice += item.price * quantityDiff;
      }
    },

    removeItem(state, action) {
      const itemId = action.payload;
      const item = state.items.find(item => item.id === itemId);

      if (item) {
        state.totalQuantity -= item.quantity;
        state.totalPrice -= item.totalPrice;
        state.items = state.items.filter(item => item.id !== itemId);
      }
    },

    clearCart(state) {
      state.items = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
    }
  }
});

export const { addItem, removeItem, updateQuantity, clearCart } = CartSlice.actions;
export default CartSlice.reducer;
