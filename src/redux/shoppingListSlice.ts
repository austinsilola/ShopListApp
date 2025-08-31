import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ShoppingListItem } from '../types';

interface ShoppingListState {
  items: ShoppingListItem[];
}

const initialState: ShoppingListState = {
  items: [],
};

const shoppingListSlice = createSlice({
  name: 'shoppingList',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<ShoppingListItem>) => {
      state.items.push(action.payload);
    },
    updateItem: (state, action: PayloadAction<ShoppingListItem>) => {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    deleteItem: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    setItems: (state, action: PayloadAction<ShoppingListItem[]>) => {
      state.items = action.payload;
    },
  },
});

export const { addItem, updateItem, deleteItem, setItems } = shoppingListSlice.actions;

export default shoppingListSlice.reducer;