import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { selectCartCount } from '@/features/cart/cartSlice';
import { selectCompareIds } from '@/features/compare/compareSlice';
import { setCartDrawerOpen, setSearchOpen } from '@/features/ui/uiSlice';

const NAV_LINKS = [
  { to: '/shop', label: 'Shop' },
  { to: '/exchange', label: 'Exchange' },
  { to: '/accessories', label: 'Accessories' },
  { to: '/stores', label: 'Atelier' },
  { to: '/compare', label: 'Compare' },
];

export default function Header() {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const cartCount = useAppSelector(selectCartCount);
  const compareCount = useAppSelector(selectCompareIds).length;

  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 140 && y > lastY) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-40 border-b border-paleGray/80 bg-ivory/85 backdrop-blur-xl transition-transform duration-500 ease-luxury ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-12">
          {/* Left: Logo First + Divider + Nav Links */}
          <div className="flex items-center gap-5 lg:gap-7">
            <Link
              to="/"
              className="flex items-center gap-2.5 text-charcoal"
              aria-label="NOVAIRE MOBILE Home"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-charcoal text-ivory">
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3ZM12 7.2L8 9.5V14.5L12 16.8L16 14.5V9.5L12 7.2Z" />
                </svg>
              </span>
              <span className="font-serif text-base font-medium tracking-[0.16em] text-charcoal sm:text-lg">
                NOVAIRE
              </span>
            </Link>

            <span className="hidden h-5 w-px bg-charcoal/15 lg:block" aria-hidden="true" />

            <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `font-sans text-xs font-medium tracking-wide transition-colors ${
                      isActive ? 'text-charcoal' : 'text-charcoal/65 hover:text-charcoal'
                    }`
                  }
                >
                  {link.label}
                  {link.to === '/compare' && compareCount > 0 && (
                    <span className="ml-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-sage/60 text-[10px] font-semibold text-charcoal">
                      {compareCount}
                    </span>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Right: Search + Cart + Pill CTA + Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => dispatch(setSearchOpen(true))}
              aria-label="Search smartphones"
              className="flex h-9 w-9 items-center justify-center rounded-full text-charcoal/80 transition hover:bg-paleGray/70 hover:text-charcoal"
            >
              <Search className="h-4 w-4 stroke-[1.75]" />
            </button>

            <button
              type="button"
              id="header-cart-icon"
              onClick={() => dispatch(setCartDrawerOpen(true))}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className="flex h-9 items-center gap-1.5 rounded-full border border-charcoal/12 bg-ivory/80 px-3 text-charcoal transition hover:border-charcoal/30"
            >
              <ShoppingBag className="h-3.5 w-3.5 stroke-[1.75]" />
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                  className="font-sans text-[11px] font-semibold tabular-nums"
                >
                  {cartCount}
                </motion.span>
              </AnimatePresence>
            </button>

            <Link
              to="/shop"
              className="hidden rounded-full bg-charcoal px-4 py-2 font-sans text-xs font-medium text-ivory transition hover:bg-charcoal/90 sm:inline-flex"
            >
              Shop Now
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-full text-charcoal transition hover:bg-paleGray/70 lg:hidden"
            >
              <Menu className="h-4 w-4 stroke-[1.75]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal/40 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-80 max-w-[85vw] flex-col justify-between bg-ivory p-6 shadow-2xl"
              aria-label="Mobile Navigation"
            >
              <div>
                <div className="flex items-center justify-between border-b border-paleGray pb-5">
                  <span className="font-serif text-lg tracking-[0.2em]">NOVAIRE</span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="rounded-full p-2 hover:bg-paleGray"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <nav className="mt-8 flex flex-col gap-5">
                  {[
                    { to: '/', label: 'Home' },
                    ...NAV_LINKS,
                    { to: '/cart', label: `Bag & Checkout (${cartCount})` },
                  ].map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({ isActive }) =>
                        `font-serif text-2xl transition-colors ${
                          isActive ? 'italic text-charcoal' : 'text-charcoal/70 hover:text-charcoal'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </nav>
              </div>
              <p className="label-micro">Curated Flagship Boutique • India</p>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
