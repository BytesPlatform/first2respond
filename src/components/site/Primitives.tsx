import { Link } from "@tanstack/react-router";
import { SITE } from "@/lib/site";

export function Eyebrow({
  children,
  tone = "emergency",
}: {
  children: React.ReactNode;
  tone?: "emergency" | "gold";
}) {
  const colors = tone === "gold" ? "text-gold" : "text-emergency";
  const bar = tone === "gold" ? "bg-gold" : "bg-emergency";
  return (
    <span
      className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] ${colors}`}
    >
      <span className={`h-px w-8 ${bar}`} /> {children}
    </span>
  );
}

export function Sep() {
  return <span className="hidden h-3 w-px bg-bone/20 sm:block" />;
}

export function CallButton({
  className = "",
  size = "md",
  label = "Call Now · 24/7",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
  label?: string;
}) {
  const sizes = {
    sm: "px-5 py-3 text-sm",
    md: "px-8 py-4 text-base",
    lg: "px-10 py-5 text-lg",
  };
  return (
    <a
      href={SITE.tel}
      className={`animate-pulse-soft inline-flex flex-col items-center justify-center rounded-md bg-emergency text-bone shadow-xl transition-transform hover:scale-[1.02] active:scale-95 ${sizes[size]} ${className}`}
    >
      <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-80">{label}</span>
      <span className="text-xl font-bold tracking-tight md:text-2xl">{SITE.phone}</span>
    </a>
  );
}

export function ScheduleButton({
  className = "",
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light" | "outline";
}) {
  const styles = {
    dark: "bg-ink text-bone hover:bg-charcoal",
    light: "bg-bone text-ink hover:bg-white",
    outline: "border border-bone/25 text-bone hover:bg-bone/10",
  };
  return (
    <Link
      to="/schedule"
      className={`inline-flex items-center justify-center rounded-md px-7 py-4 font-semibold transition-colors ${styles[variant]} ${className}`}
    >
      Schedule a Call
    </Link>
  );
}

export function EstimateButton({
  className = "",
  variant = "outline-dark",
}: {
  className?: string;
  variant?: "outline-light" | "outline-dark";
}) {
  const styles =
    variant === "outline-light"
      ? "border border-bone/25 text-bone hover:bg-bone/10"
      : "border border-ink/20 text-ink hover:bg-ink/5";
  return (
    <Link
      to="/contact"
      className={`inline-flex items-center justify-center rounded-md px-7 py-4 font-semibold transition-colors ${styles} ${className}`}
    >
      Get Free Estimate
    </Link>
  );
}

export function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  children,
  bgImage,
  bgAlt,
}: {
  eyebrow: string;
  title: React.ReactNode;
  highlight?: string;
  description?: string;
  children?: React.ReactNode;
  bgImage?: string;
  bgAlt?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-bone">
      {bgImage ? (
        <div className="absolute inset-0 z-0">
          <img
            src={bgImage}
            alt={bgAlt ?? ""}
            aria-hidden={bgAlt ? undefined : true}
            className="size-full scale-[1.04] object-cover animate-fade-in"
            width={1920}
            height={1280}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/45 to-ink/20" />
        </div>
      ) : null}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_30%_20%,oklch(0.66_0.21_38/0.18),transparent_55%),radial-gradient(circle_at_70%_70%,oklch(0.78_0.13_78/0.16),transparent_60%)]" />
      <div className="bg-grain pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-20 md:pt-36 md:pb-28">
        <Eyebrow tone="gold">{eyebrow}</Eyebrow>
        <h1 className="mt-6 max-w-4xl font-serif text-4xl leading-[1.04] md:text-6xl lg:text-7xl">
          {title}
          {highlight ? (
            <>
              {" "}
              <em className="italic gold-shimmer">{highlight}</em>
            </>
          ) : null}
        </h1>
        {description ? (
          <p className="mt-6 max-w-2xl text-lg text-bone/70 md:text-xl">{description}</p>
        ) : null}
        {children ? <div className="mt-10">{children}</div> : null}
      </div>
    </section>
  );
}

export function Stat({ n, l }: { n: React.ReactNode; l: string }) {
  return (
    <div className="border-l border-gold/40 pl-4">
      <div className="font-serif text-3xl text-bone md:text-4xl">{n}</div>
      <div className="mt-1 text-[10px] font-bold uppercase tracking-widest text-bone/40">{l}</div>
    </div>
  );
}

export function TrustBadges({ light = false }: { light?: boolean }) {
  const cls = light ? "text-bone/55" : "text-ink/55";
  return (
    <div
      className={`flex flex-wrap items-center gap-x-7 gap-y-3 text-[11px] font-bold uppercase tracking-[0.18em] ${cls}`}
    >
      <span className="flex items-center gap-2">
        <span className="text-gold">★★★★★</span> 5.0 · 400+ Reviews
      </span>
      <span className={`hidden h-3 w-px sm:block ${light ? "bg-bone/20" : "bg-ink/20"}`} />
      <span>IICRC Certified</span>
      <span className={`hidden h-3 w-px sm:block ${light ? "bg-bone/20" : "bg-ink/20"}`} />
      <span>EPA Lead-Safe</span>
      <span className={`hidden h-3 w-px sm:block ${light ? "bg-bone/20" : "bg-ink/20"}`} />
      <span>Licensed & Insured</span>
    </div>
  );
}

export function SectionCTA({
  title,
  subtitle,
  ctaLabel,
}: {
  title: React.ReactNode;
  subtitle?: string;
  ctaLabel?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink px-6 py-24 text-bone md:py-32">
      <div className="animate-gradient absolute inset-0 bg-[radial-gradient(circle_at_25%_40%,oklch(0.66_0.21_38/0.22),transparent_55%),radial-gradient(circle_at_75%_70%,oklch(0.78_0.13_78/0.18),transparent_55%)]" />
      <div className="bg-grain pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-4xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-bone/15 glass-dark px-4 py-1.5">
          <span className="size-2 animate-dot rounded-full bg-emergency" />
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-bone">
            Live specialist waiting
          </span>
        </div>
        <h2 className="mt-8 font-serif text-3xl leading-[1.04] md:text-5xl lg:text-6xl">{title}</h2>
        {subtitle ? (
          <p className="mx-auto mt-5 max-w-xl text-base text-bone/65 md:text-lg">{subtitle}</p>
        ) : null}
        <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <CallButton size="md" label={ctaLabel ?? "Emergency Hotline · 24/7"} />
          <ScheduleButton variant="outline" />
        </div>
      </div>
    </section>
  );
}
