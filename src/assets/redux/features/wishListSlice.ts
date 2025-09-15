import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface WishListState {
  itemsByUser: { [userId: string]: any[] };
}

const initialState: WishListState = {
  itemsByUser: JSON.parse(localStorage.getItem("wishListByUser") || "{}"),
};

const wishListSlice = createSlice({
  name: "wishList",
  initialState,
  reducers: {
    // Card-da toggle üçün
    toggleWishList: (state, action: PayloadAction<{ userId: string; product: any }>) => {
      const { userId, product } = action.payload;
      if (!state.itemsByUser[userId]) state.itemsByUser[userId] = [];

      const exists = state.itemsByUser[userId].some((item) => item.id === product.id);
      if (exists) {
        state.itemsByUser[userId] = state.itemsByUser[userId].filter((item) => item.id !== product.id);
      } else {
        state.itemsByUser[userId].push(product);
      }

      localStorage.setItem("wishListByUser", JSON.stringify(state.itemsByUser));
    },

    // Səhifələr üçün ayrıca çıxartma
    removeFromWishList: (state, action: PayloadAction<{ userId: string; productId: string }>) => {
      const { userId, productId } = action.payload;
      if (!state.itemsByUser[userId]) return;

      state.itemsByUser[userId] = state.itemsByUser[userId].filter((item) => item.id !== productId);

      localStorage.setItem("wishListByUser", JSON.stringify(state.itemsByUser));
    },

    clearWishList: (state, action: PayloadAction<{ userId: string }>) => {
      const { userId } = action.payload;
      state.itemsByUser[userId] = [];
      localStorage.setItem("wishListByUser", JSON.stringify(state.itemsByUser));
    },
  },
});

export const { toggleWishList, removeFromWishList, clearWishList } = wishListSlice.actions;
export default wishListSlice.reducer;
