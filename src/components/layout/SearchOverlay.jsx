import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { setSearchOpen } from '@/features/ui/uiSlice';
import { selectAllPhones } from '@/features/products/productsSlice';
import { setSearchQuery } from '@/features/filters/filtersSlice';
import { formatINR } from '@/utils/formatters';

export default function SearchOverlay() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const isOpen = useAppSelector((s) => s.ui.searchOpen);
  const phones = useAppSelector(selectAllPhones);
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) dispatch(setSearchOpen(false));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, dispatch]);

  const matches = query.trim()
    ? phones
        .filter((p) =>
          `${p.brand} ${p.name} ${p.tagline}`.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 6)
    : phones.slice(0, 4);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(setSearchQuery(query));
    dispatch(setSearchOpen(false));
    navigate('/shop');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-charcoal/45 backdrop-blur-sm"
          onClick={() => dispatch(setSearchOpen(false))}
        >
          <motion.div
            initial={{ y: -32, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Search smartphones"
            className="mx-auto w-full bg-ivory px-5 pb-10 pt-6 shadow-2xl sm:px-8 lg:px-12"
          >
            <div className="mx-auto max-w-4xl">
              <div className="flex items-center justify-between">
                <span className="label-micro">Search Collection</span>
                <button
                  type="button"
                  onClick={() => dispatch(setSearchOpen(false))}
                  aria-label="Close search"
                  className="rounded-full p-2 text-charcoal transition hover:bg-paleGray"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-4 flex items-center gap-3 border-b border-charcoal/25 pb-3">
                <Search className="h-5 w-5 text-muted" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search iPhone 17 Pro, Galaxy S25 Ultra, Pixel 10..."
                  className="w-full bg-transparent font-serif text-xl text-charcoal placeholder:text-muted/50 focus:outline-none sm:text-2xl"
                />
                {query && (
                  <button
                    type="submit"
                    className="btn-pill shrink-0 py-2 text-[10px]"
                  >
                    View All <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </form>

              <div className="mt-6">
                <p className="label-micro mb-3">
                  {query.trim() ? 'Matching Devices' : 'Curated Highlights'}
                </p>
                {matches.length === 0 ? (
                  <p className="py-6 text-sm text-muted">
                    No smartphones found for &ldquo;{query}&rdquo;.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {matches.map((phone) => (
                      <button
                        key={phone.id}
                        type="button"
                        onClick={() => {
                          dispatch(setSearchOpen(false));
                          navigate(`/phone/${phone.slug}`);
                        }}
                        className="flex items-center gap-4 rounded-2xl border border-paleGray bg-white p-3 text-left transition hover:border-charcoal/40"
                      >
                        <img
                          src={phone.images[0]}
                          alt={phone.name}
                          className="h-14 w-14 rounded-xl object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="label-micro text-[10px]">{phone.brand}</p>
                          <p className="truncate font-serif text-base text-charcoal">{phone.name}</p>
                          <p className="text-xs text-muted">{formatINR(phone.price)}</p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
