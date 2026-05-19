import { SITE } from "@/lib/site";

export function EmergencyBar() {
  return (
    <div className="hidden bg-ink text-bone/80 lg:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-2 text-[11px] font-medium tracking-wide">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2">
            <span className="size-1.5 animate-dot rounded-full bg-emergency" />
            <span className="font-semibold uppercase tracking-[0.18em] text-bone">
              Live Dispatch — Open Now
            </span>
          </span>
          <span className="opacity-60">Avg. response 47 min · LA · SF Valley · Ventura County</span>
        </div>
        <a
          href={SITE.tel}
          className="flex items-center gap-2 text-bone hover:text-gold transition-colors"
        >
          <span className="uppercase tracking-[0.18em] opacity-70">Emergency</span>
          <span className="font-bold">{SITE.phone}</span>
        </a>
      </div>
    </div>
  );
}
