import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeftRight,
  ArrowRight,
  Box,
  Check,
  ChevronDown,
  GitCompare,
  Heart,
  Image as ImageIcon,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import {
  selectAllAccessories,
  selectAllPhones,
  selectPhoneBySlug,
} from '@/features/products/productsSlice';
import { addToCart } from '@/features/cart/cartSlice';
import { selectWishlistIds, toggleWishlist } from '@/features/wishlist/wishlistSlice';
import { addToCompare, removeFromCompare, selectCompareIds } from '@/features/compare/compareSlice';
import { showToast } from '@/features/ui/uiSlice';
import { formatEMI, formatINR, calculateDiscountPercent } from '@/utils/formatters';
import PhoneCard from '@/components/product/PhoneCard';

const Phone3DCanvas = lazy(() => import('@/components/three/Phone3DCanvas'));

export default function ProductDetailsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const phone = useAppSelector(selectPhoneBySlug(slug));
  const allPhones = useAppSelector(selectAllPhones);
  const accessories = useAppSelector(selectAllAccessories).slice(0, 3);
  const wishlistIds = useAppSelector(selectWishlistIds);
  const compareIds = useAppSelector(selectCompareIds);
  const exchange = useAppSelector((s) => s.exchange);

  const [viewMode, setViewMode] = useState('photos'); // 'photos' | '3d'
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedStorageIdx, setSelectedStorageIdx] = useState(0);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('specs'); // 'specs' | 'reviews' | 'faqs'
  const [openFaq, setOpenFaq] = useState(0);
  const [pincode, setPincode] = useState('');
  const [pincodeResult, setPincodeResult] = useState(null);
  const [addedAnim, setAddedAnim] = useState(false);
  const [flyParticle, setFlyParticle] = useState(null);
  const addBtnRef = useRef(null);

  useEffect(() => {
    setSelectedColorIdx(0);
    setSelectedStorageIdx(0);
    setActivePhotoIdx(0);
    setViewMode('photos');
  }, [slug]);

  if (!phone) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-28 text-center">
        <p className="label-micro">Archive</p>
        <h1 className="mt-3 font-serif text-4xl text-charcoal">Device not found</h1>
        <Link to="/shop" className="btn-pill mt-6">
          Browse All Smartphones <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    );
  }

  const activeColor = phone.colors[selectedColorIdx] || phone.colors[0];
  const activeStorage = phone.storageVariants[selectedStorageIdx] || phone.storageVariants[0];
  const activePrice = activeStorage?.price || phone.price;
  const galleryImages = Array.from(
    new Set([activeColor?.image, ...phone.images].filter(Boolean))
  );
  const currentImage = galleryImages[activePhotoIdx] || galleryImages[0];

  const isWishlisted = wishlistIds.includes(phone.id);
  const isCompared = compareIds.includes(phone.id);
  const discount = calculateDiscountPercent(phone.price, phone.mrp);

  const similarPhones = allPhones
    .filter((p) => p.id !== phone.id && (p.brand === phone.brand || Math.abs(p.price - phone.price) < 35000))
    .slice(0, 4);

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: phone.id,
        type: 'phone',
        slug: phone.slug,
        name: phone.name,
        brand: phone.brand,
        image: currentImage,
        color: activeColor?.name,
        storage: activeStorage?.size,
        price: activePrice,
        quantity: 1,
      })
    );
    setAddedAnim(true);
    dispatch(showToast(`${phone.name} (${activeStorage?.size}) added to bag`));
    setTimeout(() => setAddedAnim(false), 1500);

    // Fly-to-cart animation
    const btnRect = addBtnRef.current?.getBoundingClientRect();
    const cartRect = document.getElementById('header-cart-icon')?.getBoundingClientRect();
    if (btnRect && cartRect) {
      setFlyParticle({
        id: Date.now(),
        fromX: btnRect.left + btnRect.width / 2,
        fromY: btnRect.top + btnRect.height / 2,
        toX: cartRect.left + cartRect.width / 2,
        toY: cartRect.top + cartRect.height / 2,
      });
      setTimeout(() => setFlyParticle(null), 750);
    }
  };

  const handlePincodeCheck = (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode.trim())) {
      setPincodeResult({ valid: false, message: 'Enter a valid 6-digit Indian pincode.' });
      return;
    }
    setPincodeResult({
      valid: true,
      message: `Express insured delivery to ${pincode} by Tomorrow, 6:00 PM.`,
    });
  };

  return (
    <div className="mx-auto max-w-[1400px] px-5 pb-28 pt-10 sm:px-8 lg:px-12 lg:pb-20">
      {/* Fly-to-cart particle */}
      {flyParticle && (
        <motion.div
          key={flyParticle.id}
          initial={{
            position: 'fixed',
            left: flyParticle.fromX,
            top: flyParticle.fromY,
            scale: 1,
            opacity: 1,
            zIndex: 60,
          }}
          animate={{
            left: flyParticle.toX,
            top: flyParticle.toY,
            scale: 0.3,
            opacity: 0.2,
          }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-charcoal shadow-lg"
        />
      )}

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-muted">
        <Link to="/" className="hover:text-charcoal">
          Home
        </Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-charcoal">
          Shop
        </Link>
        <span>/</span>
        <span className="text-charcoal">{phone.name}</span>
      </nav>

      {/* Main Split */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left: Sticky Gallery + 3D Toggle */}
        <div className="lg:col-span-6">
          <div className="lg:sticky lg:top-28">
            <div className="mb-4 flex items-center justify-between">
              <div className="inline-flex rounded-full border border-paleGray bg-white p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('photos')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] transition ${
                    viewMode === 'photos'
                      ? 'bg-charcoal text-ivory'
                      : 'text-muted hover:text-charcoal'
                  }`}
                >
                  <ImageIcon className="h-3.5 w-3.5" /> Photos
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('3d')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] transition ${
                    viewMode === '3d'
                      ? 'bg-charcoal text-ivory'
                      : 'text-muted hover:text-charcoal'
                  }`}
                >
                  <Box className="h-3.5 w-3.5" /> 3D View
                </button>
              </div>
              <span className="label-micro text-[10px]">
                {phone.stock > 0 ? `In Stock (${phone.stock} units)` : 'Out of Stock'}
              </span>
            </div>

            {viewMode === 'photos' ? (
              <div className="group relative aspect-square overflow-hidden rounded-[24px] border border-paleGray bg-white shadow-editorial">
                <img
                  src={currentImage}
                  alt={`${phone.brand} ${phone.name} in ${activeColor?.name}`}
                  className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-110"
                />
              </div>
            ) : (
              <div className="overflow-hidden rounded-[24px] border border-paleGray bg-gradient-to-b from-white to-[#ECEAE4] shadow-editorial">
                <Suspense
                  fallback={
                    <div className="flex h-[460px] items-center justify-center">
                      <span className="label-micro">Loading 3D Studio...</span>
                    </div>
                  }
                >
                  <Phone3DCanvas
                    color={activeColor?.hex || '#171717'}
                    fallbackImage={currentImage}
                    fallbackAlt={phone.name}
                    interactive
                    className="h-[420px] w-full sm:h-[480px]"
                  />
                </Suspense>
              </div>
            )}

            {/* Thumbnails */}
            {viewMode === 'photos' && galleryImages.length > 1 && (
              <div className="mt-4 flex gap-3">
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActivePhotoIdx(idx)}
                    className={`h-20 w-20 overflow-hidden rounded-2xl border transition ${
                      idx === activePhotoIdx
                        ? 'border-charcoal ring-2 ring-charcoal/15'
                        : 'border-paleGray opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Product Info & Configurator */}
        <div className="lg:col-span-6">
          <div className="flex items-center justify-between">
            <span className="label-micro">{phone.brand}</span>
            <div className="flex items-center gap-1.5 text-sm font-medium text-charcoal">
              <Star className="h-4 w-4 fill-charcoal text-charcoal" />
              <span>{phone.rating}</span>
              <span className="text-xs text-muted">({phone.reviewCount} reviews)</span>
            </div>
          </div>

          <h1 className="mt-2 font-serif text-4xl text-charcoal sm:text-5xl">{phone.name}</h1>
          <p className="mt-3 text-base leading-relaxed text-muted">{phone.tagline}</p>

          {/* Price */}
          <div className="mt-6 flex flex-wrap items-baseline gap-3 border-b border-paleGray pb-6">
            <span className="font-sans text-3xl font-semibold text-charcoal">
              {formatINR(activePrice)}
            </span>
            {phone.mrp > phone.price && (
              <span className="text-base text-muted line-through">{formatINR(phone.mrp)}</span>
            )}
            {discount > 0 && (
              <span className="rounded-full bg-sage/30 px-3 py-1 text-xs font-medium text-charcoal">
                Save {discount}%
              </span>
            )}
            <p className="w-full text-xs text-muted">
              No-cost EMI from <strong className="text-charcoal">{formatEMI(activePrice)}</strong>{' '}
              • Inclusive of all taxes
            </p>
          </div>

          {/* Color Swatches */}
          <div className="mt-6">
            <p className="label-micro">
              Finish: <span className="text-charcoal">{activeColor?.name}</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {phone.colors.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => {
                    setSelectedColorIdx(idx);
                    setActivePhotoIdx(0);
                  }}
                  aria-label={`Select ${c.name}`}
                  className="relative flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/20"
                  style={{ backgroundColor: c.hex }}
                >
                  {idx === selectedColorIdx && (
                    <motion.span
                      layoutId="pdp-color-ring"
                      className="absolute -inset-1 rounded-full border-2 border-charcoal"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Storage Selector */}
          <div className="mt-7">
            <p className="label-micro">Capacity</p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {phone.storageVariants.map((variant, idx) => (
                <button
                  key={variant.size}
                  type="button"
                  onClick={() => setSelectedStorageIdx(idx)}
                  className={`relative rounded-full border px-5 py-2.5 text-xs font-medium transition ${
                    idx === selectedStorageIdx
                      ? 'border-charcoal text-ivory'
                      : 'border-paleGray bg-white text-charcoal hover:border-charcoal/40'
                  }`}
                >
                  {idx === selectedStorageIdx && (
                    <motion.span
                      layoutId="pdp-storage-pill"
                      className="absolute inset-0 rounded-full bg-charcoal"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{variant.size}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              ref={addBtnRef}
              type="button"
              onClick={handleAddToCart}
              className="btn-pill flex-1 py-4"
            >
              {addedAnim ? (
                <>
                  <Check className="h-4 w-4" /> Added to Bag
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" /> Add to Bag — {formatINR(activePrice)}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                dispatch(toggleWishlist(phone.id));
                dispatch(
                  showToast(isWishlisted ? 'Removed from wishlist' : 'Saved to wishlist')
                );
              }}
              aria-label="Toggle wishlist"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-paleGray bg-white transition hover:border-charcoal"
            >
              <Heart
                className={`h-4 w-4 ${isWishlisted ? 'fill-charcoal text-charcoal' : 'text-charcoal'}`}
              />
            </button>

            <button
              type="button"
              onClick={() => {
                if (isCompared) {
                  dispatch(removeFromCompare(phone.id));
                  dispatch(showToast('Removed from compare'));
                } else {
                  dispatch(addToCompare(phone.id));
                  dispatch(showToast('Added to compare'));
                }
              }}
              aria-label="Toggle compare"
              className={`flex h-12 items-center gap-2 rounded-full border px-4 text-xs font-medium transition ${
                isCompared
                  ? 'border-charcoal bg-charcoal text-ivory'
                  : 'border-paleGray bg-white text-charcoal hover:border-charcoal'
              }`}
            >
              <GitCompare className="h-4 w-4" />
              <span className="hidden sm:inline">{isCompared ? 'Comparing' : 'Compare'}</span>
            </button>
          </div>

          {/* Exchange Offer Box */}
          <div className="mt-7 flex items-center justify-between gap-4 rounded-[20px] border border-paleGray bg-white p-5">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ivory text-charcoal">
                <ArrowLeftRight className="h-4 w-4" />
              </div>
              <div>
                <p className="font-serif text-base text-charcoal">NOVAIRE Instant Exchange</p>
                <p className="mt-0.5 text-xs text-muted">
                  {exchange.appliedToCart && exchange.estimatedValue > 0
                    ? `Active quote: ${formatINR(exchange.estimatedValue)} applied to bag.`
                    : 'Save up to ₹64,000 when trading in your current flagship.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('/exchange')}
              className="shrink-0 text-xs font-medium underline underline-offset-4 hover:opacity-70"
            >
              {exchange.estimatedValue > 0 ? 'Recalculate' : 'Estimate'}
            </button>
          </div>

          {/* Delivery Pincode Check */}
          <div className="mt-5 rounded-[20px] border border-paleGray bg-white p-5">
            <form onSubmit={handlePincodeCheck} className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-muted" />
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Enter 6-digit pincode for delivery ETA"
                aria-label="Delivery pincode"
                className="w-full bg-transparent text-xs text-charcoal placeholder:text-muted/60 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-ivory px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-charcoal hover:bg-paleGray"
              >
                Check
              </button>
            </form>
            {pincodeResult && (
              <p
                className={`mt-2.5 flex items-center gap-1.5 text-xs ${
                  pincodeResult.valid ? 'text-emerald-700' : 'text-red-600'
                }`}
              >
                {pincodeResult.valid && <Truck className="h-3.5 w-3.5" />}
                {pincodeResult.message}
              </p>
            )}
          </div>

          {/* Tabs: Specifications / Reviews / FAQs */}
          <div className="mt-10">
            <div className="flex gap-6 border-b border-paleGray">
              {[
                { id: 'specs', label: 'Specifications' },
                { id: 'reviews', label: `Reviews (${phone.reviewCount})` },
                { id: 'faqs', label: 'FAQs' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative pb-3 font-sans text-xs uppercase tracking-[0.15em] transition ${
                    activeTab === tab.id ? 'font-semibold text-charcoal' : 'text-muted hover:text-charcoal'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.span
                      layoutId="pdp-tab-line"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-charcoal"
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="mt-6">
              {activeTab === 'specs' && (
                <dl className="divide-y divide-paleGray rounded-[20px] border border-paleGray bg-white px-5">
                  {[
                    ['Display', phone.specs.display],
                    ['Processor', phone.specs.processor],
                    ['Memory (RAM)', phone.specs.ram],
                    ['Camera System', phone.specs.camera],
                    ['Battery', phone.specs.battery],
                    ['Charging', phone.specs.charging],
                    ['Operating System', phone.specs.os],
                    ['Weight', phone.specs.weight],
                  ].map(([label, val]) => (
                    <div key={label} className="grid grid-cols-3 gap-4 py-3.5 text-xs">
                      <dt className="font-medium text-muted">{label}</dt>
                      <dd className="col-span-2 text-charcoal">{val}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-6">
                  {/* Rating Breakdown Bars */}
                  <div className="rounded-[20px] border border-paleGray bg-white p-5">
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <p className="font-serif text-4xl text-charcoal">{phone.rating}</p>
                        <p className="label-micro text-[10px]">Out of 5</p>
                      </div>
                      <div className="flex-1 space-y-1.5">
                        {[
                          [5, 82],
                          [4, 14],
                          [3, 3],
                          [2, 1],
                          [1, 0],
                        ].map(([stars, pct]) => (
                          <div key={stars} className="flex items-center gap-2 text-[11px]">
                            <span className="w-3 text-muted">{stars}</span>
                            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-paleGray">
                              <div
                                className="h-full rounded-full bg-charcoal"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <span className="w-8 text-right text-muted">{pct}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {phone.reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-[20px] border border-paleGray bg-white p-5"
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-serif text-base text-charcoal">{rev.title}</p>
                        <span className="flex items-center gap-1 text-xs font-medium">
                          <Star className="h-3 w-3 fill-charcoal" /> {rev.rating}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-muted">{rev.comment}</p>
                      <p className="mt-3 text-[11px] text-muted">
                        {rev.author} • {rev.city} • {rev.date}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'faqs' && (
                <div className="space-y-3">
                  {phone.faqs.map((faq, idx) => (
                    <div
                      key={idx}
                      className="rounded-[20px] border border-paleGray bg-white px-5 py-4"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                        className="flex w-full items-center justify-between text-left text-sm font-medium text-charcoal"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 transition-transform ${
                            openFaq === idx ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {openFaq === idx && (
                          <motion.p
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden pt-2 text-xs leading-relaxed text-muted"
                          >
                            {faq.a}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 text-xs text-muted">
            <ShieldCheck className="h-4 w-4 text-sage" />
            <span>Official 1-Year Manufacturer Warranty • 14-Day Sealed Return</span>
          </div>
        </div>
      </div>

      {/* Related Accessories */}
      <section className="mt-20 border-t border-paleGray pt-14">
        <div className="flex items-end justify-between">
          <div>
            <p className="label-micro">Pair With</p>
            <h2 className="mt-1 font-serif text-3xl text-charcoal">
              Curated <span className="italic">Accessories</span>
            </h2>
          </div>
          <Link to="/accessories" className="label-micro text-charcoal hover:opacity-70">
            View All →
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {accessories.map((acc) => (
            <div key={acc.id} className="card-editorial flex items-center gap-4 p-4">
              <img
                src={acc.image}
                alt={acc.name}
                className="h-20 w-20 rounded-2xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="label-micro text-[10px]">{acc.brand}</p>
                <p className="truncate font-serif text-base text-charcoal">{acc.name}</p>
                <p className="mt-1 text-xs font-medium text-charcoal">{formatINR(acc.price)}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  dispatch(
                    addToCart({
                      id: acc.id,
                      type: 'accessory',
                      slug: acc.slug,
                      name: acc.name,
                      brand: acc.brand,
                      image: acc.image,
                      price: acc.price,
                      quantity: 1,
                    })
                  );
                  dispatch(showToast(`${acc.name} added to bag`));
                }}
                className="rounded-full border border-charcoal/20 px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] hover:bg-charcoal hover:text-ivory"
              >
                Add
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Similar Phones */}
      {similarPhones.length > 0 && (
        <section className="mt-20 border-t border-paleGray pt-14">
          <p className="label-micro">You May Also Consider</p>
          <h2 className="mt-1 font-serif text-3xl text-charcoal">
            Similar <span className="italic">Flagships</span>
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {similarPhones.map((p) => (
              <PhoneCard key={p.id} phone={p} />
            ))}
          </div>
        </section>
      )}

      {/* Sticky Mobile Add-To-Cart Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between border-t border-paleGray bg-ivory/95 px-5 py-3 backdrop-blur-md lg:hidden">
        <div>
          <p className="font-serif text-sm text-charcoal">{phone.name}</p>
          <p className="text-xs font-semibold text-charcoal">{formatINR(activePrice)}</p>
        </div>
        <button type="button" onClick={handleAddToCart} className="btn-pill py-2.5">
          {addedAnim ? 'Added ✓' : 'Add to Bag'}
        </button>
      </div>
    </div>
  );
}
