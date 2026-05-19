/* Premium "insurance carrier" badge grid. We don't ship 3rd-party logos
   (trademarks), so each carrier is rendered as a typographic brand badge
   that reads cleanly in a row and feels like a real logo wall. */

interface Carrier {
  name: string;
  /** Short label shown — usually the brand name as it appears in the wordmark */
  label: string;
  /** Visual style hint */
  style: "blue" | "red" | "navy" | "green" | "yellow" | "purple" | "gold" | "ink";
  /** Optional small subhead/suffix below the wordmark */
  sub?: string;
  /** Optional small mark/glyph before the wordmark */
  mark?: string;
}

const CARRIERS: Carrier[] = [
  { name: "AAA", label: "AAA", style: "red", mark: "◯" },
  { name: "AIG", label: "AIG", style: "navy" },
  { name: "Allied", label: "Allied", sub: "Insurance", style: "blue" },
  { name: "Allstate", label: "Allstate", style: "blue", mark: "✦" },
  { name: "Farmers", label: "FARMERS", sub: "INSURANCE", style: "red" },
  { name: "GEICO", label: "GEICO", style: "navy" },
  { name: "Liberty Mutual", label: "Liberty Mutual", sub: "INSURANCE", style: "ink" },
  { name: "Mercury", label: "MERCURY", sub: "INSURANCE GROUP", style: "red" },
  { name: "MetLife", label: "MetLife", style: "blue" },
  { name: "Nationwide", label: "Nationwide", style: "blue", mark: "✦" },
  { name: "State Farm", label: "State Farm", style: "red", mark: "●" },
  { name: "Travelers", label: "TRAVELERS", style: "ink", mark: "☂" },
];

const STYLE_MAP: Record<Carrier["style"], { wordmark: string; mark: string; sub: string }> = {
  blue: { wordmark: "text-[#1d4ed8]", mark: "text-[#1d4ed8]", sub: "text-[#1d4ed8]/70" },
  red: { wordmark: "text-[#b91c1c]", mark: "text-[#b91c1c]", sub: "text-[#b91c1c]/70" },
  navy: { wordmark: "text-[#0b1f4d]", mark: "text-[#0b1f4d]", sub: "text-[#0b1f4d]/70" },
  green: { wordmark: "text-[#15803d]", mark: "text-[#15803d]", sub: "text-[#15803d]/70" },
  yellow: { wordmark: "text-[#a16207]", mark: "text-[#a16207]", sub: "text-[#a16207]/70" },
  purple: { wordmark: "text-[#6b21a8]", mark: "text-[#6b21a8]", sub: "text-[#6b21a8]/70" },
  gold: { wordmark: "text-[#a16207]", mark: "text-[#a16207]", sub: "text-[#a16207]/70" },
  ink: { wordmark: "text-ink", mark: "text-emergency", sub: "text-ink/60" },
};

export function CarrierGrid() {
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-3 gap-0 overflow-hidden rounded-lg border border-ink/10 bg-white shadow-sm sm:grid-cols-4 md:grid-cols-6">
      {CARRIERS.map((c) => {
        const palette = STYLE_MAP[c.style];
        return (
          <div
            key={c.name}
            className="group relative grid aspect-[5/3] place-items-center border-r border-b border-ink/5 px-4 transition-all duration-500 last:border-r-0 odd:bg-white even:bg-white hover:bg-warm/40"
            title={`${c.name} — claims handled directly`}
          >
            <div className="flex flex-col items-center text-center transition-transform duration-500 group-hover:-translate-y-0.5">
              <div className={`flex items-center gap-1.5 leading-none ${palette.wordmark}`}>
                {c.mark ? (
                  <span className={`text-base ${palette.mark}`}>{c.mark}</span>
                ) : null}
                <span
                  className={`whitespace-nowrap text-base font-bold tracking-tight md:text-lg ${
                    c.label === c.label.toUpperCase() ? "tracking-[0.06em]" : ""
                  }`}
                  style={
                    c.name === "State Farm" || c.name === "Allstate" || c.name === "MetLife"
                      ? { fontStyle: "italic" }
                      : undefined
                  }
                >
                  {c.label}
                </span>
              </div>
              {c.sub ? (
                <span
                  className={`mt-1 text-[8px] font-bold tracking-[0.2em] md:text-[9px] ${palette.sub}`}
                >
                  {c.sub}
                </span>
              ) : null}
            </div>
            {/* Hover underline accent */}
            <div className="pointer-events-none absolute inset-x-6 bottom-2 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
          </div>
        );
      })}
    </div>
  );
}
