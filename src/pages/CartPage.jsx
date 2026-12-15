import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Minus,
  Plus,
  ShoppingBag,
  Smartphone,
  Tag,
  Trash2,
  Truck,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import {
  applyCoupon,
  clearCart,
  removeCoupon,
  removeFromCart,
  selectCartItems,
  selectCartSummary,
  updateQuantity,
} from '@/features/cart/cartSlice';
import { removeExchangeFromCart } from '@/features/exchange/exchangeSlice';
import { placeOrder } from '@/features/orders/ordersSlice';
import { showToast } from '@/features/ui/uiSlice';
import { COUPONS } from '@/data/offers';
import { formatINR } from '@/utils/formatters';

const deliverySchema = z.object({
  fullName: z.string().min(2, 'Enter your full name'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
  address: z.string().min(6, 'Enter your street address'),
  city: z.string().min(2, 'Enter your city'),
  state: z.string().min(2, 'Enter your state'),
  pincode: z.string().regex(/^\d{6}$/, 'Enter a 6-digit pincode'),
});

const STEPS = ['Bag', 'Delivery', 'Payment', 'Confirmation'];

export default function CartPage() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const summary = useAppSelector(selectCartSummary);
  const couponError = useAppSelector((s) => s.cart.couponError);
  const { lastOrder, status: orderStatus } = useAppSelector((s) => s.orders);

  const [step, setStep] = useState(0); // 0: Bag, 1: Delivery, 2: Payment, 3: Confirmation
  const [couponInput, setCouponInput] = useState('');
  const [deliveryData, setDeliveryData] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' | 'upi' | 'cod'
  const [upiId, setUpiId] = useState('');
  const [cardLast4, setCardLast4] = useState('4242');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(deliverySchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '',
    },
  });

  const handleDeliverySubmit = (data) => {
    setDeliveryData(data);
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlaceOrder = async () => {
    if (paymentMethod === 'upi' && !upiId.includes('@')) {
      dispatch(showToast({ message: 'Please enter a valid UPI ID (e.g. name@okaxis)', type: 'info' }));
      return;
    }

    await dispatch(
      placeOrder({
        items,
        summary,
        delivery: deliveryData,
        paymentMethod,
        cardLast4: paymentMethod === 'card' ? cardLast4 : null,
      })
    );
    dispatch(clearCart());
    dispatch(removeExchangeFromCart());
    setStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (items.length === 0 && step < 3) {
    return (
      <section className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-6 py-24 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-paleGray bg-white text-muted">
          <ShoppingBag className="h-6 w-6 stroke-[1.5]" />
        </div>
        <h1 className="mt-6 font-serif text-4xl text-charcoal">Your shopping bag is empty</h1>
        <p className="mt-3 text-sm text-muted">
          Discover our curated flagship smartphones and precision-crafted accessories.
        </p>
        <Link to="/shop" className="btn-pill mt-8">
          Explore Smartphones <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      {/* Step Indicator */}
      <div className="mb-10 border-b border-paleGray pb-8">
        <p className="label-micro">NOVAIRE Concierge Checkout</p>
        <h1 className="mt-2 font-serif text-4xl text-charcoal sm:text-5xl">
          {step === 0 && 'Shopping Bag'}
          {step === 1 && 'Delivery Details'}
          {step === 2 && 'Payment Method'}
          {step === 3 && 'Order Confirmed'}
        </h1>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {STEPS.map((label, idx) => (
            <div key={label} className="flex items-center gap-3">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium ${
                  idx < step
                    ? 'bg-sage text-charcoal'
                    : idx === step
                    ? 'bg-charcoal text-ivory'
                    : 'border border-paleGray bg-white text-muted'
                }`}
              >
                {idx < step ? <Check className="h-3.5 w-3.5" /> : idx + 1}
              </span>
              <span
                className={`text-xs uppercase tracking-[0.14em] ${
                  idx === step ? 'font-semibold text-charcoal' : 'text-muted'
                }`}
              >
                {label}
              </span>
              {idx < STEPS.length - 1 && <span className="h-px w-6 bg-paleGray" />}
            </div>
          ))}
        </div>
      </div>

      {/* Step 3: Confirmation */}
      {step === 3 && lastOrder ? (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-2xl rounded-[24px] border border-paleGray bg-white p-8 text-center shadow-editorial sm:p-12"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-charcoal text-ivory"
          >
            <Check className="h-9 w-9" />
          </motion.div>

          <p className="label-micro mt-6">Order Number: {lastOrder.orderNumber}</p>
          <h2 className="mt-2 font-serif text-4xl text-charcoal">
            Thank you, <span className="italic">{lastOrder.delivery?.fullName}.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Your order is confirmed and assigned to our white-glove courier. Dispatch details have
            been sent to <strong className="text-charcoal">{lastOrder.delivery?.email}</strong>.
          </p>

          <div className="mt-8 rounded-2xl border border-paleGray bg-ivory p-5 text-left text-xs">
            <div className="flex justify-between py-1">
              <span className="text-muted">Total Paid</span>
              <span className="font-semibold text-charcoal">
                {formatINR(lastOrder.summary.total)}
              </span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-muted">Payment Mode</span>
              <span className="uppercase text-charcoal">{lastOrder.paymentMethod}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-muted">Destination</span>
              <span className="text-charcoal">
                {lastOrder.delivery?.city}, {lastOrder.delivery?.pincode}
              </span>
            </div>
          </div>

          <Link to="/shop" className="btn-pill mt-8">
            Continue Exploring <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Main Step Content */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div
                  key="step-bag"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  className="space-y-4"
                >
                  {items.map((item) => (
                    <div
                      key={item.key}
                      className="flex flex-col gap-4 rounded-[20px] border border-paleGray bg-white p-5 sm:flex-row sm:items-center"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-24 w-24 shrink-0 rounded-2xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="label-micro text-[10px]">{item.brand}</p>
                        <Link
                          to={item.type === 'phone' ? `/phone/${item.slug}` : '/accessories'}
                          className="font-serif text-xl text-charcoal hover:underline"
                        >
                          {item.name}
                        </Link>
                        {(item.color || item.storage) && (
                          <p className="mt-1 text-xs text-muted">
                            {[item.color, item.storage].filter(Boolean).join(' · ')}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-6 sm:justify-end">
                        <div className="flex items-center gap-2 rounded-full border border-paleGray px-3 py-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              dispatch(updateQuantity({ key: item.key, quantity: item.quantity - 1 }))
                            }
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              dispatch(updateQuantity({ key: item.key, quantity: item.quantity + 1 }))
                            }
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <p className="min-w-[90px] text-right text-sm font-semibold text-charcoal">
                          {formatINR(item.price * item.quantity)}
                        </p>

                        <button
                          type="button"
                          onClick={() => dispatch(removeFromCart(item.key))}
                          aria-label={`Remove ${item.name}`}
                          className="text-muted hover:text-charcoal"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {step === 1 && (
                <motion.form
                  key="step-delivery"
                  id="delivery-form"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  onSubmit={handleSubmit(handleDeliverySubmit)}
                  className="rounded-[24px] border border-paleGray bg-white p-6 sm:p-8"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="label-micro block">Full Name</label>
                      <input
                        {...register('fullName')}
                        placeholder="Aarav Mehta"
                        className="mt-2 w-full rounded-xl border border-paleGray bg-ivory/60 px-4 py-3 text-sm focus:border-charcoal focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="label-micro block">Email</label>
                      <input
                        {...register('email')}
                        placeholder="aarav@domain.in"
                        className="mt-2 w-full rounded-xl border border-paleGray bg-ivory/60 px-4 py-3 text-sm focus:border-charcoal focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="label-micro block">Mobile Number</label>
                      <input
                        {...register('phone')}
                        placeholder="9876543210"
                        maxLength={10}
                        className="mt-2 w-full rounded-xl border border-paleGray bg-ivory/60 px-4 py-3 text-sm focus:border-charcoal focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label className="label-micro block">Street Address</label>
                      <input
                        {...register('address')}
                        placeholder="Apartment, Building, Street"
                        className="mt-2 w-full rounded-xl border border-paleGray bg-ivory/60 px-4 py-3 text-sm focus:border-charcoal focus:outline-none"
                      />
                      {errors.address && (
                        <p className="mt-1 text-xs text-red-600">{errors.address.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="label-micro block">City</label>
                      <input
                        {...register('city')}
                        className="mt-2 w-full rounded-xl border border-paleGray bg-ivory/60 px-4 py-3 text-sm focus:border-charcoal focus:outline-none"
                      />
                      {errors.city && (
                        <p className="mt-1 text-xs text-red-600">{errors.city.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="label-micro block">State</label>
                      <input
                        {...register('state')}
                        className="mt-2 w-full rounded-xl border border-paleGray bg-ivory/60 px-4 py-3 text-sm focus:border-charcoal focus:outline-none"
                      />
                      {errors.state && (
                        <p className="mt-1 text-xs text-red-600">{errors.state.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="label-micro block">Pincode</label>
                      <input
                        {...register('pincode')}
                        placeholder="400001"
                        maxLength={6}
                        className="mt-2 w-full rounded-xl border border-paleGray bg-ivory/60 px-4 py-3 text-sm focus:border-charcoal focus:outline-none"
                      />
                      {errors.pincode && (
                        <p className="mt-1 text-xs text-red-600">{errors.pincode.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-8 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(0)}
                      className="inline-flex items-center gap-2 text-xs font-medium text-muted hover:text-charcoal"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" /> Back to Bag
                    </button>
                    <button type="submit" className="btn-pill">
                      Continue to Payment <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.form>
              )}

              {step === 2 && (
                <motion.div
                  key="step-payment"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  className="rounded-[24px] border border-paleGray bg-white p-6 sm:p-8"
                >
                  <p className="label-micro mb-4">Select Payment Mode (Simulated)</p>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {[
                      { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
                      { id: 'upi', label: 'UPI Instant', icon: Smartphone },
                      { id: 'cod', label: 'Concierge COD', icon: Truck },
                    ].map((mode) => {
                      const Icon = mode.icon;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setPaymentMethod(mode.id)}
                          className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
                            paymentMethod === mode.id
                              ? 'border-charcoal bg-charcoal text-ivory'
                              : 'border-paleGray bg-ivory/50 text-charcoal hover:border-charcoal/40'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                          <span className="text-xs font-medium">{mode.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label className="label-micro block">Card Number</label>
                        <input
                          type="text"
                          defaultValue="4532 •••• •••• 4242"
                          onChange={(e) => setCardLast4(e.target.value.slice(-4) || '4242')}
                          className="mt-2 w-full rounded-xl border border-paleGray bg-ivory/60 px-4 py-3 text-sm"
                        />
                      </div>
                      <div>
                        <label className="label-micro block">Expiry</label>
                        <input
                          type="text"
                          defaultValue="09/29"
                          className="mt-2 w-full rounded-xl border border-paleGray bg-ivory/60 px-4 py-3 text-sm"
                        />
                      </div>
                      <div>
                        <label className="label-micro block">CVV</label>
                        <input
                          type="password"
                          defaultValue="884"
                          maxLength={4}
                          className="mt-2 w-full rounded-xl border border-paleGray bg-ivory/60 px-4 py-3 text-sm"
                        />
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'upi' && (
                    <div className="mt-6">
                      <label className="label-micro block">UPI ID</label>
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@okaxis"
                        className="mt-2 w-full rounded-xl border border-paleGray bg-ivory/60 px-4 py-3 text-sm"
                      />
                    </div>
                  )}

                  {paymentMethod === 'cod' && (
                    <p className="mt-6 rounded-2xl bg-ivory p-4 text-xs text-muted">
                      Pay via UPI or Card at your doorstep after inspecting the sealed manufacturer
                      box with our NOVAIRE courier.
                    </p>
                  )}

                  <div className="mt-8 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-2 text-xs font-medium text-muted hover:text-charcoal"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" /> Edit Delivery
                    </button>
                    <button
                      type="button"
                      disabled={orderStatus === 'loading'}
                      onClick={handlePlaceOrder}
                      className="btn-pill"
                    >
                      {orderStatus === 'loading'
                        ? 'Confirming...'
                        : `Complete Order — ${formatINR(summary.total)}`}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Summary Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-[24px] border border-paleGray bg-white p-6 shadow-editorial">
              <p className="label-micro">Order Summary</p>

              {/* Coupon Box */}
              {step === 0 && (
                <div className="mt-4 border-b border-paleGray pb-5">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Privilege code (e.g. NOVAIRE10)"
                      className="w-full rounded-full border border-paleGray bg-ivory/60 px-4 py-2 text-xs focus:border-charcoal focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => dispatch(applyCoupon(couponInput))}
                      className="rounded-full bg-charcoal px-4 py-2 text-[11px] uppercase tracking-[0.12em] text-ivory"
                    >
                      Apply
                    </button>
                  </div>
                  {couponError && <p className="mt-2 text-xs text-red-600">{couponError}</p>}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {COUPONS.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => {
                          setCouponInput(c.code);
                          dispatch(applyCoupon(c.code));
                        }}
                        className="inline-flex items-center gap-1 rounded-full border border-paleGray px-2.5 py-1 text-[10px] text-muted hover:border-charcoal hover:text-charcoal"
                      >
                        <Tag className="h-2.5 w-2.5" /> {c.code}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between text-muted">
                  <span>Subtotal</span>
                  <span>{formatINR(summary.subtotal)}</span>
                </div>

                {summary.couponDiscount > 0 && (
                  <div className="flex items-center justify-between text-emerald-700">
                    <span>
                      Code ({summary.couponCode}){' '}
                      <button
                        type="button"
                        onClick={() => dispatch(removeCoupon())}
                        className="ml-1 text-[10px] underline"
                      >
                        Remove
                      </button>
                    </span>
                    <span>− {formatINR(summary.couponDiscount)}</span>
                  </div>
                )}

                {summary.exchangeCredit > 0 && (
                  <div className="flex items-center justify-between text-emerald-700">
                    <span>
                      Exchange Credit{' '}
                      <button
                        type="button"
                        onClick={() => dispatch(removeExchangeFromCart())}
                        className="ml-1 text-[10px] underline"
                      >
                        Remove
                      </button>
                    </span>
                    <span>− {formatINR(summary.exchangeCredit)}</span>
                  </div>
                )}

                <div className="flex justify-between text-muted">
                  <span>Insured Concierge Shipping</span>
                  <span>Complimentary</span>
                </div>

                <div className="flex justify-between border-t border-paleGray pt-4 text-base font-semibold text-charcoal">
                  <span>Total</span>
                  <span>{formatINR(summary.total)}</span>
                </div>
              </div>

              {step === 0 && (
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="btn-pill mt-6 w-full"
                >
                  Proceed to Delivery <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
