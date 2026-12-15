import { createSlice, createAsyncThunk, createSelector } from '@reduxjs/toolkit';
import { PHONES } from '@/data/phones';
import { ACCESSORIES } from '@/data/accessories';

const delay = (ms = 260) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchPhones = createAsyncThunk('products/fetchPhones', async () => {
  await delay(280);
  return PHONES;
});

export const fetchAccessories = createAsyncThunk('products/fetchAccessories', async () => {
  await delay(220);
  return ACCESSORIES;
});

const initialState = {
  phones: PHONES,
  accessories: ACCESSORIES,
  status: 'idle',
  accessoriesStatus: 'idle',
  error: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPhones.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchPhones.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.phones = action.payload;
      })
      .addCase(fetchPhones.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchAccessories.pending, (state) => {
        state.accessoriesStatus = 'loading';
      })
      .addCase(fetchAccessories.fulfilled, (state, action) => {
        state.accessoriesStatus = 'succeeded';
        state.accessories = action.payload;
      });
  },
});

export const selectAllPhones = (state) => state.products.phones;
export const selectAllAccessories = (state) => state.products.accessories;
export const selectProductsStatus = (state) => state.products.status;
export const selectFilters = (state) => state.filters;

export const selectPhoneBySlug = (slug) =>
  createSelector([selectAllPhones], (phones) => phones.find((p) => p.slug === slug));

export const selectBestsellers = createSelector([selectAllPhones], (phones) =>
  phones.filter((p) => p.tags.includes('bestseller')).slice(0, 4)
);

export const selectNewArrivals = createSelector([selectAllPhones], (phones) =>
  phones.filter((p) => p.tags.includes('new'))
);

export const selectFilteredPhones = createSelector(
  [selectAllPhones, selectFilters],
  (phones, filters) => {
    const query = filters.searchQuery.trim().toLowerCase();

    const filtered = phones.filter((phone) => {
      if (query) {
        const hay = `${phone.brand} ${phone.name} ${phone.tagline} ${phone.specs.processor}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }

      if (filters.brands.length > 0 && !filters.brands.includes(phone.brand)) {
        return false;
      }

      if (phone.price < filters.priceRange[0] || phone.price > filters.priceRange[1]) {
        return false;
      }

      if (filters.features.length > 0) {
        const phoneFeatures = phone.specs.features || [];
        const hasAll = filters.features.every((f) => phoneFeatures.includes(f));
        if (!hasAll) return false;
      }

      if (filters.storages.length > 0) {
        const sizes = phone.storageVariants.map((v) => v.size);
        const hasStorage = filters.storages.some((s) => sizes.includes(s));
        if (!hasStorage) return false;
      }

      if (filters.tag && filters.tag !== 'all') {
        if (!phone.tags.includes(filters.tag)) return false;
      }

      return true;
    });

    const sorted = [...filtered];
    switch (filters.sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'newest':
        sorted.sort((a, b) => (b.tags.includes('new') ? 1 : 0) - (a.tags.includes('new') ? 1 : 0));
        break;
      case 'popularity':
      default:
        sorted.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
    }

    return sorted;
  }
);

export default productsSlice.reducer;
