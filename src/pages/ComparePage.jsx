import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Plus, Search, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { selectAllPhones } from '@/features/products/productsSlice';
import {
  addToCompare,
  removeFromCompare,
  selectCompareIds,
} from '@/features/compare/compareSlice';
import { formatINR } from '@/utils/formatters';

function parseNum(str) {
  const m = String(str || '').match(/[\d.]+/);
  return m ? Number(m[0]) : 0;
}

export default function ComparePage() {
  const dispatch = useAppDispatch();
  const allPhones = useAppSelector(selectAllPhones);
  const compareIds = useAppSelector(selectCompareIds);

  const [pickerOpen, setPickerOpen] = useState(false);
  const [search, setSearch] = useState('');

  const comparedPhones = compareIds
    .map((id) => allPhones.find((p) => p.id === id))
    .filter(Boolean);

  const minPrice = comparedPhones.length
    ? Math.min(...comparedPhones.map((p) => p.price))
    : null;
  const maxRating = comparedPhones.length
    ? Math.max(...comparedPhones.map((p) => p.rating))
    : null;
  const maxBattery = comparedPhones.length
    ? Math.max(...comparedPhones.map((p) => parseNum(p.specs.battery)))
    : null;
  const minWeight = comparedPhones.length
    ? Math.min(...comparedPhones.map((p) => parseNum(p.specs.weight)))
    : null;

  const availablePhones = allPhones.filter(
    (p) =>
      !compareIds.includes(p.id) &&
      `${p.brand} ${p.name}`.toLowerCase().includes(search.toLowerCase())
  );

  const SPEC_ROWS = [
    {
      label: 'Price',
      render: (p) => formatINR(p.price),
      isBest: (p) => comparedPhones.length > 1 && p.price === minPrice,
    },
    {
      label: 'Rating',
      render: (p) => `${p.rating} / 5 (${p.reviewCount})`,
      isBest: (p) => comparedPhones.length > 1 && p.rating === maxRating,
    },
    { label: 'Display', render: (p) => p.specs.display },
    { label: 'Processor', render: (p) => p.specs.processor },
    { label: 'Memory (RAM)', render: (p) => p.specs.ram },
    { label: 'Camera System', render: (p) => p.specs.camera },
    {
      label: 'Battery',
      render: (p) => p.specs.battery,
      isBest: (p) => comparedPhones.length > 1 && parseNum(p.specs.battery) === maxBattery,
    },
    { label: 'Charging', render: (p) => p.specs.charging },
    { label: 'OS', render: (p) => p.specs.os },
    {
      label: 'Weight',
      render: (p) => p.specs.weight,
      isBest: (p) => comparedPhones.length > 1 && parseNum(p.specs.weight) === minWeight,
    },
  ];

  return (
    <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="flex flex-col justify-between gap-4 border-b border-paleGray pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="label-micro">Side-By-Side Atelier</p>
          <h1 className="mt-2 font-serif text-4xl text-charcoal sm:text-5xl">
            Compare <span className="italic">Flagships</span>
          </h1>
        </div>
        {compareIds.length < 3 && (
          <button
            type="button"
            onClick={() => setPickerOpen(true)}
            className="btn-pill"
          >
            <Plus className="h-4 w-4" /> Add Device ({compareIds.length}/3)
          </button>
        )}
      </div>

      {comparedPhones.length === 0 ? (
        <div className="mt-12 rounded-[24px] border border-paleGray bg-white py-20 text-center">
          <p className="font-serif text-2xl text-charcoal">No devices selected for comparison</p>
          <button
            type="button"
            onClick={() => setPickerOpen(true)}
            className="btn-pill mt-6"
          >
            <Plus className="h-4 w-4" /> Select Up to 3 Phones
          </button>
        </div>
      ) : (
        <div className="mt-10 overflow-x-auto rounded-[24px] border border-paleGray bg-white shadow-editorial">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead className="sticky top-0 z-10 border-b border-paleGray bg-white/95 backdrop-blur-sm">
              <tr>
                <th className="w-48 p-6 align-bottom">
                  <span className="label-micro">Specification</span>
                </th>
                {comparedPhones.map((phone) => (
                  <th key={phone.id} className="p-6 align-top">
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => dispatch(removeFromCompare(phone.id))}
                        aria-label={`Remove ${phone.name}`}
                        className="absolute right-0 top-0 rounded-full border border-paleGray p-1.5 text-muted hover:border-charcoal hover:text-charcoal"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                      <Link to={`/phone/${phone.slug}`} className="block">
                        <img
                          src={phone.images[0]}
                          alt={phone.name}
                          className="h-28 w-28 rounded-2xl object-cover"
                        />
                        <p className="label-micro mt-3 text-[10px]">{phone.brand}</p>
                        <p className="mt-0.5 font-serif text-xl text-charcoal">{phone.name}</p>
                      </Link>
                    </div>
                  </th>
                ))}
                {comparedPhones.length < 3 && (
                  <th className="p-6 align-middle">
                    <button
                      type="button"
                      onClick={() => setPickerOpen(true)}
                      className="flex h-36 w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-charcoal/25 text-xs text-muted transition hover:border-charcoal hover:text-charcoal"
                    >
                      <Plus className="h-5 w-5" />
                      <span>Add Flagship</span>
                    </button>
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-paleGray text-sm">
              {SPEC_ROWS.map((row) => (
                <tr key={row.label} className="hover:bg-ivory/40">
                  <td className="p-5 font-medium text-muted">{row.label}</td>
                  {comparedPhones.map((phone) => {
                    const best = row.isBest?.(phone);
                    return (
                      <td
                        key={`${phone.id}-${row.label}`}
                        className={`p-5 ${best ? 'bg-sage/15 font-semibold text-charcoal' : 'text-charcoal'}`}
                      >
                        <div className="flex items-center gap-2">
                          <span>{row.render(phone)}</span>
                          {best && (
                            <span
                              title="Best in comparison"
                              className="inline-flex items-center gap-1 rounded-full bg-sage/40 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-charcoal"
                            >
                              <Award className="h-3 w-3" /> Best
                            </span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                  {comparedPhones.length < 3 && <td className="p-5" />}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Searchable Picker Modal */}
      <AnimatePresence>
        {pickerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPickerOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/45 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Select smartphone to compare"
              className="w-full max-w-lg rounded-[24px] border border-paleGray bg-ivory p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl text-charcoal">Select a Flagship</h2>
                <button
                  type="button"
                  onClick={() => setPickerOpen(false)}
                  className="rounded-full p-2 hover:bg-paleGray"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative mt-4">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by brand or model..."
                  className="w-full rounded-full border border-paleGray bg-white py-2.5 pl-10 pr-4 text-sm focus:border-charcoal focus:outline-none"
                />
              </div>

              <div className="mt-4 max-h-80 space-y-2 overflow-y-auto pr-1">
                {availablePhones.map((phone) => (
                  <button
                    key={phone.id}
                    type="button"
                    onClick={() => {
                      dispatch(addToCompare(phone.id));
                      setPickerOpen(false);
                      setSearch('');
                    }}
                    className="flex w-full items-center gap-3 rounded-2xl border border-paleGray bg-white p-3 text-left transition hover:border-charcoal"
                  >
                    <img
                      src={phone.images[0]}
                      alt={phone.name}
                      className="h-12 w-12 rounded-xl object-cover"
                    />
                    <div className="flex-1">
                      <p className="label-micro text-[10px]">{phone.brand}</p>
                      <p className="font-serif text-base text-charcoal">{phone.name}</p>
                    </div>
                    <span className="text-xs font-medium text-charcoal">
                      {formatINR(phone.price)}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
