import { createSlice } from '@reduxjs/toolkit';

const compareSlice = createSlice({
  name: 'compare',
  initialState: {
    ids: ['phone-01', 'phone-04'],
  },
  reducers: {
    addToCompare: (state, action) => {
      const id = action.payload;
      if (state.ids.includes(id)) return;
      if (state.ids.length >= 3) {
        state.ids = [...state.ids.slice(1), id];
      } else {
        state.ids.push(id);
      }
    },
    removeFromCompare: (state, action) => {
      state.ids = state.ids.filter((id) => id !== action.payload);
    },
    clearCompare: (state) => {
      state.ids = [];
    },
  },
});

export const { addToCompare, removeFromCompare, clearCompare } = compareSlice.actions;
export const selectCompareIds = (state) => state.compare.ids;

export default compareSlice.reducer;
