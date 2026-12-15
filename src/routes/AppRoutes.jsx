import { lazy, Suspense } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

const HomePage = lazy(() => import('@/pages/HomePage'));
const ShopPage = lazy(() => import('@/pages/ShopPage'));
const ProductDetailsPage = lazy(() => import('@/pages/ProductDetailsPage'));
const ComparePage = lazy(() => import('@/pages/ComparePage'));
const ExchangePage = lazy(() => import('@/pages/ExchangePage'));
const AccessoriesPage = lazy(() => import('@/pages/AccessoriesPage'));
const StoresPage = lazy(() => import('@/pages/StoresPage'));
const CartPage = lazy(() => import('@/pages/CartPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

function RouteLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-paleGray border-t-charcoal" />
        <p className="label-micro">Loading Atelier</p>
      </div>
    </div>
  );
}

function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function AppRoutes() {
  const location = useLocation();

  return (
    <Suspense fallback={<RouteLoader />}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageTransition>
                <HomePage />
              </PageTransition>
            }
          />
          <Route
            path="/shop"
            element={
              <PageTransition>
                <ShopPage />
              </PageTransition>
            }
          />
          <Route
            path="/phone/:slug"
            element={
              <PageTransition>
                <ProductDetailsPage />
              </PageTransition>
            }
          />
          <Route
            path="/compare"
            element={
              <PageTransition>
                <ComparePage />
              </PageTransition>
            }
          />
          <Route
            path="/exchange"
            element={
              <PageTransition>
                <ExchangePage />
              </PageTransition>
            }
          />
          <Route
            path="/accessories"
            element={
              <PageTransition>
                <AccessoriesPage />
              </PageTransition>
            }
          />
          <Route
            path="/stores"
            element={
              <PageTransition>
                <StoresPage />
              </PageTransition>
            }
          />
          <Route
            path="/cart"
            element={
              <PageTransition>
                <CartPage />
              </PageTransition>
            }
          />
          <Route
            path="*"
            element={
              <PageTransition>
                <NotFoundPage />
              </PageTransition>
            }
          />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}
