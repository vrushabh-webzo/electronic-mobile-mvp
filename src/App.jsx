import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { useAppDispatch } from '@/app/hooks';
import { fetchPhones, fetchAccessories } from '@/features/products/productsSlice';
import { fetchStores } from '@/features/stores/storesSlice';
import Layout from '@/components/layout/Layout';
import AppRoutes from '@/routes/AppRoutes';

export default function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchPhones());
    dispatch(fetchAccessories());
    dispatch(fetchStores());
  }, [dispatch]);

  return (
    <BrowserRouter>
      <Layout>
        <AppRoutes />
      </Layout>
    </BrowserRouter>
  );
}
