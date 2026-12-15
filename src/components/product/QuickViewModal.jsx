import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, ShoppingBag, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { setQuickViewPhone, showToast } from '@/features/ui/uiSlice';
import { addToCart } from '@/features/cart/cartSlice';
import { formatINR } from '@/utils/formatters';

export default function QuickViewModal() {
  const dispatch = useAppDispatch();
  const phone = useAppSelector((s) => s.ui.quickViewPhone);
  const [colorIdx, setColorIdx] = useState(0);
  const [storageIdx, setStorageIdx] = useState(0);
  const [added, setAdded] = useState(false);

  if (!phone) return null;

  const selectedColor = phone.colors[colorIdx] || phone.colors[0];
  const selectedStorage = phone.storageVariants[storageIdx] || phone.storageVariants[0];

  const handleAdd = () => {
    dispatch(
      addToCart({
        id: phone.id,
        type: 'phone',
        slug: phone.slug,
        name: phone.name,
        brand: phone.brand,
        image: selectedColor?.image || phone.images[0],
        color: selectedColor?.name,
        storage: selectedStorage?.size,
        price: selectedStorage?.price || phone.price,
        quantity: 1,
      })
    );
    setAdded(true);
    dispatch(showToast(`${phone.name} added to bag`));
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => dispatch(setQuickViewPhone(null))}
        className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/45 p-4 backdrop-blur-sm"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${phone.name}`}
          className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-[24px] border border-paleGray bg-ivory shadow-2xl md:grid-cols-2"
        >
          <button
            type="button"
            onClick={() => dispatch(setQuickViewPhone(null))}
            aria-label="Close quick view"
            className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-sm hover:bg-white"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="aspect-square bg-[#EFECE6]">
            <img
              src={selectedColor?.image || phone.images[0]}
              alt={phone.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <p className="label-micro">{phone.brand}</p>
              <h3 className="mt-1 font-serif text-3xl text-charcoal">{phone.name}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">{phone.tagline}</p>

              <p className="mt-4 font-sans text-2xl font-semibold text-charcoal">
                {formatINR(selectedStorage?.price || phone.price)}
              </p>

              <div className="mt-5">
                <p className="label-micro text-[10px]">Finish: {selectedColor?.name}</p>
                <div className="mt-2 flex gap-2">
                  {phone.colors.map((c, idx) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setColorIdx(idx)}
                      aria-label={c.name}
                      className={`h-6 w-6 rounded-full border ${
                        idx === colorIdx ? 'ring-2 ring-charcoal ring-offset-2' : 'border-charcoal/20'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <p className="label-micro text-[10px]">Storage</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {phone.storageVariants.map((v, idx) => (
                    <button
                      key={v.size}
                      type="button"
                      onClick={() => setStorageIdx(idx)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                        idx === storageIdx
                          ? 'border-charcoal bg-charcoal text-ivory'
                          : 'border-paleGray bg-white text-charcoal hover:border-charcoal/40'
                      }`}
                    >
                      {v.size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <button type="button" onClick={handleAdd} className="btn-pill w-full">
                {added ? (
                  <>
                    <Check className="h-4 w-4" /> Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" /> Add to Bag
                  </>
                )}
              </button>
              <Link
                to={`/phone/${phone.slug}`}
                onClick={() => dispatch(setQuickViewPhone(null))}
                className="btn-pill-outline w-full"
              >
                Full Specifications <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
