import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

import productsReducer from '@/features/products/productsSlice';
import filtersReducer from '@/features/filters/filtersSlice';
import cartReducer from '@/features/cart/cartSlice';
import wishlistReducer from '@/features/wishlist/wishlistSlice';
import compareReducer from '@/features/compare/compareSlice';
import exchangeReducer from '@/features/exchange/exchangeSlice';
import uiReducer from '@/features/ui/uiSlice';
import ordersReducer from '@/features/orders/ordersSlice';
import storesReducer from '@/features/stores/storesSlice';

const rootReducer = combineReducers({
  products: productsReducer,
  filters: filtersReducer,
  cart: cartReducer,
  wishlist: wishlistReducer,
  compare: compareReducer,
  exchange: exchangeReducer,
  ui: uiReducer,
  orders: ordersReducer,
  stores: storesReducer,
});

const persistConfig = {
  key: 'novaire-mobile-v1',
  storage,
  whitelist: ['cart', 'wishlist', 'compare', 'exchange'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
