import { AnimatePresence, motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import {
  selectFilteredPhones,
  selectProductsStatus,
} from '@/features/products/productsSlice';
import {
  clearAllFilters,
  setPriceRange,
  setSearchQuery,
  setSortBy,
  setTag,
  toggleBrand,
  toggleFeature,
  toggleStorage,
} from '@/features/filters/filtersSlice';
import { setFilterDrawerOpen, setQuickViewPhone } from '@/features/ui/uiSlice';
import { formatINR } from '@/utils/formatters';
import FilterSidebar from '@/components/product/FilterSidebar';
import PhoneCard from '@/components/product/PhoneCard';

export default function ShopPage() {
  const dispatch = useAppDispatch();
  const phones = useAppSelector(selectFilteredPhones);
  const status = useAppSelector(selectProductsStatus);
  const filters = useAppSelector((s) => s.filters);
  const drawerOpen = useAppSelector((s) => s.ui.filterDrawerOpen);

  const activeChips = [
    ...filters.brands.map((b) => ({ type: 'brand', label: b, remove: () => dispatch(toggleBrand(b)) })),
    ...filters.features.map((f) => ({ type: 'feat', label: f, remove: () => dispatch(toggleFeature(f)) })),
    ...filters.storages.map((s) => ({ type: 'stor', label: s, remove: () => dispatch(toggleStorage(s)) })),
    ...(filters.tag !== 'all'
      ? [{ type: 'tag', label: `Curation: ${filters.tag}`, remove: () => dispatch(setTag('all')) }]
      : []),
    ...(filters.priceRange[1] < 200000
      ? [
          {
            type: 'price',
            label: `Under ${formatINR(filters.priceRange[1])}`,
            remove: () => dispatch(setPriceRange([0, 200000])),
          },
        ]
      : []),
  ];

  return (
    <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      {/* Header */}
      <div className="border-b border-paleGray pb-8">
        <p className="label-micro">The Collection</p>
        <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h1 className="font-serif text-4xl text-charcoal sm:text-5xl">
            Curated <span className="italic">Smartphones</span>
          </h1>
          <p className="text-sm text-muted">
            Showing <span className="font-medium text-charcoal">{phones.length}</span> flagship devices
          </p>
        </div>

        {/* Search & Sort Bar */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-md">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={filters.searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              placeholder="Search model, brand, or chip..."
              aria-label="Search smartphones"
              className="w-full rounded-full border border-paleGray bg-white py-2.5 pl-11 pr-4 text-sm text-charcoal placeholder:text-muted/60 focus:border-charcoal focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => dispatch(setFilterDrawerOpen(true))}
              className="inline-flex items-center gap-2 rounded-full border border-paleGray bg-white px-4 py-2.5 text-xs font-medium text-charcoal lg:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
            </button>

            <select
              value={filters.sortBy}
              onChange={(e) => dispatch(setSortBy(e.target.value))}
              aria-label="Sort smartphones"
              className="rounded-full border border-paleGray bg-white px-4 py-2.5 text-xs font-medium text-charcoal focus:border-charcoal focus:outline-none"
            >
              <option value="popularity">Sort: Popularity</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest Arrivals</option>
            </select>
          </div>
        </div>

        {/* Active Filter Chips */}
        {activeChips.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {activeChips.map((chip) => (
              <button
                key={`${chip.type}-${chip.label}`}
                type="button"
                onClick={chip.remove}
                className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/20 bg-white px-3 py-1 text-xs text-charcoal transition hover:border-charcoal"
              >
                <span>{chip.label}</span>
                <X className="h-3 w-3" />
              </button>
            ))}
            <button
              type="button"
              onClick={() => dispatch(clearAllFilters())}
              className="ml-1 text-xs text-muted underline underline-offset-4 hover:text-charcoal"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Desktop Sticky Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-28 rounded-[24px] border border-paleGray bg-white p-6 shadow-editorial">
            <FilterSidebar />
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {status === 'loading' ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="h-[420px] animate-pulse rounded-[20px] border border-paleGray bg-white/70"
                />
              ))}
            </div>
          ) : phones.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-[24px] border border-paleGray bg-white px-6 py-20 text-center">
              <p className="label-micro">No Matches</p>
              <h2 className="mt-2 font-serif text-3xl text-charcoal">
                No devices match your criteria
              </h2>
              <p className="mt-2 max-w-md text-sm text-muted">
                Try adjusting your price ceiling, storage tier, or brand selection.
              </p>
              <button
                type="button"
                onClick={() => dispatch(clearAllFilters())}
                className="btn-pill mt-6"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {phones.map((phone) => (
                  <PhoneCard
                    key={phone.id}
                    phone={phone}
                    onQuickView={(p) => dispatch(setQuickViewPhone(p))}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch(setFilterDrawerOpen(false))}
            className="fixed inset-0 z-50 bg-charcoal/40 backdrop-blur-sm lg:hidden"
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="h-full w-80 max-w-[85vw] overflow-y-auto bg-ivory p-6 shadow-2xl"
            >
              <FilterSidebar onClose={() => dispatch(setFilterDrawerOpen(false))} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
