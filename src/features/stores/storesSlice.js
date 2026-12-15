import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { STORES } from '@/data/stores';

export const fetchStores = createAsyncThunk('stores/fetchStores', async () => {
  await new Promise((r) => setTimeout(r, 200));
  return STORES;
});

export const bookDemo = createAsyncThunk('stores/bookDemo', async (booking) => {
  await new Promise((r) => setTimeout(r, 450));
  return {
    ...booking,
    id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
    createdAt: new Date().toISOString(),
  };
});

const storesSlice = createSlice({
  name: 'stores',
  initialState: {
    list: STORES,
    bookings: [],
    status: 'idle',
    bookingStatus: 'idle',
  },
  reducers: {
    resetBookingStatus: (state) => {
      state.bookingStatus = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStores.fulfilled, (state, action) => {
        state.list = action.payload;
      })
      .addCase(bookDemo.pending, (state) => {
        state.bookingStatus = 'loading';
      })
      .addCase(bookDemo.fulfilled, (state, action) => {
        state.bookingStatus = 'succeeded';
        state.bookings.unshift(action.payload);
      });
  },
});

export const { resetBookingStatus } = storesSlice.actions;
export default storesSlice.reducer;
