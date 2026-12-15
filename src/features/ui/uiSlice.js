import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  searchOpen: false,
  cartDrawerOpen: false,
  filterDrawerOpen: false,
  quickViewPhone: null,
  toast: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSearchOpen: (state, action) => {
      state.searchOpen = action.payload;
    },
    setCartDrawerOpen: (state, action) => {
      state.cartDrawerOpen = action.payload;
    },
    setFilterDrawerOpen: (state, action) => {
      state.filterDrawerOpen = action.payload;
    },
    setQuickViewPhone: (state, action) => {
      state.quickViewPhone = action.payload;
    },
    showToast: (state, action) => {
      state.toast = {
        id: Date.now(),
        message: action.payload.message || action.payload,
        type: action.payload.type || 'success',
      };
    },
    clearToast: (state) => {
      state.toast = null;
    },
  },
});

export const {
  setSearchOpen,
  setCartDrawerOpen,
  setFilterDrawerOpen,
  setQuickViewPhone,
  showToast,
  clearToast,
} = uiSlice.actions;

export default uiSlice.reducer;
