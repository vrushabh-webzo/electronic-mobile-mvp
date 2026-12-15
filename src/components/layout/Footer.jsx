import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { useAppDispatch } from '@/app/hooks';
import { showToast } from '@/features/ui/uiSlice';

export default function Footer() {
  const dispatch = useAppDispatch();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
    dispatch(showToast('Welcome to the NOVAIRE Private Dispatch.'));
  };

  return (
    <footer className="border-t border-paleGray bg-ivory text-charcoal">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5">
            <p className="font-serif text-2xl tracking-[0.18em]">NOVAIRE MOBILE</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              An editorial luxury boutique for flagship smartphones, acoustic essentials, and
              white-glove exchange across India.
            </p>

            <form onSubmit={handleSubscribe} className="mt-8 max-w-md">
              <label htmlFor="newsletter-email" className="label-micro block">
                Private Dispatch &amp; Launch Access
              </label>
              <div className="mt-3 flex items-center rounded-full border border-charcoal/20 bg-white p-1.5 pl-5 focus-within:border-charcoal">
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full bg-transparent text-sm text-charcoal placeholder:text-muted/60 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-charcoal text-ivory transition hover:bg-charcoal/90"
                >
                  {subscribed ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                </button>
              </div>
            </form>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="label-micro text-charcoal">Collection</h3>
              <ul className="mt-5 space-y-3 text-sm text-muted">
                <li>
                  <Link to="/shop" className="transition hover:text-charcoal">
                    All Smartphones
                  </Link>
                </li>
                <li>
                  <Link to="/accessories" className="transition hover:text-charcoal">
                    Atelier Accessories
                  </Link>
                </li>
                <li>
                  <Link to="/compare" className="transition hover:text-charcoal">
                    Compare Flagships
                  </Link>
                </li>
                <li>
                  <Link to="/exchange" className="transition hover:text-charcoal">
                    Exchange Calculator
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="label-micro text-charcoal">Concierge</h3>
              <ul className="mt-5 space-y-3 text-sm text-muted">
                <li>
                  <Link to="/stores" className="transition hover:text-charcoal">
                    Boutique Locator
                  </Link>
                </li>
                <li>
                  <Link to="/stores" className="transition hover:text-charcoal">
                    Book Private Demo
                  </Link>
                </li>
                <li>
                  <Link to="/cart" className="transition hover:text-charcoal">
                    Track Bag &amp; Orders
                  </Link>
                </li>
                <li>
                  <a href="mailto:concierge@novaire.in" className="transition hover:text-charcoal">
                    concierge@novaire.in
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="label-micro text-charcoal">Policies</h3>
              <ul className="mt-5 space-y-3 text-sm text-muted">
                <li>14-Day Sealed Return</li>
                <li>1-Year Official Warranty</li>
                <li>Insured Express Courier</li>
                <li>+91 22 4890 1120</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-paleGray pt-8 text-xs text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} NOVAIRE MOBILE. Crafted in India.</p>
          <p className="label-micro">Kala Ghoda • Khan Market • Indiranagar</p>
        </div>
      </div>
    </footer>
  );
}
