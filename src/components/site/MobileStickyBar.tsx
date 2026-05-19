import { Link } from "@tanstack/react-router";
import { SITE } from "@/lib/site";

export function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-[60] grid grid-cols-2 border-t border-ink/20 bg-ink text-bone shadow-2xl lg:hidden">
      <a
        href={SITE.tel}
        className="animate-pulse-soft flex flex-col items-center justify-center gap-0.5 bg-emergency py-3.5"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] opacity-80">
          Emergency · 24/7
        </span>
        <span className="font-bold tracking-tight">{SITE.phone}</span>
      </a>
      <Link to="/schedule" className="flex flex-col items-center justify-center gap-0.5 py-3.5">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] opacity-60">
          Free Estimate
        </span>
        <span className="font-bold text-gold">Schedule →</span>
      </Link>
    </div>
  );
}
