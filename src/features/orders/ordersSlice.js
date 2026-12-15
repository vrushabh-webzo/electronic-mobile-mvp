import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const placeOrder = createAsyncThunk('orders/placeOrder', async (orderPayload) => {
  await new Promise((r) => setTimeout(r, 650));
  const orderNumber = `NV-${Math.floor(100000 + Math.random() * 900000)}`;
  return {
    ...orderPayload,
    orderNumber,
    createdAt: new Date().toISOString(),
    status: 'Confirmed',
  };
});

const ordersSlice = createSlice({
  name: 'orders',
  initialState: {
    orders: [],
    lastOrder: null,
    status: 'idle',
  },
  reducers: {
    resetOrderStatus: (state) => {
      state.status = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(placeOrder.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.lastOrder = action.payload;
        state.orders.unshift(action.payload);
      });
  },
});

export const { resetOrderStatus } = ordersSlice.actions;
export default ordersSlice.reducer;
