import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  brand: '',
  model: '',
  storage: '',
  condition: {
    screen: 'flawless',
    body: 'flawless',
    battery: '85+',
    functional: true,
  },
  estimatedValue: 0,
  deductions: [],
  appliedToCart: false,
};

const exchangeSlice = createSlice({
  name: 'exchange',
  initialState,
  reducers: {
    setExchangeQuote: (state, action) => {
      return { ...state, ...action.payload };
    },
    applyExchangeToCart: (state) => {
      if (state.estimatedValue > 0) {
        state.appliedToCart = true;
      }
    },
    removeExchangeFromCart: (state) => {
      state.appliedToCart = false;
    },
    clearExchange: () => initialState,
  },
});

export const {
  setExchangeQuote,
  applyExchangeToCart,
  removeExchangeFromCart,
  clearExchange,
} = exchangeSlice.actions;

export default exchangeSlice.reducer;
