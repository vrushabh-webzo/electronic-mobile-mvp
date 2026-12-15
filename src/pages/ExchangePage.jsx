import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { applyExchangeToCart, setExchangeQuote } from '@/features/exchange/exchangeSlice';
import { showToast } from '@/features/ui/uiSlice';
import { EXCHANGE_CATALOG } from '@/data/offers';
import { formatINR } from '@/utils/formatters';
import CountUp from '@/components/animation/CountUp';

export default function ExchangePage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const savedExchange = useAppSelector((s) => s.exchange);

  const [step, setStep] = useState(0);
  const [brand, setBrand] = useState(savedExchange.brand || '');
  const [model, setModel] = useState(savedExchange.model || '');
  const [storage, setStorage] = useState(savedExchange.storage || '');
  const [condition, setCondition] = useState(savedExchange.condition);

  const brands = Object.keys(EXCHANGE_CATALOG);
  const models = brand ? EXCHANGE_CATALOG[brand] || [] : [];
  const selectedModelObj = models.find((m) => m.model === model);

  const valuation = useMemo(() => {
    if (!selectedModelObj) return { finalValue: 0, deductions: [] };

    const base = selectedModelObj.baseValue;
    const storageBonus =
      storage === '1TB' ? 7000 : storage === '512GB' ? 4000 : storage === '256GB' ? 1500 : 0;

    const deductions = [];
    let totalDeduct = 0;

    if (condition.screen === 'minor') {
      const d = Math.round(base * 0.12);
      totalDeduct += d;
      deductions.push({ label: 'Minor screen micro-scratches', amount: d });
    } else if (condition.screen === 'cracked') {
      const d = Math.round(base * 0.38);
      totalDeduct += d;
      deductions.push({ label: 'Display glass crack / burn-in', amount: d });
    }

    if (condition.body === 'worn') {
      const d = Math.round(base * 0.1);
      totalDeduct += d;
      deductions.push({ label: 'Frame dents or noticeable wear', amount: d });
    }

    if (condition.battery === 'below85') {
      const d = Math.round(base * 0.08);
      totalDeduct += d;
      deductions.push({ label: 'Battery health below 85%', amount: d });
    }

    if (!condition.functional) {
      const d = Math.round(base * 0.25);
      totalDeduct += d;
      deductions.push({ label: 'Sensor / FaceID / port issue', amount: d });
    }

    const finalValue = Math.max(2500, base + storageBonus - totalDeduct);
    return { base: base + storageBonus, finalValue, deductions };
  }, [selectedModelObj, storage, condition]);

  const handleComputeQuote = () => {
    dispatch(
      setExchangeQuote({
        brand,
        model,
        storage,
        condition,
        estimatedValue: valuation.finalValue,
        deductions: valuation.deductions,
      })
    );
    setStep(4);
  };

  const handleApplyToCart = () => {
    dispatch(applyExchangeToCart());
    dispatch(
      showToast(`Exchange credit of ${formatINR(valuation.finalValue)} applied to your bag`)
    );
    navigate('/shop');
  };

  return (
    <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 lg:py-16">
      <div className="border-b border-paleGray pb-8 text-center">
        <p className="label-micro">Trade-In Atelier</p>
        <h1 className="mt-2 font-serif text-4xl text-charcoal sm:text-5xl">
          Exchange <span className="italic">Calculator</span>
        </h1>
        <p className="mt-3 text-sm text-muted">
          Receive an instant, transparent valuation for your current smartphone.
        </p>

        {/* Progress Pills */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {['Brand', 'Model', 'Storage', 'Condition', 'Valuation'].map((label, idx) => (
            <span
              key={label}
              className={`rounded-full px-3.5 py-1 text-[10px] uppercase tracking-[0.15em] ${
                idx === step
                  ? 'bg-charcoal text-ivory'
                  : idx < step
                  ? 'bg-sage/40 text-charcoal'
                  : 'border border-paleGray bg-white text-muted'
              }`}
            >
              {idx + 1}. {label}
            </span>
          ))}
        </div>
      </div>

      <motion.div
        key={step}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mt-10 rounded-[24px] border border-paleGray bg-white p-6 shadow-editorial sm:p-10"
      >
        {step === 0 && (
          <div>
            <p className="label-micro mb-4">Step 1 — Select Current Brand</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {brands.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => {
                    setBrand(b);
                    setModel('');
                    setStorage('');
                    setStep(1);
                  }}
                  className={`rounded-2xl border p-5 text-left font-serif text-2xl transition ${
                    brand === b
                      ? 'border-charcoal bg-charcoal text-ivory'
                      : 'border-paleGray bg-ivory/40 text-charcoal hover:border-charcoal'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <p className="label-micro mb-4">Step 2 — Select {brand} Model</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {models.map((m) => (
                <button
                  key={m.model}
                  type="button"
                  onClick={() => {
                    setModel(m.model);
                    setStorage('');
                    setStep(2);
                  }}
                  className="flex items-center justify-between rounded-2xl border border-paleGray bg-ivory/40 p-4 text-left transition hover:border-charcoal"
                >
                  <span className="font-serif text-lg text-charcoal">{m.model}</span>
                  <span className="text-xs text-muted">Up to {formatINR(m.baseValue)}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setStep(0)}
              className="mt-6 inline-flex items-center gap-1.5 text-xs text-muted hover:text-charcoal"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Change Brand
            </button>
          </div>
        )}

        {step === 2 && selectedModelObj && (
          <div>
            <p className="label-micro mb-4">Step 3 — Select Storage Capacity</p>
            <div className="flex flex-wrap gap-3">
              {selectedModelObj.storages.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setStorage(s);
                    setStep(3);
                  }}
                  className="rounded-full border border-paleGray bg-ivory/40 px-6 py-3 text-sm font-medium text-charcoal transition hover:border-charcoal hover:bg-charcoal hover:text-ivory"
                >
                  {s}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="mt-6 inline-flex items-center gap-1.5 text-xs text-muted hover:text-charcoal"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Change Model
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <p className="label-micro">Step 4 — Device Condition Assessment</p>

            <div>
              <p className="mb-2 text-sm font-medium text-charcoal">Display &amp; Glass</p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {[
                  { id: 'flawless', label: 'Flawless (No marks)' },
                  { id: 'minor', label: 'Minor micro-scratches' },
                  { id: 'cracked', label: 'Cracked / Dead pixels' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCondition({ ...condition, screen: opt.id })}
                    className={`rounded-xl border p-3 text-xs font-medium transition ${
                      condition.screen === opt.id
                        ? 'border-charcoal bg-charcoal text-ivory'
                        : 'border-paleGray bg-ivory/40 text-charcoal'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-sm font-medium text-charcoal">Chassis &amp; Frame</p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {[
                  { id: 'flawless', label: 'Pristine / Minimal wear' },
                  { id: 'worn', label: 'Visible dents or deep scuffs' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCondition({ ...condition, body: opt.id })}
                    className={`rounded-xl border p-3 text-xs font-medium transition ${
                      condition.body === opt.id
                        ? 'border-charcoal bg-charcoal text-ivory'
                        : 'border-paleGray bg-ivory/40 text-charcoal'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-sm font-medium text-charcoal">Battery Health</p>
                <div className="flex gap-2">
                  {[
                    { id: '85+', label: '85% & Above' },
                    { id: 'below85', label: 'Below 85%' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setCondition({ ...condition, battery: opt.id })}
                      className={`flex-1 rounded-xl border p-3 text-xs font-medium ${
                        condition.battery === opt.id
                          ? 'border-charcoal bg-charcoal text-ivory'
                          : 'border-paleGray bg-ivory/40 text-charcoal'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-sm font-medium text-charcoal">
                  Biometrics, Cameras &amp; Ports
                </p>
                <div className="flex gap-2">
                  {[
                    { val: true, label: 'All Working' },
                    { val: false, label: 'Has Issues' },
                  ].map((opt) => (
                    <button
                      key={String(opt.val)}
                      type="button"
                      onClick={() => setCondition({ ...condition, functional: opt.val })}
                      className={`flex-1 rounded-xl border p-3 text-xs font-medium ${
                        condition.functional === opt.val
                          ? 'border-charcoal bg-charcoal text-ivory'
                          : 'border-paleGray bg-ivory/40 text-charcoal'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-charcoal"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back
              </button>
              <button type="button" onClick={handleComputeQuote} className="btn-pill">
                Reveal Valuation <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="text-center">
            <p className="label-micro">
              Estimated Trade-In Credit • {brand} {model} ({storage})
            </p>
            <div className="mt-4 font-serif text-5xl text-charcoal sm:text-6xl">
              <CountUp value={valuation.finalValue} formatter={(v) => formatINR(Math.round(v))} />
            </div>

            <div className="mx-auto mt-8 max-w-md rounded-2xl border border-paleGray bg-ivory p-5 text-left text-xs">
              <div className="flex justify-between py-1.5 font-medium text-charcoal">
                <span>Base Device Valuation</span>
                <span>{formatINR(valuation.base)}</span>
              </div>
              {valuation.deductions.length === 0 ? (
                <p className="py-1.5 text-emerald-700">
                  ✓ Pristine condition — zero deductions applied.
                </p>
              ) : (
                valuation.deductions.map((d) => (
                  <div key={d.label} className="flex justify-between py-1.5 text-muted">
                    <span>{d.label}</span>
                    <span>− {formatINR(d.amount)}</span>
                  </div>
                ))
              )}
              <div className="mt-2 flex justify-between border-t border-paleGray pt-2 font-semibold text-charcoal">
                <span>Final Instant Credit</span>
                <span>{formatINR(valuation.finalValue)}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <button type="button" onClick={handleApplyToCart} className="btn-pill">
                <Check className="h-4 w-4" /> Apply Credit to Bag
              </button>
              <button type="button" onClick={() => setStep(0)} className="btn-pill-outline">
                Evaluate Another Device
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
