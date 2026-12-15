import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  searchQuery: '',
  brands: [],
  priceRange: [0, 200000],
  features: [],
  storages: [],
  tag: 'all',
  sortBy: 'popularity',
};

const toggleArrayItem = (arr, item) =>
  arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item];

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    toggleBrand: (state, action) => {
      state.brands = toggleArrayItem(state.brands, action.payload);
    },
    setBrands: (state, action) => {
      state.brands = action.payload;
    },
    setPriceRange: (state, action) => {
      state.priceRange = action.payload;
    },
    toggleFeature: (state, action) => {
      state.features = toggleArrayItem(state.features, action.payload);
    },
    toggleStorage: (state, action) => {
      state.storages = toggleArrayItem(state.storages, action.payload);
    },
    setTag: (state, action) => {
      state.tag = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    clearAllFilters: () => initialState,
  },
});

export const {
  setSearchQuery,
  toggleBrand,
  setBrands,
  setPriceRange,
  toggleFeature,
  toggleStorage,
  setTag,
  setSortBy,
  clearAllFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;
