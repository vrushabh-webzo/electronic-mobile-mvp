import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Check, Clock, MapPin, Phone, Search } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { selectAllPhones } from '@/features/products/productsSlice';
import { bookDemo, resetBookingStatus } from '@/features/stores/storesSlice';
import { showToast } from '@/features/ui/uiSlice';

const bookingSchema = z.object({
  name: z.string().min(2, 'Enter your full name'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
  model: z.string().min(1, 'Select a smartphone model'),
  date: z.string().min(1, 'Select a preferred date'),
  timeSlot: z.string().min(1, 'Select a time slot'),
});

const TIME_SLOTS = ['11:30 AM', '1:30 PM', '3:30 PM', '5:30 PM', '7:00 PM'];

export default function StoresPage() {
  const dispatch = useAppDispatch();
  const stores = useAppSelector((s) => s.stores.list);
  const phones = useAppSelector(selectAllPhones);
  const bookingStatus = useAppSelector((s) => s.stores.bookingStatus);

  const [cityQuery, setCityQuery] = useState('');
  const [selectedStoreId, setSelectedStoreId] = useState(stores[0]?.id);

  const filteredStores = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    if (!q) return stores;
    return stores.filter((s) =>
      `${s.city} ${s.name} ${s.address}`.toLowerCase().includes(q)
    );
  }, [stores, cityQuery]);

  const activeStore =
    stores.find((s) => s.id === selectedStoreId) || filteredStores[0] || stores[0];

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: '',
      phone: '',
      model: phones[0]?.name || 'iPhone 17 Pro Max',
      date: '',
      timeSlot: TIME_SLOTS[0],
    },
  });

  const onSubmit = async (data) => {
    await dispatch(
      bookDemo({
        ...data,
        storeId: activeStore?.id,
        storeName: activeStore?.name,
        city: activeStore?.city,
      })
    );
    dispatch(showToast(`Private demo reserved at ${activeStore?.city}`));
    reset();
  };

  return (
    <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="border-b border-paleGray pb-8">
        <p className="label-micro">Boutique Salons</p>
        <h1 className="mt-2 font-serif text-4xl text-charcoal sm:text-5xl">
          Store Locator &amp; <span className="italic">Private Demo</span>
        </h1>
        <p className="mt-3 max-w-xl text-sm text-muted">
          Experience flagship finishes, test camera optics in calibrated lighting, and reserve a
          one-on-one session at any of our 8 Indian salons.
        </p>
      </div>

      {/* Map + Store List */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Store List */}
        <div className="lg:col-span-5">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={cityQuery}
              onChange={(e) => setCityQuery(e.target.value)}
              placeholder="Search city (Mumbai, Bengaluru, Delhi...)"
              aria-label="Search boutique city"
              className="w-full rounded-full border border-paleGray bg-white py-3 pl-11 pr-4 text-sm focus:border-charcoal focus:outline-none"
            />
          </div>

          <div className="mt-5 max-h-[460px] space-y-3 overflow-y-auto pr-1">
            {filteredStores.map((store) => {
              const isSelected = activeStore?.id === store.id;
              return (
                <button
                  key={store.id}
                  type="button"
                  onClick={() => setSelectedStoreId(store.id)}
                  className={`w-full rounded-[20px] border p-5 text-left transition ${
                    isSelected
                      ? 'border-charcoal bg-white shadow-editorial'
                      : 'border-paleGray bg-white/60 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="label-micro text-[10px]">{store.city}</span>
                    {isSelected && (
                      <span className="rounded-full bg-sage/40 px-2.5 py-0.5 text-[10px] font-medium text-charcoal">
                        Selected
                      </span>
                    )}
                  </div>
                  <h2 className="mt-1 font-serif text-xl text-charcoal">{store.name}</h2>
                  <p className="mt-1.5 flex items-start gap-1.5 text-xs text-muted">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {store.address}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-4 text-[11px] text-muted">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {store.hours}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="h-3 w-3" /> {store.phone}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Stylized Interactive SVG Map Panel */}
        <div className="lg:col-span-7">
          <div className="relative flex h-[520px] flex-col justify-between overflow-hidden rounded-[24px] border border-paleGray bg-[#EFECE6] p-6 shadow-editorial">
            <div className="z-10 flex items-center justify-between">
              <div>
                <p className="label-micro">India Atelier Network</p>
                <p className="font-serif text-2xl text-charcoal">{activeStore?.city}</p>
              </div>
              <span className="rounded-full border border-paleGray bg-white/90 px-3.5 py-1.5 text-[11px] font-medium text-charcoal">
                {stores.length} Salons Active
              </span>
            </div>

            {/* Stylized India Silhouette SVG with interactive city pins */}
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 h-full w-full opacity-90"
              aria-label="Interactive map of NOVAIRE boutiques in India"
            >
              <path
                d="M42,8 L52,12 L56,22 L68,32 L82,36 L78,48 L66,56 L58,72 L47,92 L37,78 L27,62 L18,46 L26,30 L34,18 Z"
                fill="#E5E2DA"
                stroke="#CFCBC0"
                strokeWidth="0.6"
              />
              {stores.map((store) => {
                const selected = store.id === activeStore?.id;
                return (
                  <g
                    key={store.id}
                    onClick={() => setSelectedStoreId(store.id)}
                    className="cursor-pointer"
                  >
                    {selected && (
                      <circle
                        cx={store.coordinates.x}
                        cy={store.coordinates.y}
                        r="4.2"
                        fill="#A8B3A0"
                        opacity="0.45"
                      />
                    )}
                    <circle
                      cx={store.coordinates.x}
                      cy={store.coordinates.y}
                      r={selected ? 2.1 : 1.4}
                      fill="#171717"
                    />
                    <text
                      x={store.coordinates.x + 2.8}
                      y={store.coordinates.y + 1}
                      fontSize="2.7"
                      fontFamily="Inter, sans-serif"
                      fontWeight={selected ? '600' : '400'}
                      fill="#171717"
                    >
                      {store.city}
                    </text>
                  </g>
                );
              })}
            </svg>

            {activeStore && (
              <div className="z-10 rounded-2xl border border-paleGray bg-white/95 p-4 backdrop-blur-sm">
                <p className="font-serif text-lg text-charcoal">{activeStore.name}</p>
                <p className="mt-1 text-xs text-muted">{activeStore.address}</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {activeStore.services.map((srv) => (
                    <span
                      key={srv}
                      className="rounded-full bg-ivory px-2.5 py-1 text-[10px] text-charcoal"
                    >
                      {srv}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Private Demo Booking Form */}
      <section className="mt-16 rounded-[24px] border border-paleGray bg-white p-6 shadow-editorial sm:p-10">
        <div className="mx-auto max-w-2xl">
          <p className="label-micro">Concierge Appointment</p>
          <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
            Book a Private Demo at{' '}
            <span className="italic">{activeStore?.city || 'our Salon'}</span>
          </h2>

          {bookingStatus === 'succeeded' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-8 rounded-2xl border border-sage bg-ivory p-8 text-center"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-charcoal text-ivory">
                <Check className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-serif text-2xl text-charcoal">Session Confirmed</h3>
              <p className="mt-2 text-xs text-muted">
                A NOVAIRE specialist at {activeStore?.name} will welcome you at your reserved slot.
              </p>
              <button
                type="button"
                onClick={() => dispatch(resetBookingStatus())}
                className="btn-pill-outline mt-6"
              >
                Book Another Session
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="label-micro block">Your Name</label>
                <input
                  {...register('name')}
                  placeholder="Diya Krishnan"
                  className="mt-2 w-full rounded-xl border border-paleGray bg-ivory/50 px-4 py-3 text-sm focus:border-charcoal focus:outline-none"
                />
                {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
              </div>

              <div>
                <label className="label-micro block">Mobile Number</label>
                <input
                  {...register('phone')}
                  placeholder="9876543210"
                  maxLength={10}
                  className="mt-2 w-full rounded-xl border border-paleGray bg-ivory/50 px-4 py-3 text-sm focus:border-charcoal focus:outline-none"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
                )}
              </div>

              <div>
                <label className="label-micro block">Flagship to Experience</label>
                <select
                  {...register('model')}
                  className="mt-2 w-full rounded-xl border border-paleGray bg-ivory/50 px-4 py-3 text-sm focus:border-charcoal focus:outline-none"
                >
                  {phones.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.brand} {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label-micro block">Preferred Date</label>
                <input
                  type="date"
                  {...register('date')}
                  className="mt-2 w-full rounded-xl border border-paleGray bg-ivory/50 px-4 py-3 text-sm focus:border-charcoal focus:outline-none"
                />
                {errors.date && <p className="mt-1 text-xs text-red-600">{errors.date.message}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="label-micro block">Time Slot</label>
                <select
                  {...register('timeSlot')}
                  className="mt-2 w-full rounded-xl border border-paleGray bg-ivory/50 px-4 py-3 text-sm focus:border-charcoal focus:outline-none"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={bookingStatus === 'loading'}
                  className="btn-pill w-full sm:w-auto"
                >
                  {bookingStatus === 'loading' ? 'Reserving...' : 'Confirm Private Demo'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
