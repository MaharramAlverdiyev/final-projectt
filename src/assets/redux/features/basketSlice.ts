import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface BasketState {
  itemsByUser: { [userId: string]: any[] };
}

const initialState: BasketState = {
  itemsByUser: {},
};

const basketSlice = createSlice({
  name: "basket",
  initialState,
  reducers: {
    toggleBasket: (state, action: PayloadAction<{ userId: string; product: any }>) => {
      const { userId, product } = action.payload;
      if (!state.itemsByUser[userId]) state.itemsByUser[userId] = [];

      const exists = state.itemsByUser[userId].some(item => item.id === product.id);

      if (exists) {
        state.itemsByUser[userId] = state.itemsByUser[userId].filter(item => item.id !== product.id);
      } else {
        state.itemsByUser[userId].push(product);
      }

      localStorage.setItem("basket", JSON.stringify(state.itemsByUser));
    }
  }
});

export const { toggleBasket } = basketSlice.actions;
export default basketSlice.reducer;
