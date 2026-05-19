import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.webp";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/data/services";

const COMPANY_LINKS = [
  { label: "About Us", to: "/about" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "FAQ", to: "/faq" },
  { label: "Resources", to: "/resources" },
  { label: "Contact", to: "/contact" },
  { label: "Schedule Call", to: "/schedule" },
] as const;

const COVERAGE = [
  "Woodland Hills",
  "Calabasas",
  "Encino",
  "Sherman Oaks",
  "Tarzana",
  "Northridge",
  "Burbank",
  "Glendale",
];

export function Footer() {
  return (
    <footer className="bg-ink px-6 pt-20 pb-12 text-bone">
      <div className="mx-auto max-w-7xl">
        {/* Emergency band */}
        <div className="mb-16 grid items-center gap-6 rounded-lg border border-bone/10 bg-bone/[0.03] p-8 md:grid-cols-[1fr_auto]">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-emergency">
              Active Emergency?
            </span>
            <h3 className="mt-2 font-serif text-3xl md:text-4xl">
              We dispatch the moment you call.
            </h3>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={SITE.tel}
              className="rounded-md bg-emergency px-6 py-3.5 text-center font-bold text-bone transition-transform hover:scale-[1.02]"
            >
              Call {SITE.phone}
            </a>
            <Link
              to="/schedule"
              className="rounded-md border border-bone/25 px-6 py-3.5 text-center font-semibold text-bone transition-colors hover:bg-bone/10"
            >
              Schedule Call
            </Link>
          </div>
        </div>

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex">
              <img
                src={logo}
                alt={SITE.name}
                className="h-12 w-auto brightness-0 invert opacity-90"
                width={140}
                height={48}
              />
            </Link>
            <p className="mt-6 max-w-sm font-serif text-lg italic text-bone/50">
              "The concierge-grade restoration company Los Angeles trusts at 2 AM. Family-owned,
              locally rooted, insurance-savvy."
            </p>
            <a
              href={SITE.tel}
              className="mt-8 inline-block font-serif text-3xl font-medium gold-shimmer"
            >
              {SITE.phone}
            </a>
            <div className="mt-4 space-y-1 text-sm text-bone/60">
              <p>
                {SITE.address.line1}, {SITE.address.city}, {SITE.address.state} {SITE.address.zip}
              </p>
              <p>
                {SITE.hours} · {SITE.license} · {SITE.iicrc}
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-bone/40">
              Services
            </h4>
            <ul className="mt-6 space-y-3 text-sm text-bone/70">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="transition-colors hover:text-gold"
                  >
                    {s.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-bone/40">
              Company
            </h4>
            <ul className="mt-6 space-y-3 text-sm text-bone/70">
              {COMPANY_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-bone/40">
              Service Areas
            </h4>
            <ul className="mt-6 space-y-3 text-sm text-bone/70">
              {COVERAGE.map((c) => (
                <li key={c}>
                  <Link to="/contact" className="transition-colors hover:text-gold">
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-bone/10 pt-8 md:flex-row">
          <p className="text-xs text-bone/30">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div className="flex gap-6 text-[11px] font-bold uppercase tracking-[0.18em] text-bone/40">
            <Link to="/testimonials" className="hover:text-gold">
              Reviews
            </Link>
            <Link to="/faq" className="hover:text-gold">
              FAQ
            </Link>
            <Link to="/contact" className="hover:text-gold">
              Contact
            </Link>
            <Link to="/schedule" className="hover:text-gold">
              Schedule
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
