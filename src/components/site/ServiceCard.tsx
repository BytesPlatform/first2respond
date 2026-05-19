import { Link } from "@tanstack/react-router";
import type { Service } from "@/data/services";

export function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  return (
    <Link
      to="/services/$slug"
      params={{ slug: service.slug }}
      className="group relative isolate flex aspect-[3/4] overflow-hidden rounded-lg bg-ink ring-1 ring-ink/10 shadow-md transition-all duration-700 ease-out hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)] hover:ring-gold/50"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <img
        src={service.hero}
        alt={service.name}
        className="absolute inset-0 size-full scale-105 object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-115"
        width={1200}
        height={1500}
        loading="lazy"
      />
      {/* Base gradient — always visible so text is legible */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/0 transition-opacity duration-500 group-hover:from-ink/95 group-hover:via-ink/60" />
      {/* Gold inner ring on hover */}
      <div className="absolute inset-0 rounded-lg ring-1 ring-inset ring-bone/0 transition-all duration-500 group-hover:ring-gold/40" />
      {/* Top gold accent line */}
      <div className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-transparent via-gold to-transparent transition-transform duration-700 group-hover:scale-x-100" />
      {/* Corner glow */}
      <div className="pointer-events-none absolute -top-20 -right-20 size-56 rounded-full bg-gold/20 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />

      <div className="relative z-10 flex flex-1 flex-col justify-between p-6">
        <div className="flex items-center justify-between">
          <span className="rounded-full glass-dark px-2.5 py-1 font-mono text-[10px] font-bold tracking-widest text-bone/80 transition-colors group-hover:text-gold">
            {service.code}
          </span>
          <span className="translate-x-2 rounded-full bg-gold/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-ink opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
            {service.tag}
          </span>
        </div>
        <div>
          <div className="h-px w-10 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
          <h3 className="mt-3 font-serif text-2xl text-bone transition-colors group-hover:text-bone md:text-3xl">
            {service.shortName}
          </h3>
          <p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-bone/70 opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100">
            {service.tagline}
          </p>
          <div className="mt-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
            <span>View service</span>
            <span className="transition-transform duration-500 group-hover:translate-x-1.5">→</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
