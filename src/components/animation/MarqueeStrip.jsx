const ITEMS = [
  'CURATED TITANIUM FLAGSHIPS',
  'WHITE-GLOVE CONCIERGE DELIVERY',
  'INSTANT EXCHANGE ATELIER',
  '3D STUDIO INSPECTION',
  'OFFICIAL 1-YEAR WARRANTY',
  'PRIVATE BOUTIQUE DEMOS',
];

export default function MarqueeStrip() {
  return (
    <div className="overflow-hidden border-y border-paleGray bg-white/70 py-3.5">
      <div className="animate-marquee flex items-center gap-10">
        {[...ITEMS, ...ITEMS].map((text, idx) => (
          <span
            key={idx}
            className="flex shrink-0 items-center gap-10 font-sans text-[11px] uppercase tracking-[0.2em] text-charcoal/80"
          >
            <span>{text}</span>
            <span className="h-1 w-1 rounded-full bg-sage" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
