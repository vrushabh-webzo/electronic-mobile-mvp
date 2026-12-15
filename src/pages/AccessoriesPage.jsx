import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, ShoppingBag, Star } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { selectAllAccessories } from '@/features/products/productsSlice';
import { addToCart } from '@/features/cart/cartSlice';
import { showToast } from '@/features/ui/uiSlice';
import { ACCESSORY_CATEGORIES } from '@/data/accessories';
import { formatINR } from '@/utils/formatters';

export default function AccessoriesPage() {
  const dispatch = useAppDispatch();
  const accessories = useAppSelector(selectAllAccessories);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = accessories.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (q && !`${item.name} ${item.brand} ${item.description}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [accessories, category, search, sortBy]);

  return (
    <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="border-b border-paleGray pb-8">
        <p className="label-micro">Atelier Essentials</p>
        <h1 className="mt-2 font-serif text-4xl text-charcoal sm:text-5xl">
          Tactile <span className="italic">Accessories</span>
        </h1>
        <p className="mt-3 max-w-xl text-sm text-muted">
          Calfskin sleeves, GaN monolith chargers, sapphire optics, and reference ANC audio.
        </p>

        {/* Filters + Search + Sort */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {ACCESSORY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`rounded-full border px-4 py-2 text-xs transition ${
                  category === cat.id
                    ? 'border-charcoal bg-charcoal text-ivory'
                    : 'border-paleGray bg-white text-charcoal hover:border-charcoal/40'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search accessories..."
                aria-label="Search accessories"
                className="w-full rounded-full border border-paleGray bg-white py-2 pl-10 pr-4 text-xs focus:border-charcoal focus:outline-none"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort accessories"
              className="rounded-full border border-paleGray bg-white px-4 py-2 text-xs font-medium text-charcoal focus:border-charcoal focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="card-editorial group flex flex-col overflow-hidden"
            >
              <div className="relative aspect-square overflow-hidden bg-[#F2F0EC]">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
                />
                <button
                  type="button"
                  onClick={() => {
                    dispatch(
                      addToCart({
                        id: item.id,
                        type: 'accessory',
                        slug: item.slug,
                        name: item.name,
                        brand: item.brand,
                        image: item.image,
                        price: item.price,
                        quantity: 1,
                      })
                    );
                    dispatch(showToast(`${item.name} added to bag`));
                  }}
                  className="absolute bottom-3.5 left-1/2 flex -translate-x-1/2 translate-y-3 items-center gap-1.5 rounded-full bg-charcoal px-4 py-2 font-sans text-[10px] uppercase tracking-[0.15em] text-ivory opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  <ShoppingBag className="h-3.5 w-3.5" /> Quick Add
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="label-micro text-[10px]">{item.brand}</span>
                    <span className="flex items-center gap-1 text-xs font-medium">
                      <Star className="h-3 w-3 fill-charcoal" /> {item.rating}
                    </span>
                  </div>
                  <h2 className="mt-1.5 font-serif text-lg text-charcoal">{item.name}</h2>
                  <p className="mt-1 line-clamp-2 text-xs text-muted">{item.description}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-paleGray pt-3">
                  <span className="text-[11px] text-muted">{item.compatibility}</span>
                  <span className="text-sm font-semibold text-charcoal">
                    {formatINR(item.price)}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
