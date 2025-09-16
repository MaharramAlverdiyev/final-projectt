import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../app/store';

// ---------------- Product slice ----------------
export const selectProducts = createSelector(
  (state: RootState) => state.product.products || [],
  (products) => products
);

// ---------------- Menu slice ----------------
export const selectMenuItems = createSelector(
  (state: RootState) => state.menu.value || [],
  (menuItems) => menuItems
);

export const selectActiveItem = createSelector(
  (state: RootState) => state.menu.activeItem,
  (activeItem) => activeItem
);

// ---------------- Wishlist slice (user-specific) ----------------
export const selectWishListItemsByUser = (userId: string) => createSelector(
  (state: RootState) => state.wishList.itemsByUser[userId] || [],
  (items) => items
);

// ---------------- Basket slice (user-specific) ----------------
export const selectBasketItemsByUser = (userId: string) => createSelector(
  (state: RootState) => state.basket.itemsByUser[userId] || [],
  (items) => items
);

// ---------------- Auth slice ----------------
export const selectUser = createSelector(
  (state: RootState) => state.auth,
  (user) => user
);
