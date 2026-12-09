const PHRASES = [
  "Prostor s dušom",
  "Zgrada TOZ-a, od 1937.",
  "Desk&Co",
  "Mirna strana poslovanja",
] as const;

function MarqueeRun({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <span aria-hidden={ariaHidden || undefined} className="flex shrink-0 items-center">
      {PHRASES.map((phrase) => (
        <span key={phrase} className="flex shrink-0 items-center">
          <span className="px-6">{phrase}</span>
          <span aria-hidden="true">•</span>
        </span>
      ))}
    </span>
  );
}

/**
 * Jedina ambijentalna animacija stranice: beskonačni CSS marquee između
 * hairline rubova. Sadržaj je dupliciran, a translateX(-50%) petlja besprijekorno;
 * uz prefers-reduced-motion traka stoji (statični tekst ostaje čitljiv).
 */
export default function K4Marquee() {
  return (
    <div className="overflow-hidden border-y border-[#E5E5E5] py-3">
      <style>{`
        @keyframes k4-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .k4-marquee-track { animation: k4-marquee 36s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .k4-marquee-track { animation: none; }
        }
      `}</style>
      <div className="k4-marquee-track flex w-max text-[13px] uppercase tracking-[0.12em] text-[#121212]/40">
        <MarqueeRun />
        <MarqueeRun ariaHidden />
      </div>
    </div>
  );
}
