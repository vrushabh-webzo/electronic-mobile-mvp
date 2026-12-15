import { X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import {
  clearAllFilters,
  setPriceRange,
  setTag,
  toggleBrand,
  toggleFeature,
  toggleStorage,
} from '@/features/filters/filtersSlice';
import { BRANDS } from '@/data/brands';
import { formatINR } from '@/utils/formatters';

const FEATURES = ['5G', 'AMOLED', '120Hz', 'Wireless Charging'];
const STORAGES = ['64GB', '128GB', '256GB', '512GB', '1TB'];
const TAGS = [
  { id: 'all', label: 'All Curations' },
  { id: 'everyday', label: 'Everyday' },
  { id: 'pro', label: 'Pro Studio' },
  { id: 'camera', label: 'Optics' },
  { id: 'new', label: 'New Arrivals' },
];

export default function FilterSidebar({ onClose }) {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((s) => s.filters);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-paleGray pb-4">
        <p className="label-micro text-charcoal">Refine Collection</p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => dispatch(clearAllFilters())}
            className="text-xs text-muted underline underline-offset-4 hover:text-charcoal"
          >
            Clear all
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close filters"
              className="rounded-full p-1.5 hover:bg-paleGray lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Curation / Persona */}
      <div>
        <p className="label-micro mb-3">Curation</p>
        <div className="flex flex-wrap gap-2">
          {TAGS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => dispatch(setTag(t.id))}
              className={`rounded-full border px-3.5 py-1.5 text-xs transition ${
                filters.tag === t.id
                  ? 'border-charcoal bg-charcoal text-ivory'
                  : 'border-paleGray bg-white text-charcoal hover:border-charcoal/40'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Brands */}
      <div>
        <p className="label-micro mb-3">Brand</p>
        <div className="space-y-2.5">
          {BRANDS.map((brand) => {
            const checked = filters.brands.includes(brand.name);
            return (
              <label
                key={brand.id}
                className="flex cursor-pointer items-center justify-between text-sm text-charcoal"
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => dispatch(toggleBrand(brand.name))}
                    className="h-4 w-4 rounded border-paleGray accent-charcoal"
                  />
                  <span>{brand.name}</span>
                </span>
                <span className="text-[11px] text-muted">{brand.origin}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <p className="label-micro">Max Price</p>
          <span className="text-xs font-medium text-charcoal">
            {formatINR(filters.priceRange[1])}
          </span>
        </div>
        <input
          type="range"
          min={30000}
          max={200000}
          step={5000}
          value={filters.priceRange[1]}
          onChange={(e) => dispatch(setPriceRange([0, Number(e.target.value)]))}
          aria-label="Maximum price"
          className="w-full accent-charcoal"
        />
        <div className="mt-1 flex justify-between text-[10px] text-muted">
          <span>₹30,000</span>
          <span>₹2,00,000</span>
        </div>
      </div>

      {/* Storage */}
      <div>
        <p className="label-micro mb-3">Storage</p>
        <div className="flex flex-wrap gap-2">
          {STORAGES.map((size) => {
            const active = filters.storages.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() => dispatch(toggleStorage(size))}
                className={`rounded-full border px-3 py-1.5 text-xs transition ${
                  active
                    ? 'border-charcoal bg-charcoal text-ivory'
                    : 'border-paleGray bg-white text-charcoal hover:border-charcoal/40'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Features */}
      <div>
        <p className="label-micro mb-3">Features</p>
        <div className="space-y-2.5">
          {FEATURES.map((feat) => {
            const checked = filters.features.includes(feat);
            return (
              <label key={feat} className="flex cursor-pointer items-center gap-2.5 text-sm">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => dispatch(toggleFeature(feat))}
                  className="h-4 w-4 rounded border-paleGray accent-charcoal"
                />
                <span>{feat}</span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}
