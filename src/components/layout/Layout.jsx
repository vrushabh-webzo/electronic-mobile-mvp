import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenis } from '@/hooks/useLenis';
import Header from './Header';
import Footer from './Footer';
import SearchOverlay from './SearchOverlay';
import CartDrawer from './CartDrawer';
import Toast from '@/components/ui/Toast';
import QuickViewModal from '@/components/product/QuickViewModal';

export default function Layout({ children }) {
  const { pathname } = useLocation();
  useLenis();

  useEffect(() => {
    window.scrollTo(0, 0);
    const id = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);
    return () => clearTimeout(id);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-ivory text-charcoal">
      <Header />
      <main className="flex-1 pt-16 lg:pt-20">{children}</main>
      <Footer />
      <SearchOverlay />
      <CartDrawer />
      <QuickViewModal />
      <Toast />
    </div>
  );
}
