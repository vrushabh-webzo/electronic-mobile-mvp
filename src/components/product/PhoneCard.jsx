import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Eye, Star, ArrowUpRight } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { toggleWishlist, selectWishlistIds } from '@/features/wishlist/wishlistSlice';
import { showToast } from '@/features/ui/uiSlice';
import { formatINR, calculateDiscountPercent } from '@/utils/formatters';

export default function PhoneCard({ phone, onQuickView }) {
  const dispatch = useAppDispatch();
  const wishlistIds = useAppSelector(selectWishlistIds);
  const isWishlisted = wishlistIds.includes(phone.id);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);

  const activeColor = phone.colors[selectedColorIdx] || phone.colors[0];
  const activeImage = activeColor?.image || phone.images[0];
  const discount = calculateDiscountPercent(phone.price, phone.mrp);

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(phone.id));
    dispatch(
      showToast(
        isWishlisted ? `${phone.name} removed from saved` : `${phone.name} saved to wishlist`
      )
    );
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex aspect-[0.64] min-h-[360px] flex-col overflow-hidden rounded-[30px] bg-charcoal shadow-editorial transition duration-500 ease-luxury hover:-translate-y-1 hover:shadow-editorial-hover"
    >
      <Link
        to={`/phone/${phone.slug}`}
        aria-label={`View ${phone.brand} ${phone.name}`}
        className="absolute inset-0"
      >
        <img
          src={activeImage}
          alt={`${phone.brand} ${phone.name}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/45 to-transparent" />
      </Link>

      <div className="absolute left-4 right-4 top-4 z-10 flex items-start justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {phone.tags.includes('new') && (
            <span className="rounded-full bg-white/90 px-2.5 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.1em] text-charcoal backdrop-blur-sm">
              New
            </span>
          )}
          {discount > 0 && (
            <span className="rounded-full bg-white/90 px-2.5 py-1 font-sans text-[10px] font-medium text-charcoal backdrop-blur-sm">
              −{discount}%
            </span>
          )}
        </div>

        <div className="flex gap-1.5">
          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(phone)}
              aria-label={`Quick view ${phone.name}`}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-sm backdrop-blur-sm transition hover:bg-white"
            >
              <Eye className="h-4 w-4" />
            </button>
          )}
          <motion.button
            type="button"
            onClick={handleWishlist}
            whileTap={{ scale: 0.8 }}
            aria-label={isWishlisted ? `Remove ${phone.name} from wishlist` : `Save ${phone.name}`}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-sm backdrop-blur-sm transition hover:bg-white"
          >
            <motion.div
              animate={isWishlisted ? { scale: [1, 1.35, 1] } : { scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Heart
                className={`h-4 w-4 ${
                  isWishlisted ? 'fill-charcoal text-charcoal' : 'text-charcoal/70'
                }`}
              />
            </motion.div>
          </motion.button>
        </div>
      </div>

      <div className="relative z-10 mt-auto p-4 text-white sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-white/75">
            {phone.brand}
          </span>
          <span className="shrink-0 rounded-full bg-charcoal/70 px-2.5 py-1 font-sans text-xs font-semibold text-white backdrop-blur-sm">
            {formatINR(phone.price)}
          </span>
        </div>

        <Link to={`/phone/${phone.slug}`} className="mt-1.5 block">
          <h3 className="line-clamp-2 font-sans text-xl font-semibold leading-tight tracking-tight text-white transition group-hover:text-white/80">
            {phone.name}
          </h3>
        </Link>

        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            <Star className="h-3 w-3 fill-white text-white" />
            {phone.rating} Rated
          </span>
          <div className="flex items-center gap-1.5" role="group" aria-label="Color options">
            {phone.colors.map((c, idx) => (
              <button
                key={c.name}
                type="button"
                onClick={() => setSelectedColorIdx(idx)}
                title={c.name}
                aria-label={`Select ${c.name}`}
                aria-pressed={idx === selectedColorIdx}
                className={`h-3.5 w-3.5 rounded-full border border-white/70 transition ${
                  idx === selectedColorIdx
                    ? 'scale-110 ring-2 ring-white/60 ring-offset-1 ring-offset-charcoal/30'
                    : 'hover:scale-110'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>

        <Link
          to={`/phone/${phone.slug}`}
          className="mt-3.5 flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 font-sans text-sm font-semibold text-charcoal shadow-sm transition hover:bg-white/90"
        >
          View Phone
          <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </motion.article>
  );
}
