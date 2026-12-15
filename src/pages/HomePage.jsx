import { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Cpu,
  Feather,
  MapPin,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import {
  selectAllAccessories,
  selectBestsellers,
  selectNewArrivals,
} from '@/features/products/productsSlice';
import { setBrands, setTag, clearAllFilters } from '@/features/filters/filtersSlice';
import { setQuickViewPhone, showToast } from '@/features/ui/uiSlice';
import { addToCart } from '@/features/cart/cartSlice';
import { BRANDS } from '@/data/brands';
import { ASSETS } from '@/utils/assets';
import { formatINR } from '@/utils/formatters';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';
import SplitTextReveal from '@/components/animation/SplitTextReveal';
import MarqueeStrip from '@/components/animation/MarqueeStrip';
import MagneticButton from '@/components/ui/MagneticButton';
import PhoneCard from '@/components/product/PhoneCard';

gsap.registerPlugin(ScrollTrigger);

const FEATURE_STRIP = [
  { icon: Sparkles, title: 'Pure Display', desc: 'Calibrated LTPO 120Hz OLED' },
  { icon: Feather, title: 'Made for Comfort', desc: 'Balanced titanium ergonomics' },
  { icon: ShieldCheck, title: 'Crafted to Last', desc: 'Official 1-year atelier care' },
  { icon: Truck, title: 'Free Delivery', desc: 'Insured white-glove courier' },
];

const PERSONA_TILES = [
  {
    key: 'everyday',
    title: 'EVERYDAY',
    subtitle: 'Featherweight poise for daily clarity',
    image: ASSETS.ip17Blue,
  },
  {
    key: 'pro',
    title: 'PRO STUDIO',
    subtitle: 'Uncompromised silicon & ProMotion',
    image: ASSETS.fold,
  },
  {
    key: 'camera',
    title: 'OPTICS',
    subtitle: '1-inch sensors & periscope telephotos',
    image: ASSETS.pixel10,
  },
];

export default function HomePage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const bestsellers = useAppSelector(selectBestsellers);
  const newArrivals = useAppSelector(selectNewArrivals);
  const accessories = useAppSelector(selectAllAccessories).slice(0, 4);

  const heroRef = useRef(null);
  const heroImgRef = useRef(null);
  const exchangeImgRef = useRef(null);

  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // Hero image subtle parallax on scroll
      if (heroRef.current && heroImgRef.current) {
        gsap.to(heroImgRef.current, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Staggered editorial reveal for New Arrivals grid
      gsap.from('.arrival-stagger', {
        y: 32,
        opacity: 0,
        scale: 0.97,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.arrivals-grid',
          start: 'top 84%',
          once: true,
        },
      });

      // Clip-path image reveal for Exchange promotion
      if (exchangeImgRef.current) {
        gsap.fromTo(
          exchangeImgRef.current,
          { clipPath: 'inset(12% 0% 12% 0%)', scale: 1.06 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: exchangeImgRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      // Staggered fade-up on bestseller cards
      gsap.from('.bestseller-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.bestseller-grid',
          start: 'top 84%',
          once: true,
        },
      });
    });

    return () => ctx.revert();
  }, [reducedMotion, newArrivals.length]);

  const handleBrandClick = (brandName) => {
    dispatch(clearAllFilters());
    dispatch(setBrands([brandName]));
    navigate('/shop');
  };

  const handlePersonaClick = (tagKey) => {
    dispatch(clearAllFilters());
    dispatch(setTag(tagKey));
    navigate('/shop');
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-paleGray bg-ivory pb-16 pt-8 lg:pb-24 lg:pt-14"
      >
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <p className="label-micro">NOVAIRE MOBILE — CURATED FLAGSHIPS</p>
            <SplitTextReveal
              as="h1"
              immediate
              text="Technology, in its"
              italicText="finest form."
              className="mt-5 font-serif text-5xl leading-[1.03] text-charcoal sm:text-6xl xl:text-[74px]"
            />
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">
              An editorial boutique for precision titanium smartphones, computational optics, and
              white-glove exchange across India.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton onClick={() => navigate('/shop')} className="btn-pill">
                Shop Collection <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <Link to="/exchange" className="btn-pill-outline">
                Estimate Exchange
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-6 border-t border-paleGray pt-6">
              <div>
                <p className="font-serif text-2xl text-charcoal">18+</p>
                <p className="label-micro text-[10px]">Curated Flagships</p>
              </div>
              <div className="h-8 w-px bg-paleGray" />
              <div>
                <p className="font-serif text-2xl text-charcoal">8 Cities</p>
                <p className="label-micro text-[10px]">Private Demo Salons</p>
              </div>
              <div className="h-8 w-px bg-paleGray" />
              <div>
                <p className="font-serif text-2xl text-charcoal">0% EMI</p>
                <p className="label-micro text-[10px]">Up to 12 Months</p>
              </div>
            </div>
          </div>

          {/* Right Featured Original Mobile Photo */}
          <div className="relative lg:col-span-6">
            <div className="overflow-hidden rounded-[24px] border border-paleGray bg-white shadow-editorial">
              <div className="aspect-[4/4.2] overflow-hidden bg-[#ECEAE4]">
                <img
                  ref={heroImgRef}
                  src="/images/hero.jpg"
                  alt="NOVAIRE Featured Flagship Smartphone"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURE STRIP */}
      <section className="border-b border-paleGray bg-white">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 divide-y divide-paleGray sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {FEATURE_STRIP.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-center gap-4 px-6 py-7 lg:px-8">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-paleGray bg-ivory text-charcoal">
                  <Icon className="h-4 w-4 stroke-[1.5]" />
                </div>
                <div>
                  <p className="font-serif text-base text-charcoal">{item.title}</p>
                  <p className="mt-0.5 text-xs text-muted">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <MarqueeStrip />

      {/* 3. SHOP BY BRAND */}
      <section className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="label-micro">Shop By</p>
            <SplitTextReveal
              text="The Six"
              italicText="Maisons"
              className="mt-2 font-serif text-4xl text-charcoal sm:text-5xl"
            />
          </div>
          <Link
            to="/shop"
            className="label-micro inline-flex items-center gap-2 text-charcoal hover:opacity-70"
          >
            View All Products <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {BRANDS.map((brand) => (
            <button
              key={brand.id}
              type="button"
              onClick={() => handleBrandClick(brand.name)}
              className="card-editorial group flex flex-col justify-between p-5 text-left transition hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="label-micro text-[10px]">{brand.origin}</span>
                <Cpu className="h-3.5 w-3.5 text-sage transition group-hover:text-charcoal" />
              </div>
              <div className="mt-6">
                <p className="font-serif text-2xl text-charcoal">{brand.name}</p>
                <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-muted">
                  {brand.tagline}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. BESTSELLERS */}
      <section className="mx-auto max-w-[1400px] px-5 pb-20 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="label-micro">Most Coveted</p>
            <SplitTextReveal
              text="Atelier"
              italicText="Bestsellers"
              className="mt-2 font-serif text-4xl text-charcoal sm:text-5xl"
            />
          </div>
          <Link
            to="/shop"
            className="label-micro inline-flex items-center gap-2 text-charcoal hover:opacity-70"
          >
            Explore All <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="bestseller-grid mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bestsellers.map((phone) => (
            <div key={phone.id} className="bestseller-stagger">
              <PhoneCard
                phone={phone}
                onQuickView={(p) => dispatch(setQuickViewPhone(p))}
              />
            </div>
          ))}
        </div>
      </section>

      {/* 5. NEW ARRIVALS (EDITORIAL STAGGERED GRID) */}
      <section className="border-y border-paleGray bg-white py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="label-micro">Just Landed</p>
              <SplitTextReveal
                text="New"
                italicText="Arrivals"
                className="mt-2 font-serif text-4xl text-charcoal sm:text-5xl"
              />
            </div>
            <Link
              to="/shop"
              className="label-micro inline-flex items-center gap-2 text-charcoal hover:opacity-70"
            >
              View All New Arrivals <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="arrivals-grid mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.slice(0, 4).map((phone) => (
              <div key={phone.id} className="arrival-stagger">
                <PhoneCard
                  phone={phone}
                  onQuickView={(p) => dispatch(setQuickViewPhone(p))}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OFFERS & EXCHANGE PROMOTION */}
      <section className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 overflow-hidden rounded-[24px] border border-paleGray bg-white p-6 shadow-editorial lg:grid-cols-12 lg:p-10">
          <div className="lg:col-span-6">
            <div
              ref={exchangeImgRef}
              className="aspect-[16/11] overflow-hidden rounded-[20px] bg-[#EFECE6]"
            >
              <img
                src={ASSETS.exchange}
                alt="NOVAIRE Instant Exchange Atelier"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 lg:pl-6">
            <p className="label-micro">Trade-In Atelier</p>
            <SplitTextReveal
              text="Elevate your device with"
              italicText="instant credit."
              className="mt-3 font-serif text-4xl leading-tight text-charcoal sm:text-5xl"
            />
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Receive up to ₹64,000 in instant valuation for your current flagship. Transparent
              diagnostics, zero hidden deductions, and doorstep verification.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/exchange" className="btn-pill">
                Calculate Trade-In <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/compare" className="btn-pill-outline">
                Compare Specs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FIND YOUR PERFECT PHONE (3 IMAGE TILES WITH DARK CAPTION BARS) */}
      <section className="mx-auto max-w-[1400px] px-5 pb-20 sm:px-8 lg:px-12">
        <div className="text-center">
          <p className="label-micro">Curated By Purpose</p>
          <SplitTextReveal
            text="Find your"
            italicText="perfect phone"
            className="mt-2 font-serif text-4xl text-charcoal sm:text-5xl"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PERSONA_TILES.map((tile) => (
            <button
              key={tile.key}
              type="button"
              onClick={() => handlePersonaClick(tile.key)}
              className="group relative aspect-[4/5] overflow-hidden rounded-[24px] border border-paleGray text-left shadow-editorial"
            >
              <img
                src={tile.image}
                alt={tile.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-charcoal/95 px-6 py-5 text-ivory backdrop-blur-sm">
                <div>
                  <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em]">
                    {tile.title}
                  </p>
                  <p className="mt-1 text-xs text-ivory/75">{tile.subtitle}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 8. ACCESSORIES HIGHLIGHTS */}
      <section className="border-t border-paleGray bg-white py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="label-micro">Atelier Essentials</p>
              <SplitTextReveal
                text="Tactile"
                italicText="Accessories"
                className="mt-2 font-serif text-4xl text-charcoal sm:text-5xl"
              />
            </div>
            <Link
              to="/accessories"
              className="label-micro inline-flex items-center gap-2 text-charcoal hover:opacity-70"
            >
              View All Accessories <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {accessories.map((acc) => (
              <div
                key={acc.id}
                className="card-editorial group flex flex-col overflow-hidden"
              >
                <div className="aspect-square overflow-hidden bg-[#F2F0EC]">
                  <img
                    src={acc.image}
                    alt={acc.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="label-micro text-[10px]">{acc.brand}</p>
                    <h3 className="mt-1 font-serif text-lg text-charcoal">{acc.name}</h3>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-paleGray pt-3">
                    <span className="text-sm font-semibold text-charcoal">
                      {formatINR(acc.price)}
                    </span>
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
                      className="rounded-full border border-charcoal/20 px-3.5 py-1.5 font-sans text-[10px] uppercase tracking-[0.15em] text-charcoal transition hover:bg-charcoal hover:text-ivory"
                    >
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. STORE LOCATOR / BOOK A DEMO PROMPT */}
      <section className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 rounded-[24px] bg-charcoal p-8 text-ivory sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-sage">
              Private Experience
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">
              Visit a NOVAIRE <span className="italic">Salon.</span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-ivory/75">
              Experience titanium finishes, compare camera optics in our lighting studio, and
              complete an instant trade-in with a dedicated specialist across 8 Indian cities.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/stores"
                className="inline-flex items-center gap-2 rounded-full bg-ivory px-6 py-3.5 font-sans text-[11px] font-medium uppercase tracking-[0.15em] text-charcoal transition hover:bg-ivory/90"
              >
                <MapPin className="h-3.5 w-3.5" /> Book Private Demo
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] overflow-hidden rounded-[20px]">
              <img
                src={ASSETS.store}
                alt="NOVAIRE Boutique Interior"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
