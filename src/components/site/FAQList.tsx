import { useState } from "react";

export interface FAQItem {
  q: string;
  a: string;
}

export function FAQList({
  items,
  initialOpen = 0,
}: {
  items: FAQItem[];
  initialOpen?: number | null;
}) {
  const [open, setOpen] = useState<number | null>(initialOpen);
  return (
    <div className="divide-y divide-ink/10 border-y border-ink/10">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="group">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-ink"
            >
              <span className="flex items-center gap-5">
                <span className="font-mono text-xs font-bold text-gold transition-transform duration-300 group-hover:scale-110">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-serif text-lg text-ink transition-colors md:text-2xl">
                  {f.q}
                </span>
              </span>
              <span
                className={`grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                  isOpen
                    ? "rotate-45 border-ink bg-ink text-bone"
                    : "border-ink/15 text-ink group-hover:border-gold group-hover:text-gold"
                }`}
              >
                +
              </span>
            </button>
            <div
              className={`grid overflow-hidden transition-all duration-500 ${
                isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"
              }`}
            >
              <div className="min-h-0">
                <p className="max-w-prose pl-10 text-ink/60">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
