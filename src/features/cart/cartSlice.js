import { createSlice, createSelector } from '@reduxjs/toolkit';
import { COUPONS } from '@/data/offers';

const initialState = {
  items: [],
  couponCode: null,
  couponError: null,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const key = `${item.id}-${item.color || 'default'}-${item.storage || 'std'}`;
      const existing = state.items.find((i) => i.key === key);
      if (existing) {
        existing.quantity += item.quantity || 1;
      } else {
        state.items.push({ ...item, key, quantity: item.quantity || 1 });
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((i) => i.key !== action.payload);
    },
    updateQuantity: (state, action) => {
      const { key, quantity } = action.payload;
      const item = state.items.find((i) => i.key === key);
      if (!item) return;
      if (quantity <= 0) {
        state.items = state.items.filter((i) => i.key !== key);
      } else {
        item.quantity = quantity;
      }
    },
    applyCoupon: (state, action) => {
      const code = String(action.payload || '').trim().toUpperCase();
      const found = COUPONS.find((c) => c.code === code);
      if (!found) {
        state.couponError = 'Invalid privilege code. Try NOVAIRE10 or FIRST5000.';
        return;
      }
      state.couponCode = found.code;
      state.couponError = null;
    },
    removeCoupon: (state) => {
      state.couponCode = null;
      state.couponError = null;
    },
    clearCart: (state) => {
      state.items = [];
      state.couponCode = null;
      state.couponError = null;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  applyCoupon,
  removeCoupon,
  clearCart,
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;

export const selectCartCount = createSelector([selectCartItems], (items) =>
  items.reduce((acc, item) => acc + item.quantity, 0)
);

export const selectCartSubtotal = createSelector([selectCartItems], (items) =>
  items.reduce((acc, item) => acc + item.price * item.quantity, 0)
);

export const selectCartSummary = createSelector(
  [
    selectCartSubtotal,
    (state) => state.cart.couponCode,
    (state) => state.exchange.appliedToCart,
    (state) => state.exchange.estimatedValue,
  ],
  (subtotal, couponCode, exchangeApplied, exchangeValue) => {
    let couponDiscount = 0;
    if (couponCode) {
      const coupon = COUPONS.find((c) => c.code === couponCode);
      if (coupon && subtotal >= coupon.minOrder) {
        couponDiscount =
          coupon.type === 'percent'
            ? Math.min(Math.round((subtotal * coupon.value) / 100), coupon.maxDiscount)
            : coupon.value;
      }
    }

    const exchangeCredit = exchangeApplied ? Math.min(exchangeValue, Math.max(0, subtotal - couponDiscount)) : 0;
    const total = Math.max(0, subtotal - couponDiscount - exchangeCredit);

    return {
      subtotal,
      couponCode,
      couponDiscount,
      exchangeCredit,
      shipping: 0,
      total,
    };
  }
);

export default cartSlice.reducer;
