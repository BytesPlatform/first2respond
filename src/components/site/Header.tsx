import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import logo from "@/assets/logo.webp";
import { SITE, NAV } from "@/lib/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { location } = useRouterState();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <nav
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? "glass border-b border-ink/5 shadow-[0_8px_30px_-15px_rgba(0,0,0,0.15)]"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3.5">
          <Link to="/" className="flex items-center gap-3 group">
            <img src={logo} alt={SITE.name} className="h-11 w-auto" width={120} height={44} />
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            {NAV.filter((n) => n.label !== "Home").map((x) => (
              <Link
                key={x.to}
                to={x.to}
                activeOptions={{ exact: x.to === "/" }}
                className="relative text-sm font-medium text-ink/70 transition-colors hover:text-ink after:absolute after:bottom-[-6px] after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full data-[status=active]:text-ink data-[status=active]:after:w-full"
              >
                {x.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden flex-col items-end leading-tight md:flex">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
                24/7 Hotline
              </span>
              <a
                href={SITE.tel}
                className="text-base font-bold text-ink hover:text-emergency transition-colors"
              >
                {SITE.phone}
              </a>
            </div>
            <Link
              to="/schedule"
              className="hidden rounded-full border border-ink/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-ink transition-colors hover:bg-ink hover:text-bone md:inline-flex"
            >
              Schedule Call
            </Link>
            <a
              href={SITE.tel}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-emergency px-5 py-2.5 text-sm font-bold text-bone shadow-[0_8px_24px_-8px_oklch(0.66_0.21_38/0.5)] transition-transform hover:scale-[1.02] active:scale-95"
            >
              <span className="size-1.5 animate-dot rounded-full bg-bone" />
              Call Now
            </a>
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="grid size-10 place-items-center rounded-md border border-ink/15 text-ink lg:hidden"
            >
              <span className="relative block size-4">
                <span
                  className={`absolute left-0 top-1 block h-0.5 w-4 bg-current transition-transform ${open ? "translate-y-1 rotate-45" : ""}`}
                />
                <span
                  className={`absolute left-0 top-2 block h-0.5 w-4 bg-current transition-opacity ${open ? "opacity-0" : ""}`}
                />
                <span
                  className={`absolute left-0 top-3 block h-0.5 w-4 bg-current transition-transform ${open ? "-translate-y-1 -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-x-0 top-[68px] z-40 origin-top transition-all duration-300 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="glass border-b border-ink/10 shadow-xl">
          <ul className="mx-auto max-w-7xl divide-y divide-ink/5 px-6">
            {NAV.map((x) => (
              <li key={x.to}>
                <Link
                  to={x.to}
                  className="flex items-center justify-between py-4 text-base font-medium text-ink"
                  activeOptions={{ exact: x.to === "/" }}
                >
                  <span>{x.label}</span>
                  <span className="text-gold">→</span>
                </Link>
              </li>
            ))}
            <li className="grid grid-cols-2 gap-3 py-5">
              <a
                href={SITE.tel}
                className="flex flex-col items-center justify-center rounded-md bg-emergency px-4 py-3 text-center text-bone"
              >
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-80">
                  Call Now
                </span>
                <span className="font-bold">{SITE.phone}</span>
              </a>
              <Link
                to="/schedule"
                className="flex items-center justify-center rounded-md border border-ink/20 px-4 py-3 font-semibold text-ink"
              >
                Schedule Call
              </Link>
            </li>
          </ul>
        </div>
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="absolute inset-x-0 top-full h-screen bg-ink/30 backdrop-blur-sm"
        />
      </div>
    </>
  );
}
