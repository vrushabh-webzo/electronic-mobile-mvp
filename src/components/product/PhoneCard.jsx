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
      className="card-editorial group relative flex flex-col overflow-hidden"
    >
      {/* Image Container */}
      <Link
        to={`/phone/${phone.slug}`}
        className="relative aspect-[4/4.3] overflow-hidden bg-[#F2F0EC]"
      >
        <img
          src={activeImage}
          alt={`${phone.brand} ${phone.name}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
        />

        {/* Top Badges */}
        <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-1.5">
          {phone.tags.includes('new') && (
            <span className="rounded-full bg-charcoal px-2.5 py-1 font-sans text-[10px] uppercase tracking-[0.14em] text-ivory">
              New
            </span>
          )}
          {discount > 0 && (
            <span className="rounded-full bg-white/90 px-2.5 py-1 font-sans text-[10px] font-medium text-charcoal backdrop-blur-sm">
              −{discount}%
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <motion.button
          type="button"
          onClick={handleWishlist}
          whileTap={{ scale: 0.8 }}
          aria-label={isWishlisted ? `Remove ${phone.name} from wishlist` : `Save ${phone.name}`}
          className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-sm backdrop-blur-sm transition hover:bg-white"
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

        {/* Quick View Hover Pill */}
        {onQuickView && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onQuickView(phone);
            }}
            className="absolute bottom-3.5 left-1/2 flex -translate-x-1/2 translate-y-3 items-center gap-1.5 rounded-full bg-charcoal/90 px-4 py-2 font-sans text-[10px] uppercase tracking-[0.15em] text-ivory opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
          >
            <Eye className="h-3.5 w-3.5" /> Quick View
          </button>
        )}
      </Link>

      {/* Details */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between">
            <span className="label-micro text-[10px]">{phone.brand}</span>
            <span className="flex items-center gap-1 text-xs font-medium text-charcoal">
              <Star className="h-3 w-3 fill-charcoal text-charcoal" />
              {phone.rating}
            </span>
          </div>

          <Link to={`/phone/${phone.slug}`} className="mt-1.5 block">
            <h3 className="font-serif text-xl text-charcoal transition group-hover:opacity-75">
              {phone.name}
            </h3>
          </Link>
          <p className="mt-1 line-clamp-1 text-xs text-muted">{phone.tagline}</p>
        </div>

        {/* Swatches & Price */}
        <div className="mt-4 flex items-end justify-between border-t border-paleGray/80 pt-3.5">
          <div className="flex items-center gap-1.5" role="group" aria-label="Color options">
            {phone.colors.map((c, idx) => (
              <button
                key={c.name}
                type="button"
                onClick={() => setSelectedColorIdx(idx)}
                title={c.name}
                aria-label={`Select ${c.name}`}
                className={`h-4 w-4 rounded-full border transition ${
                  idx === selectedColorIdx
                    ? 'scale-110 border-charcoal ring-2 ring-charcoal/20 ring-offset-1'
                    : 'border-charcoal/20 hover:scale-105'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>

          <div className="text-right">
            {phone.mrp > phone.price && (
              <p className="text-[11px] text-muted line-through">{formatINR(phone.mrp)}</p>
            )}
            <Link
              to={`/phone/${phone.slug}`}
              className="inline-flex items-center gap-1 font-sans text-sm font-semibold text-charcoal"
            >
              {formatINR(phone.price)}
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
