import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import logo from "@/assets/logo.webp";
import heroImg from "@/assets/hero-cinematic.jpg";
import beforeKitchen from "@/assets/before-kitchen.jpg";
import afterKitchen from "@/assets/after-kitchen.jpg";
import teamDoc from "@/assets/team-doc.jpg";
import sWater from "@/assets/service-water.jpg";
import sFire from "@/assets/service-fire.jpg";
import sMold from "@/assets/service-mold.jpg";
import sStorm from "@/assets/service-storm.jpg";
import { BeforeAfter } from "@/components/BeforeAfter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "First to Respond Restoration — 60-Min Emergency Response | LA & SF Valley" },
      { name: "description", content: "Concierge-grade 24/7 emergency restoration in Los Angeles, the San Fernando Valley & Ventura County. Water, fire, mold, sewage. 60-minute response. IICRC certified. Call (844) 721-0319." },
      { property: "og:title", content: "First to Respond Restoration — When disaster hits, we're already on the way." },
      { property: "og:description", content: "Premium 24/7 emergency restoration. 25+ years family-run. We handle the damage and your insurance." },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,500&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap" },
      { rel: "preload", as: "image", href: heroImg, fetchpriority: "high" } as any,
    ],
  }),
  component: Home,
});

const PHONE = "(844) 721-0319";
const TEL = "tel:8447210319";

function Home() {
  return (
    <div className="min-h-screen bg-bone text-ink antialiased">
      <EmergencyBar />
      <Header />
      <main>
        <Hero />
        <TrustStats />
        <Services />
        <BeforeAfterSection />
        <Process />
        <Insurance />
        <WhyUs />
        <Team />
        <Testimonials />
        <ServiceAreas />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <MobileStickyBar />
    </div>
  );
}

/* ───────────────────────── Top emergency strip ───────────────────────── */
function EmergencyBar() {
  return (
    <div className="hidden bg-ink text-bone/80 lg:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-2 text-[11px] font-medium tracking-wide">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2">
            <span className="size-1.5 animate-dot rounded-full bg-emergency" />
            <span className="font-semibold uppercase tracking-[0.18em] text-bone">Live Dispatch — Open Now</span>
          </span>
          <span className="opacity-60">Avg. response 47 min · LA · SF Valley · Ventura County</span>
        </div>
        <a href={TEL} className="flex items-center gap-2 text-bone hover:text-gold transition-colors">
          <span className="uppercase tracking-[0.18em] opacity-70">Emergency</span>
          <span className="font-bold">{PHONE}</span>
        </a>
      </div>
    </div>
  );
}

/* ───────────────────────── Header (glass, sticky) ───────────────────────── */
function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-500 ${scrolled ? "glass border-b border-ink/5 shadow-[0_8px_30px_-15px_rgba(0,0,0,0.15)]" : "bg-transparent"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3.5">
        <a href="#top" className="flex items-center gap-3 group">
          <img src={logo} alt="First to Respond Restoration" className="h-11 w-auto" width={120} height={44} />
        </a>

        <div className="hidden items-center gap-9 lg:flex">
          {[
            { l: "Services", h: "#services" },
            { l: "Restorations", h: "#beforeafter" },
            { l: "Process", h: "#process" },
            { l: "Insurance", h: "#insurance" },
            { l: "About", h: "#about" },
            { l: "Reviews", h: "#reviews" },
          ].map((x) => (
            <a key={x.l} href={x.h} className="relative text-sm font-medium text-ink/70 transition-colors hover:text-ink after:absolute after:bottom-[-6px] after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full">
              {x.l}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden flex-col items-end leading-tight md:flex">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">24/7 Hotline</span>
            <a href={TEL} className="text-base font-bold text-ink hover:text-emergency transition-colors">{PHONE}</a>
          </div>
          <a href={TEL} className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-emergency px-5 py-2.5 text-sm font-bold text-bone shadow-[0_8px_24px_-8px_oklch(0.66_0.21_38/0.5)] transition-transform hover:scale-[1.02] active:scale-95">
            <span className="size-1.5 animate-dot rounded-full bg-bone" />
            Call Now
          </a>
        </div>
      </div>
    </nav>
  );
}

/* ───────────────────────── Hero ───────────────────────── */
function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[92vh] items-end overflow-hidden bg-ink">
      {/* Cinematic background */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Restoration response truck arriving at a luxury California home at blue hour"
          className="size-full scale-[1.04] object-cover animate-fade-in"
          width={1920}
          height={1280}
        />
        {/* Layered overlays for premium depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/40 to-transparent" />
        {/* Light ray */}
        <div className="absolute -right-20 top-0 h-full w-1/2 bg-[radial-gradient(ellipse_at_top_right,oklch(0.86_0.09_82/0.18),transparent_60%)]" />
        <div className="bg-grain pointer-events-none absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 px-6 pt-32 pb-20 lg:grid-cols-12 lg:gap-16 lg:pb-28">
        {/* Copy */}
        <div className="lg:col-span-7">
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-bone/15 glass-dark px-3.5 py-1.5">
            <span className="size-2 animate-dot rounded-full bg-emergency" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-bone">Dispatching now · Los Angeles & Valley</span>
          </div>

          <h1 className="animate-fade-up mt-7 font-serif text-[2.6rem] font-medium leading-[1.02] text-bone sm:text-6xl lg:text-[5.2rem]" style={{ animationDelay: "0.08s" }}>
            When disaster hits,<br />
            <span className="gold-shimmer italic">your recovery</span> starts here.
          </h1>

          <p className="animate-fade-up mt-7 max-w-xl text-lg leading-relaxed text-bone/70 lg:text-xl" style={{ animationDelay: "0.16s" }}>
            Emergency Restoration · Water · Fire · Mold · Sewage. A live specialist answers in seconds. A fully-equipped crew is at your door inside 60 minutes — 24/7/365.
          </p>

          <div className="animate-fade-up mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center" style={{ animationDelay: "0.24s" }}>
            <a href={TEL} className="animate-pulse-soft group relative flex flex-col items-center justify-center rounded-md bg-emergency px-10 py-5 text-center text-bone shadow-2xl transition-transform hover:scale-[1.02] active:scale-95">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-80">Call Now · 24/7</span>
              <span className="text-2xl font-bold tracking-tight">{PHONE}</span>
            </a>
            <a href="#contact" className="rounded-md border border-bone/25 glass-dark px-8 py-5 text-center font-semibold text-bone transition-colors hover:bg-bone/10">
              Get Free Estimate
            </a>
          </div>

          <div className="animate-fade-up mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-bone/55" style={{ animationDelay: "0.36s" }}>
            <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="text-gold">★★★★★</span> 5.0 · 400+ Reviews
            </span>
            <Sep />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em]">IICRC Certified</span>
            <Sep />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em]">EPA Lead-Safe</span>
            <Sep />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em]">Licensed & Insured</span>
          </div>
        </div>

        {/* Floating service cards */}
        <div className="hidden lg:col-span-5 lg:block">
          <div className="animate-fade-up space-y-4 lg:pl-8" style={{ animationDelay: "0.4s" }}>
            <FloatCard live label="Live Job" title="Water extraction in progress" meta="Calabasas · 47 min response" tone="emergency" />
            <FloatCard label="Today" title="Mold clearance passed" meta="Sherman Oaks · Day 8 of 8" tone="sage" delay="2s" />
            <FloatCard label="Just Booked" title="Fire mitigation dispatch" meta="Encino · Crew en route" tone="gold" delay="4s" />
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-bone/40 md:flex">
        <span>Scroll</span>
        <div className="h-8 w-px animate-pulse bg-bone/30" />
      </div>
    </section>
  );
}

function Sep() {
  return <span className="hidden h-3 w-px bg-bone/20 sm:block" />;
}

function FloatCard({ live, label, title, meta, tone, delay }: { live?: boolean; label: string; title: string; meta: string; tone: "emergency" | "sage" | "gold"; delay?: string }) {
  const dot = { emergency: "bg-emergency", sage: "bg-sage", gold: "bg-gold" }[tone];
  return (
    <div className="group glass-dark animate-float rounded-lg border border-bone/10 p-5 shadow-2xl transition-transform hover:-translate-y-0.5" style={{ animationDelay: delay ?? "0s" }}>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2">
          <span className={`size-2 rounded-full ${dot} ${live ? "animate-dot" : ""}`} />
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-bone/60">{label}</span>
        </span>
        <span className="text-[10px] font-mono text-bone/40">NOW</span>
      </div>
      <h3 className="mt-3 font-serif text-lg text-bone">{title}</h3>
      <p className="mt-1 text-xs text-bone/50">{meta}</p>
    </div>
  );
}

/* ───────────────────────── Trust stats ───────────────────────── */
function TrustStats() {
  const stats = [
    { n: 25, suffix: "+", l: "Years Family-Run" },
    { n: 60, suffix: " min", l: "Avg. Response" },
    { n: 10000, suffix: "+", l: "Homes Restored", format: (v: number) => v.toLocaleString() },
    { n: 24, suffix: "/7", l: "Live Dispatch" },
  ];
  return (
    <section className="relative isolate overflow-hidden bg-ink text-bone">
      <div className="bg-grain pointer-events-none absolute inset-0" />
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-bone/10 px-6 md:grid-cols-4 md:divide-x">
        {stats.map((s) => (
          <div key={s.l} className="px-4 py-14 text-center">
            <div className="font-serif text-4xl font-medium md:text-6xl">
              <Counter to={s.n} format={s.format} />{s.suffix}
            </div>
            <div className="mt-3 text-[10px] font-bold uppercase tracking-[0.25em] text-bone/50">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Counter({ to, format }: { to: number; format?: (v: number) => string }) {
  const [v, setV] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          const dur = 1400;
          const start = performance.now();
          const tick = (t: number) => {
            const p = Math.min(1, (t - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            setV(Math.round(to * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{format ? format(v) : v}</span>;
}

/* ───────────────────────── Services ───────────────────────── */
const SERVICES = [
  { code: "01", name: "Water Damage", desc: "Industrial drying, moisture mapping, and structural recovery after floods and burst pipes.", tag: "Arrive in 45 min", img: sWater },
  { code: "02", name: "Fire & Smoke", desc: "Soot removal, thermal fogging and odor neutralization to restore air and surfaces.", tag: "24/7 Dispatch", img: sFire },
  { code: "03", name: "Mold Remediation", desc: "Containment, HEPA scrubbing, and independent clearance — to medical-grade standards.", tag: "IICRC Certified", img: sMold },
  { code: "04", name: "Storm & Wind", desc: "Emergency tarping, board-up, water removal and full structural recovery after storms.", tag: "Insurance-Filed", img: sStorm },
];

const SERVICES_GRID = [
  "Sewage & Biohazard Cleanup",
  "Emergency Mitigation",
  "Hoarding & Odor Removal",
  "Commercial Restoration",
];

function Services() {
  return (
    <section id="services" className="px-6 py-28 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <Eyebrow>Capabilities</Eyebrow>
            <h2 className="mt-5 font-serif text-4xl leading-[1.05] text-ink md:text-6xl">
              Full-spectrum<br />
              <em className="italic gold-shimmer">emergency restoration.</em>
            </h2>
          </div>
          <p className="max-w-md text-ink/55">
            Medical-grade cleanup and structural restoration for residential and commercial properties across LA and Ventura County — handled by a single accountable family-run firm.
          </p>
        </div>

        {/* Editorial 4-up service cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <article
              key={s.code}
              className="group relative isolate aspect-[3/4] overflow-hidden rounded-md bg-ink ring-1 ring-ink/5"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <img src={s.img} alt={s.name} className="absolute inset-0 size-full scale-105 object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110" width={1200} height={1500} loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent transition-opacity duration-500 group-hover:from-ink/95" />
              <div className="absolute inset-0 ring-1 ring-inset ring-bone/0 transition-all duration-500 group-hover:ring-gold/40" />

              <div className="absolute inset-0 flex flex-col justify-between p-6">
                <div className="flex items-center justify-between">
                  <span className="rounded-full glass-dark px-2.5 py-1 font-mono text-[10px] font-bold tracking-widest text-bone/80">{s.code}</span>
                  <span className="rounded-full bg-gold/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-ink opacity-0 transition-opacity duration-500 group-hover:opacity-100">{s.tag}</span>
                </div>
                <div>
                  <h3 className="font-serif text-2xl text-bone">{s.name}</h3>
                  <p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-bone/70 opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100">{s.desc}</p>
                  <div className="mt-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
                    Dispatch now
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Secondary services */}
        <div className="mt-12 grid gap-px overflow-hidden rounded-md bg-ink/5 ring-1 ring-ink/5 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES_GRID.map((n, i) => (
            <a href="#contact" key={n} className="group flex items-center justify-between gap-4 bg-bone p-6 transition-colors hover:bg-white">
              <div>
                <span className="font-mono text-[10px] font-bold text-ink/40">0{i + 5}</span>
                <h4 className="mt-1 font-serif text-lg text-ink">{n}</h4>
              </div>
              <span className="text-gold transition-transform group-hover:translate-x-1">→</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-emergency">
      <span className="h-px w-8 bg-emergency" /> {children}
    </span>
  );
}

/* ───────────────────────── Before / After ───────────────────────── */
function BeforeAfterSection() {
  return (
    <section id="beforeafter" className="relative isolate overflow-hidden bg-ink px-6 py-28 text-bone md:py-36">
      <div className="bg-grain pointer-events-none absolute inset-0" />
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div>
          <Eyebrow>Proof of Restoration</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl leading-[1.05] md:text-6xl">
            From total loss<br />
            to <em className="italic gold-shimmer">total restoration.</em>
          </h2>
          <p className="mt-7 max-w-prose text-lg text-bone/60">
            We don't just clear the damage — we rebuild what mattered. Every project is documented for your adjuster and for your peace of mind. Drag the slider to see what five days of work can do.
          </p>

          <div className="mt-10 space-y-3">
            <CaseRow active title="Kitchen Main Line Burst — Calabasas" meta="Restored in 5 days · State Farm" />
            <CaseRow title="Electrical Fire Attic Recovery — Encino" meta="Restored in 14 days · Farmers" />
            <CaseRow title="Mold Remediation — Sherman Oaks" meta="Cleared in 8 days · Allstate" />
            <CaseRow title="Sewage Backup — Tarzana" meta="Restored in 3 days · Liberty Mutual" />
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4">
            {[
              { n: "5", l: "Days Avg." },
              { n: "100%", l: "Insurance Filed" },
              { n: "1-Yr", l: "Workmanship Guarantee" },
            ].map((x) => (
              <div key={x.l} className="border-l border-gold/40 pl-3">
                <div className="font-serif text-2xl text-bone">{x.n}</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-bone/40">{x.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <BeforeAfter beforeSrc={beforeKitchen} afterSrc={afterKitchen} beforeAlt="Water-damaged kitchen before restoration" afterAlt="Restored modern kitchen" />
          <p className="mt-4 text-center text-[11px] font-bold uppercase tracking-[0.25em] text-bone/40">Drag to compare · Real project, real outcome</p>
        </div>
      </div>
    </section>
  );
}

function CaseRow({ active, title, meta }: { active?: boolean; title: string; meta: string }) {
  return (
    <div className={`flex items-start gap-4 border-l-2 p-4 transition-all ${active ? "border-gold bg-bone/[0.04]" : "border-bone/10 opacity-60 hover:opacity-100"}`}>
      <span className={`mt-1 size-2 rounded-full ${active ? "bg-gold animate-dot" : "bg-bone/20"}`} />
      <div>
        <h4 className="font-semibold text-bone">{title}</h4>
        <p className="text-xs italic text-bone/40">{meta}</p>
      </div>
    </div>
  );
}

/* ───────────────────────── Process — 6 steps ───────────────────────── */
const STEPS = [
  { n: "01", t: "Call us", d: "A live emergency specialist answers in under 20 seconds. No bots, no answering service — calm guidance from the first ring." },
  { n: "02", t: "Rapid dispatch", d: "Our nearest fully-equipped crew is on the road within minutes, heading straight to your address." },
  { n: "03", t: "Damage assessment", d: "Infrared moisture mapping, photo logs, and a full damage inventory — built for your insurance claim from minute one." },
  { n: "04", t: "Insurance handling", d: "We file documentation, talk to your adjuster directly, and bill insurance directly so you typically only pay your deductible." },
  { n: "05", t: "Full restoration", d: "Drying, demo, cleaning and rebuild — with daily photo updates so you always know exactly where things stand." },
  { n: "06", t: "Welcome home", d: "Final walkthrough, clearance testing where required, and a 1-year workmanship guarantee in writing." },
];

function Process() {
  return (
    <section id="process" className="px-6 py-28 md:py-36">
      <div className="mx-auto max-w-5xl">
        <div className="mb-20 text-center">
          <Eyebrow>How It Works</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl text-ink md:text-6xl">
            A calm path from <em className="italic gold-shimmer">crisis to home.</em>
          </h2>
          <p className="mt-5 text-ink/55">Six steps. One accountable family-run team. Every step documented.</p>
        </div>

        <ol className="relative">
          {/* Vertical drawn line */}
          <div className="absolute left-[23px] top-0 bottom-0 w-px origin-top scale-y-100 bg-gradient-to-b from-gold via-ink/15 to-transparent md:left-[39px]" />

          {STEPS.map((s, i) => (
            <li key={s.n} className="relative grid grid-cols-[auto_1fr] gap-6 pb-12 last:pb-0 md:gap-10">
              <div className="relative z-10 flex flex-col items-center">
                <div className="grid size-12 place-items-center rounded-full border border-ink/15 bg-bone font-mono text-xs font-bold text-ink shadow-sm md:size-20 md:text-base">
                  <span className="md:text-base">{s.n}</span>
                </div>
              </div>
              <div className="pb-2 pt-1 md:pt-5">
                <h3 className="font-serif text-2xl text-ink md:text-3xl">{s.t}</h3>
                <p className="mt-2 max-w-prose text-ink/60">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────────────────────── Insurance ───────────────────────── */
const CARRIERS = ["STATE FARM", "ALLSTATE", "FARMERS", "LIBERTY MUTUAL", "GEICO", "TRAVELERS", "AIG", "AAA", "METLIFE", "NATIONWIDE", "MERCURY", "CHUBB"];

function Insurance() {
  return (
    <section id="insurance" className="relative overflow-hidden border-y border-ink/5 bg-warm px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <Eyebrow>Insurance Concierge</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl text-ink md:text-6xl">
            We handle the insurance.<br />
            <em className="italic gold-shimmer">You focus on your family.</em>
          </h2>
          <p className="mt-5 text-ink/60">
            We work directly with 12+ major carriers — filing documentation, talking to adjusters, and billing directly so you typically only pay your deductible.
          </p>
        </div>

        {/* Ticker carriers */}
        <div className="relative mask-ticker overflow-hidden py-6">
          <div className="flex w-max gap-14 animate-ticker">
            {[...CARRIERS, ...CARRIERS].map((c, i) => (
              <span key={i} className="whitespace-nowrap font-serif text-2xl font-medium tracking-tight text-ink/35 transition-colors hover:text-ink">
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl gap-px overflow-hidden rounded-md bg-ink/10 ring-1 ring-ink/10 md:grid-cols-3">
          {[
            { n: "01", t: "Document", d: "Photos, moisture readings, full inventory." },
            { n: "02", t: "File", d: "We talk to your adjuster directly." },
            { n: "03", t: "Bill", d: "Direct insurance billing — deductible only.*" },
          ].map((x) => (
            <div key={x.n} className="bg-bone p-8 transition-colors hover:bg-white">
              <span className="font-mono text-[10px] font-bold tracking-widest text-emergency">STEP {x.n}</span>
              <h4 className="mt-3 font-serif text-xl text-ink">{x.t}</h4>
              <p className="mt-1 text-sm text-ink/60">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-4 max-w-4xl text-center text-[10px] uppercase tracking-widest text-ink/40">*Subject to claim approval and policy coverage.</p>
      </div>
    </section>
  );
}

/* ───────────────────────── Why Us ───────────────────────── */
const WHY = [
  { t: "60-Minute Response", d: "Guaranteed in writing. Most arrivals under 45 minutes." },
  { t: "Family-Owned, 25+ Years", d: "Locally rooted in the San Fernando Valley since 1999." },
  { t: "IICRC Certified Crews", d: "Medical-grade standards, fully licensed and bonded." },
  { t: "Insurance Paperwork", d: "We file the claim and bill direct. You stay calm." },
  { t: "Pet-Friendly Teams", d: "We protect your pets like our own." },
  { t: "Daily Photo Updates", d: "Always know what's happening in your home." },
  { t: "1-Year Workmanship", d: "Written guarantee on every restoration." },
  { t: "Latest Equipment", d: "Infrared, HEPA, thermal fogging, structural drying." },
];

function WhyUs() {
  return (
    <section id="about" className="px-6 py-28 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-xl">
          <Eyebrow>Why First to Respond</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl text-ink md:text-6xl">
            The <em className="italic gold-shimmer">concierge-grade</em> brand the Valley trusts at 2 AM.
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-px bg-ink/5 ring-1 ring-ink/5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w, i) => (
            <div key={w.t} className="group relative bg-bone p-8 transition-colors hover:bg-white">
              <span className="font-mono text-[10px] font-bold tracking-widest text-emergency">0{i + 1}</span>
              <h3 className="mt-4 font-serif text-xl text-ink">{w.t}</h3>
              <p className="mt-2 text-sm text-ink/60">{w.d}</p>
              <div className="absolute bottom-0 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Team ───────────────────────── */
function Team() {
  return (
    <section className="bg-warm px-6 py-28 md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div className="relative">
          <img src={teamDoc} alt="The First to Respond Restoration crew" className="w-full rounded-md object-cover shadow-2xl ring-1 ring-ink/10" width={1600} height={1200} loading="lazy" />
          <div className="absolute -bottom-6 -right-6 hidden bg-ink px-7 py-5 text-bone shadow-xl md:block">
            <div className="font-serif text-3xl font-medium gold-shimmer">★ 5.0</div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-bone/60">400+ Google Reviews</div>
          </div>
          <div className="absolute -top-4 -left-4 hidden rounded-full bg-gold px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-ink shadow-lg md:block">
            Family-Owned · Est. 1999
          </div>
        </div>
        <div>
          <Eyebrow>Meet the Crews</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl text-ink md:text-6xl">
            Real crews. Real homes.<br />
            <em className="italic gold-shimmer">Real outcomes.</em>
          </h2>
          <p className="mt-7 text-lg leading-relaxed text-ink/70">
            We're a family-operated team of IICRC-certified technicians who live in the neighborhoods we serve. When you call us, you reach the same people who will be standing in your driveway within the hour.
          </p>
          <blockquote className="mt-10 border-l-2 border-gold pl-6 font-serif text-xl italic text-ink/80">
            "They arrived within 40 minutes at 1 AM. By the time the sun was up, the water was gone and we knew exactly what came next. Concierge service in the middle of chaos."
            <footer className="mt-4 text-sm not-italic text-ink/50">— Sarah M., Calabasas · Google Review</footer>
          </blockquote>
          <div className="mt-10 flex gap-3">
            <a href={TEL} className="rounded-md bg-ink px-7 py-4 font-semibold text-bone transition-colors hover:bg-charcoal">Call our team</a>
            <a href="#reviews" className="rounded-md border border-ink/20 px-7 py-4 font-semibold text-ink transition-colors hover:bg-ink/5">See reviews</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Testimonials ───────────────────────── */
const REVIEWS = [
  { q: "They arrived within 40 minutes at 1 AM. Concierge service in the middle of chaos.", n: "Sarah M.", c: "Calabasas", r: 5 },
  { q: "Handled the insurance, the contractors, everything. We paid our deductible and got our home back.", n: "David K.", c: "Encino", r: 5 },
  { q: "Daily photo updates. I never wondered what was happening. Genuinely the most professional crew we've worked with.", n: "Priya R.", c: "Sherman Oaks", r: 5 },
  { q: "I called three companies. First to Respond was the only one who answered with a human at 2 AM.", n: "Michael T.", c: "Tarzana", r: 5 },
];

function Testimonials() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-bone px-6 py-28 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <Eyebrow>What homeowners say</Eyebrow>
            <h2 className="mt-5 font-serif text-4xl text-ink md:text-6xl">
              <em className="italic gold-shimmer">5.0</em> across 400+ reviews.
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <div className="flex items-center gap-2"><span className="text-gold text-xl">★★★★★</span><span className="font-bold">5.0</span></div>
              <span className="text-xs text-ink/50">Google · Yelp · BBB A+</span>
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {REVIEWS.map((r, i) => (
            <figure key={i} className="group relative rounded-md border border-ink/10 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl md:p-10">
              <span className="absolute -top-4 left-8 font-serif text-7xl leading-none text-gold/60">"</span>
              <div className="text-gold">★★★★★</div>
              <blockquote className="mt-4 font-serif text-xl leading-snug text-ink md:text-2xl">{r.q}</blockquote>
              <figcaption className="mt-6 flex items-center justify-between border-t border-ink/5 pt-5 text-sm">
                <div>
                  <div className="font-semibold text-ink">{r.n}</div>
                  <div className="text-ink/50">{r.c}</div>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-ink/30">Verified · Google</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Service Areas ───────────────────────── */
const CITIES = ["Agoura Hills", "Burbank", "Calabasas", "Canoga Park", "Chatsworth", "Culver City", "Encino", "Glendale", "Granada Hills", "Hidden Hills", "Los Angeles", "Mission Hills", "North Hills", "North Hollywood", "Northridge", "Porter Ranch", "Reseda", "San Fernando", "Sherman Oaks", "Tarzana", "Van Nuys", "West Hills", "Westlake Village", "Winnetka", "Woodland Hills"];

function ServiceAreas() {
  const [hover, setHover] = useState<string | null>(null);
  return (
    <section className="border-y border-ink/5 bg-warm px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <Eyebrow>Service Areas</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl text-ink md:text-6xl">
            Serving the <em className="italic gold-shimmer">Valley</em> & beyond.
          </h2>
          <p className="mt-4 text-ink/55">San Fernando Valley · Los Angeles · Ventura County · 25+ cities · 24/7/365</p>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {CITIES.map((c) => (
            <a
              key={c}
              href="#contact"
              onMouseEnter={() => setHover(c)}
              onMouseLeave={() => setHover(null)}
              className="group flex items-center gap-3 border-b border-ink/5 py-3 text-sm text-ink/70 transition-all hover:translate-x-1 hover:text-ink"
            >
              <span className={`size-1.5 rounded-full transition-colors ${hover === c ? "bg-emergency animate-dot" : "bg-ink/10 group-hover:bg-gold"}`} />
              {c}
            </a>
          ))}
        </div>
        <div className="mt-10 text-center text-xs text-ink/40">
          Don't see your city? <a href={TEL} className="font-semibold text-ink underline-offset-4 hover:underline">Call us</a> — we likely cover it.
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */
const FAQS = [
  { q: "How fast can you actually arrive?", a: "Our written guarantee is 60 minutes. In practice, our average response across the San Fernando Valley is 47 minutes — and we'll give you a real-time ETA from the moment you hang up." },
  { q: "Do you bill insurance directly?", a: "Yes. We work with 12+ major carriers (State Farm, Allstate, Farmers, Liberty Mutual, and more) and bill them directly so you typically only pay your deductible. We also handle the documentation and adjuster calls for you." },
  { q: "Are you licensed, insured, and certified?", a: "Fully. CSLB Lic. #1018174, IICRC-certified firm (#158246), EPA Lead-Safe, and carrying full general liability + workers' compensation insurance. Documentation available on request." },
  { q: "What happens if my insurance denies the claim?", a: "We provide a clear, photo-documented scope and pricing so you always know what to expect. If a claim is denied or you choose to pay out of pocket, we'll work with you on a payment plan." },
  { q: "Do you handle the rebuild, or just the mitigation?", a: "Both. We're a full-service restoration firm — drying, demo, mold remediation, structural repair, drywall, paint, flooring and final detail. One accountable team from the first call to the final walkthrough." },
  { q: "What if it's not a true emergency?", a: "Call us anyway. We'll talk you through it, give honest advice, and schedule a non-emergency assessment if appropriate. No pressure, no upsell." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="px-6 py-28 md:py-36">
      <div className="mx-auto max-w-4xl">
        <div className="mb-14 text-center">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl text-ink md:text-6xl">
            Answers, <em className="italic gold-shimmer">before</em> you call.
          </h2>
        </div>
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-ink"
                >
                  <span className="flex items-center gap-5">
                    <span className="font-mono text-xs font-bold text-gold">0{i + 1}</span>
                    <span className="font-serif text-lg text-ink md:text-2xl">{f.q}</span>
                  </span>
                  <span className={`grid size-10 shrink-0 place-items-center rounded-full border border-ink/15 transition-transform duration-300 ${isOpen ? "rotate-45 bg-ink text-bone" : "text-ink"}`}>
                    +
                  </span>
                </button>
                <div className={`grid overflow-hidden transition-all duration-500 ${isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"}`}>
                  <div className="min-h-0">
                    <p className="max-w-prose pl-10 text-ink/60">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Final CTA ───────────────────────── */
function FinalCTA() {
  return (
    <section id="contact" className="relative isolate overflow-hidden bg-ink px-6 py-28 text-bone md:py-40">
      {/* Animated gradient */}
      <div className="animate-gradient absolute inset-0 bg-[radial-gradient(circle_at_25%_40%,oklch(0.66_0.21_38/0.22),transparent_55%),radial-gradient(circle_at_75%_70%,oklch(0.78_0.13_78/0.18),transparent_55%)]" />
      <div className="bg-grain pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-4xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-bone/15 glass-dark px-4 py-1.5">
          <span className="size-2 animate-dot rounded-full bg-emergency" />
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-bone">Live specialist waiting</span>
        </div>

        <h2 className="mt-8 font-serif text-4xl leading-[1.02] md:text-7xl">
          Tell us what happened.<br />
          <em className="italic gold-shimmer">We'll take it from here.</em>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-bone/65">
          Avg. answer time under 20 seconds. We dispatch the moment you hang up.
        </p>

        <div className="mt-12 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
          <a href={TEL} className="animate-pulse-soft flex flex-col items-center justify-center rounded-md bg-emergency px-12 py-6 text-bone shadow-2xl transition-transform hover:scale-[1.02] active:scale-95">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-80">Emergency Hotline · 24/7</span>
            <span className="text-3xl font-bold tracking-tight">{PHONE}</span>
          </a>
          <a href="#" className="rounded-md border border-bone/25 px-10 py-6 font-semibold text-bone transition-colors hover:bg-bone/10">
            Get Free Estimate
          </a>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-bone/50">
          {["IICRC Certified", "Family-Owned 25+ Yrs", "Insurance Concierge", "★ 5.0 · 400+ Reviews"].map((x) => (
            <span key={x} className="text-[11px] font-bold uppercase tracking-[0.2em]">{x}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Footer ───────────────────────── */
function Footer() {
  return (
    <footer className="bg-ink px-6 pt-20 pb-12 text-bone">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <img src={logo} alt="First to Respond Restoration" className="h-12 w-auto brightness-0 invert opacity-90" width={140} height={48} />
            <p className="mt-6 max-w-sm font-serif text-lg italic text-bone/50">
              "The concierge-grade restoration company Los Angeles trusts at 2 AM. Family-owned, locally rooted, insurance-savvy."
            </p>
            <a href={TEL} className="mt-8 inline-block font-serif text-3xl font-medium gold-shimmer">{PHONE}</a>
            <div className="mt-4 space-y-1 text-sm text-bone/60">
              <p>18412 Gault St, Reseda, CA 91335</p>
              <p>Available 24/7/365 · Lic. #1018174 · IICRC #158246</p>
            </div>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-bone/40">Services</h4>
            <ul className="mt-6 space-y-3 text-sm text-bone/70">
              {["Water Damage", "Fire & Smoke", "Mold Remediation", "Sewage Cleanup", "Storm Damage", "Biohazard"].map((x) => (
                <li key={x}><a href="#services" className="transition-colors hover:text-gold">{x}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-bone/40">Service Areas</h4>
            <ul className="mt-6 space-y-3 text-sm text-bone/70">
              {["Woodland Hills", "Calabasas", "Encino", "Sherman Oaks", "Tarzana", "Northridge"].map((x) => (
                <li key={x}><a href="#" className="transition-colors hover:text-gold">{x}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-bone/10 pt-8 md:flex-row">
          <p className="text-xs text-bone/30">© 2026 First to Respond Restoration. All rights reserved.</p>
          <div className="flex gap-6 text-[11px] font-bold uppercase tracking-[0.18em] text-bone/40">
            <a href="#reviews" className="hover:text-gold">Reviews</a>
            <a href="#insurance" className="hover:text-gold">Insurance</a>
            <a href="#contact" className="hover:text-gold">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ───────────────────────── Mobile sticky bar ───────────────────────── */
function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-[60] grid grid-cols-[2fr_1fr] border-t border-ink/20 bg-ink text-bone shadow-2xl lg:hidden">
      <a href={TEL} className="animate-pulse-soft flex flex-col items-center justify-center gap-0.5 bg-emergency py-4">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] opacity-80">Emergency · 24/7</span>
        <span className="font-bold tracking-tight">{PHONE}</span>
      </a>
      <a href="#contact" className="flex flex-col items-center justify-center gap-0.5 py-4">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] opacity-60">Estimate</span>
        <span className="font-bold text-gold">Get Help →</span>
      </a>
    </div>
  );
}
