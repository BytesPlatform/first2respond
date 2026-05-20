import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import heroImg from "@/assets/hero-cinematic.jpg";
import beforeKitchen from "@/assets/before-kitchen.jpg";
import afterKitchen from "@/assets/after-kitchen.jpg";
import teamDoc from "@/assets/team_photo.webp";
import { BeforeAfter } from "@/components/BeforeAfter";
import { SiteLayout } from "@/components/site/SiteLayout";
import {
  Eyebrow,
  Sep,
  CallButton,
  ScheduleButton,
  SectionCTA,
  TrustBadges,
} from "@/components/site/Primitives";
import { ServiceCard } from "@/components/site/ServiceCard";
import { FAQList } from "@/components/site/FAQList";
import { CarrierGrid } from "@/components/site/CarrierGrid";
import { Reveal } from "@/components/site/Reveal";
import { RevealHeading } from "@/components/site/RevealHeading";
import { SITE } from "@/lib/site";
import { SERVICES, SECONDARY_SERVICES } from "@/data/services";
import { REVIEWS } from "@/data/testimonials";
import { FAQS } from "@/data/faqs";
import { CITIES } from "@/data/areas";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "First to Respond Restoration — 60-Min Emergency Response | LA & SF Valley",
      },
      {
        name: "description",
        content:
          "Concierge-grade 24/7 emergency restoration in Los Angeles, the San Fernando Valley & Ventura County. Water, fire, mold, sewage. 60-minute response. IICRC certified. Call (844) 721-0319.",
      },
      {
        property: "og:title",
        content: "First to Respond Restoration — When disaster hits, we're already on the way.",
      },
      {
        property: "og:description",
        content:
          "Premium 24/7 emergency restoration. 25+ years family-run. We handle the damage and your insurance.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,500&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap",
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      { rel: "preload", as: "image", href: heroImg, fetchpriority: "high" } as any,
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteLayout>
      <Hero />
      <TrustStats />
      <ServicesSection />
      <BeforeAfterSection />
      <AnatomyOfResponse />
      <Process />
      <Insurance />
      <WhyUs />
      <Team />
      <Testimonials />
      <ServiceAreas />
      <HomeFAQ />
      <SectionCTA
        title={
          <>
            Tell us what happened.
            <br />
            <em className="italic gold-shimmer">We'll take it from here.</em>
          </>
        }
        subtitle="Avg. answer time under 20 seconds. We dispatch the moment you hang up."
      />
    </SiteLayout>
  );
}

/* ───────────────────────── Hero ───────────────────────── */
function Hero() {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = imgRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let lastY = -1;
    const apply = () => {
      raf = 0;
      el.style.transform = `translate3d(0, ${lastY * 0.25}px, 0) scale(1.12)`;
    };
    const onScroll = () => {
      lastY = window.scrollY;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[92vh] items-end overflow-hidden bg-ink"
    >
      <div className="absolute inset-0 z-0">
        <img
          ref={imgRef}
          src={heroImg}
          alt="Restoration response truck arriving at a luxury California home at blue hour"
          className="size-full object-cover animate-fade-in"
          style={{ transform: "translate3d(0, 0, 0) scale(1.12)" }}
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/40 to-transparent" />
        <div className="absolute -right-20 top-0 h-full w-1/2 bg-[radial-gradient(ellipse_at_top_right,oklch(0.86_0.09_82/0.18),transparent_60%)]" />
        <div className="bg-grain pointer-events-none absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-32 pb-20 lg:pb-28">
        <h1
          className="animate-fade-up font-serif text-[2.6rem] font-medium leading-[1.02] text-bone sm:text-6xl lg:text-[5.2rem]"
          style={{ animationDelay: "0.08s" }}
        >
          When disaster hits,
          <br />
          <span className="gold-shimmer italic">your recovery</span> starts here.
        </h1>

        <p
          className="animate-fade-up mt-7 max-w-xl text-lg leading-relaxed text-bone/70 lg:text-xl"
          style={{ animationDelay: "0.16s" }}
        >
          Emergency Restoration · Water · Fire · Mold · Sewage. A live specialist answers in
          seconds. A fully-equipped crew is at your door inside 60 minutes — 24/7/365.
        </p>

        <div
          className="animate-fade-up mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
          style={{ animationDelay: "0.24s" }}
        >
          <CallButton size="lg" />
          <ScheduleButton variant="outline" />
          <Link
            to="/contact"
            className="rounded-md border border-bone/25 px-7 py-4 text-center font-semibold text-bone transition-colors hover:bg-bone/10"
          >
            Free Estimate
          </Link>
        </div>

        <div
          className="animate-fade-up mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-bone/55"
          style={{ animationDelay: "0.36s" }}
        >
          <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
            <span className="text-gold">★★★★★</span> 5.0 · 400+ Reviews
          </span>
          <Sep />
          <span className="text-[11px] font-bold uppercase tracking-[0.18em]">IICRC Certified</span>
          <Sep />
          <span className="text-[11px] font-bold uppercase tracking-[0.18em]">EPA Lead-Safe</span>
          <Sep />
          <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
            Licensed & Insured
          </span>
        </div>
      </div>
    </section>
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
              <Counter to={s.n} format={s.format} />
              {s.suffix}
            </div>
            <div className="mt-3 text-[10px] font-bold uppercase tracking-[0.25em] text-bone/50">
              {s.l}
            </div>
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
function ServicesSection() {
  return (
    <section id="services" className="relative isolate overflow-hidden px-6 py-28 md:py-36">
      <div className="aurora-warm pointer-events-none absolute inset-0 -z-10">
        <div className="animate-aurora absolute inset-0" />
      </div>
      <Reveal className="relative mx-auto max-w-7xl">
        <div className="mb-20 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="reveal-item">
              <Eyebrow>Capabilities</Eyebrow>
            </div>
            <h2 className="mt-5 font-serif text-4xl leading-[1.05] text-ink md:text-6xl">
              <RevealHeading>
                Full-spectrum
                <br />
                <em className="italic gold-shimmer">emergency restoration.</em>
              </RevealHeading>
            </h2>
          </div>
          <p className="reveal-item max-w-md text-ink/55">
            Medical-grade cleanup and structural restoration for residential and commercial
            properties across LA and Ventura County — handled by a single accountable family-run
            firm.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.slice(0, 4).map((s, i) => (
            <div key={s.slug} className="reveal-item">
              <ServiceCard service={s} index={i} />
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {SECONDARY_SERVICES.map((n, i) => (
            <Link
              to="/services"
              key={n.name}
              className="group relative flex items-start justify-between gap-4 overflow-hidden rounded-lg border border-ink/10 bg-bone p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:bg-white hover:shadow-xl"
            >
              {/* top gold bar on hover */}
              <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-transparent via-gold to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              <div>
                <span className="font-mono text-[10px] font-bold text-ink/40">0{i + 5}</span>
                <h4 className="mt-1 font-serif text-lg text-ink">{n.name}</h4>
                <p className="mt-1 text-xs text-ink/50">{n.desc}</p>
              </div>
              <span className="grid size-8 shrink-0 place-items-center rounded-full border border-ink/10 text-gold transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink group-hover:rotate-[-45deg]">
                →
              </span>
            </Link>
          ))}
        </div>

        <div className="reveal-item mt-12 flex justify-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-bone"
          >
            View all services <span>→</span>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

/* ───────────────────────── Before / After ───────────────────────── */
function BeforeAfterSection() {
  return (
    <section
      id="beforeafter"
      className="relative isolate overflow-hidden bg-ink px-6 py-28 text-bone md:py-36"
    >
      <div className="bg-grain pointer-events-none absolute inset-0" />
      {/* Aurora dark backdrop */}
      <div className="aurora-ink pointer-events-none absolute inset-0">
        <div className="animate-aurora absolute inset-0" />
      </div>
      <Reveal className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div>
          <div className="reveal-item reveal-left">
            <Eyebrow>Proof of Restoration</Eyebrow>
          </div>
          <h2 className="mt-5 font-serif text-4xl leading-[1.05] md:text-6xl">
            <RevealHeading>
              From total loss
              <br />
              to <em className="italic gold-shimmer">total restoration.</em>
            </RevealHeading>
          </h2>
          <p className="reveal-item reveal-left mt-7 max-w-prose text-lg text-bone/60">
            We don't just clear the damage — we rebuild what mattered. Every project is documented
            for your adjuster and for your peace of mind. Drag the slider to see what five days of
            work can do.
          </p>

          <div className="reveal-item reveal-left mt-10 space-y-3">
            <CaseRow
              active
              title="Kitchen Main Line Burst — Calabasas"
              meta="Restored in 5 days · State Farm"
            />
            <CaseRow
              title="Electrical Fire Attic Recovery — Encino"
              meta="Restored in 14 days · Farmers"
            />
            <CaseRow title="Mold Remediation — Sherman Oaks" meta="Cleared in 8 days · Allstate" />
            <CaseRow title="Sewage Backup — Tarzana" meta="Restored in 3 days · Liberty Mutual" />
          </div>

          <div className="reveal-item reveal-left mt-10 grid grid-cols-3 gap-4">
            {[
              { n: "5", l: "Days Avg." },
              { n: "100%", l: "Insurance Filed" },
              { n: "1-Yr", l: "Workmanship Guarantee" },
            ].map((x) => (
              <div key={x.l} className="border-l border-gold/40 pl-3">
                <div className="font-serif text-2xl text-bone">{x.n}</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-bone/40">
                  {x.l}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal-item reveal-right">
          <BeforeAfter
            beforeSrc={beforeKitchen}
            afterSrc={afterKitchen}
            beforeAlt="Water-damaged kitchen before restoration"
            afterAlt="Restored modern kitchen"
          />
          <p className="mt-4 text-center text-[11px] font-bold uppercase tracking-[0.25em] text-bone/40">
            Drag to compare · Real project, real outcome
          </p>
        </div>
      </Reveal>
    </section>
  );
}

function CaseRow({ active, title, meta }: { active?: boolean; title: string; meta: string }) {
  return (
    <div
      className={`flex items-start gap-4 border-l-2 p-4 transition-all ${
        active ? "border-gold bg-bone/[0.04]" : "border-bone/10 opacity-60 hover:opacity-100"
      }`}
    >
      <span
        className={`mt-1 size-2 rounded-full ${active ? "bg-gold animate-dot" : "bg-bone/20"}`}
      />
      <div>
        <h4 className="font-semibold text-bone">{title}</h4>
        <p className="text-xs italic text-bone/40">{meta}</p>
      </div>
    </div>
  );
}

/* ───────────────────────── Anatomy of a Response (sticky-scroll story) ───────────────────────── */
const CHAPTERS = [
  {
    time: "12:47 AM",
    title: "The call comes in.",
    body: "Sarah's voice was steady but tight — a main line had burst upstairs and water was already past the kitchen baseboards. Our live specialist picked up on the second ring. The crew was on the road inside three minutes.",
    img: "https://images.unsplash.com/photo-1730860754375-4d028b91171c?w=1600&q=80&auto=format&fit=crop",
  },
  {
    time: "01:34 AM",
    title: "Crew arrives. Water at two inches.",
    body: "Forty-seven minutes through Topanga in the middle of the night. The family was awake and pacing. We don't show up in a panic — we show up with a plan, a moisture meter in one hand and an extraction wand in the other.",
    img: "https://images.unsplash.com/photo-1752643720270-68796fe5f020?w=1600&q=80&auto=format&fit=crop",
  },
  {
    time: "Day 1",
    title: "Industrial drying begins.",
    body: "Twenty-two air movers. Four dehumidifiers. Thermal imaging on every wall. We mapped moisture down to the studs and started pulling water out of materials most crews would have torn out the next morning.",
    img: "https://images.unsplash.com/photo-1726153010445-dbee503a2cae?w=1600&q=80&auto=format&fit=crop",
  },
  {
    time: "Day 5",
    title: "Demo + rebuild scope finalized.",
    body: "Insurance signed off in ninety-six hours — because our documentation arrived on the adjuster's desk fully built. Cabinets ordered. Crew scheduled. The family slept in their own home the entire time.",
    img: "https://images.unsplash.com/photo-1768321916980-7396c5407254?w=1600&q=80&auto=format&fit=crop",
  },
  {
    time: "Day 12",
    title: "Welcome home.",
    body: "New cabinets. New flooring. The smell of fresh paint instead of damp drywall. A final walkthrough, a one-year workmanship guarantee in writing — and a family that doesn't have to think about it again.",
    img: "https://images.unsplash.com/photo-1639405069836-f82aa6dcb900?w=1600&q=80&auto=format&fit=crop",
  },
];

function AnatomyOfResponse() {
  const [active, setActive] = useState(0);
  const chapterRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.idx);
            if (!Number.isNaN(idx)) setActive(idx);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    chapterRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative isolate overflow-clip bg-ink text-bone">
      <div className="bg-grain pointer-events-none absolute inset-0" />
      <div className="aurora-ink pointer-events-none absolute inset-0 -z-10">
        <div className="animate-aurora absolute inset-0" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-12 md:pt-36">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <div className="reveal-item">
              <Eyebrow tone="gold">Anatomy of a Response</Eyebrow>
            </div>
            <h2 className="mt-5 font-serif text-4xl leading-[1.05] md:text-6xl">
              <RevealHeading>
                One job,
                <br />
                <em className="italic gold-shimmer">told minute by minute.</em>
              </RevealHeading>
            </h2>
            <p className="reveal-item mt-7 text-bone/60">
              A real water-damage call from Calabasas — twelve days, told the way our crew lived it.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 pb-28 md:pb-36 lg:grid-cols-12 lg:gap-16">
        {/* Sticky image stage — desktop only */}
        <div className="hidden lg:order-last lg:col-span-5 lg:block">
          <div className="sticky top-[12vh]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-bone/10 shadow-2xl">
              {CHAPTERS.map((c, i) => (
                <img
                  key={c.time}
                  src={c.img}
                  alt={c.title}
                  className={`absolute inset-0 size-full object-cover transition-all duration-1000 ease-out ${
                    i === active ? "opacity-100 scale-100" : "opacity-0 scale-105"
                  }`}
                />
              ))}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
              <div className="absolute inset-x-5 bottom-5 flex items-center justify-between">
                <span className="font-mono text-xs font-bold tracking-[0.3em] text-gold">
                  {CHAPTERS[active].time}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-bone/60">
                  {String(active + 1).padStart(2, "0")} / {String(CHAPTERS.length).padStart(2, "0")}
                </span>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <div className="relative h-px flex-1 overflow-hidden bg-bone/15">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold via-gold-soft to-gold transition-all duration-700 ease-out"
                  style={{ width: `${((active + 1) / CHAPTERS.length) * 100}%` }}
                />
              </div>
              <span className="font-mono text-[10px] font-bold tracking-widest text-bone/40">
                {active + 1}/{CHAPTERS.length}
              </span>
            </div>
          </div>
        </div>

        {/* Chapters */}
        <ol className="lg:col-span-7">
          {CHAPTERS.map((c, i) => (
            <li
              key={c.time}
              ref={(el) => {
                chapterRefs.current[i] = el;
              }}
              data-idx={i}
              className="flex min-h-[70vh] flex-col justify-center py-8 first:pt-0 lg:min-h-[85vh]"
            >
              <img
                src={c.img}
                alt={c.title}
                loading="lazy"
                className="mb-8 aspect-[4/5] w-full rounded-lg object-cover shadow-2xl lg:hidden"
              />
              <div
                className={`transition-opacity duration-700 ${
                  i === active ? "opacity-100" : "lg:opacity-30"
                }`}
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs font-bold tracking-[0.3em] text-gold">
                    {c.time}
                  </span>
                  <span className="h-px flex-1 bg-bone/10" />
                </div>
                <h3 className="mt-5 font-serif text-3xl leading-[1.05] md:text-5xl">{c.title}</h3>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-bone/70">{c.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────────────────────── Process — 6 steps ───────────────────────── */
const STEPS = [
  {
    n: "01",
    t: "Call us",
    d: "A live emergency specialist answers in under 20 seconds. No bots, no answering service — calm guidance from the first ring.",
  },
  {
    n: "02",
    t: "Rapid dispatch",
    d: "Our nearest fully-equipped crew is on the road within minutes, heading straight to your address.",
  },
  {
    n: "03",
    t: "Damage assessment",
    d: "Infrared moisture mapping, photo logs, and a full damage inventory — built for your insurance claim from minute one.",
  },
  {
    n: "04",
    t: "Insurance handling",
    d: "We file documentation, talk to your adjuster directly, and bill insurance directly so you typically only pay your deductible.",
  },
  {
    n: "05",
    t: "Full restoration",
    d: "Drying, demo, cleaning and rebuild — with daily photo updates so you always know exactly where things stand.",
  },
  {
    n: "06",
    t: "Welcome home",
    d: "Final walkthrough, clearance testing where required, and a 1-year workmanship guarantee in writing.",
  },
];

function Process() {
  return (
    <section id="process" className="relative isolate overflow-hidden px-6 py-28 md:py-36">
      {/* Aurora gradient backdrop */}
      <div className="aurora-warm pointer-events-none absolute inset-0 -z-10">
        <div className="animate-aurora absolute inset-0" />
      </div>
      {/* Decorative top accent */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <Reveal className="mx-auto max-w-5xl">
        <div className="mb-20 text-center">
          <div className="reveal-item">
            <Eyebrow>How It Works</Eyebrow>
          </div>
          <h2 className="mt-5 font-serif text-4xl text-ink md:text-6xl">
            <RevealHeading>
              A calm path from <em className="italic gold-shimmer">crisis to home.</em>
            </RevealHeading>
          </h2>
          <p className="reveal-item mt-5 text-ink/55">
            Six steps. One accountable family-run team. Every step documented.
          </p>
        </div>

        <ol className="relative">
          {/* Animated drawing line */}
          <div className="timeline-line absolute left-[23px] top-0 bottom-0 w-px bg-gradient-to-b from-gold via-gold/40 to-transparent md:left-[39px]" />

          {STEPS.map((s, i) => (
            <li
              key={s.n}
              className="reveal-item relative grid grid-cols-[auto_1fr] gap-6 pb-12 last:pb-0 md:gap-10"
            >
              <div className="relative z-10 flex flex-col items-center">
                {/* Glow halo */}
                <span className="absolute inset-0 size-12 rounded-full bg-gold/0 blur-xl transition-all duration-700 md:size-20 [li:hover_&]:bg-gold/30" />
                <div className="group/step relative grid size-12 place-items-center rounded-full border border-ink/15 bg-bone font-mono text-xs font-bold text-ink shadow-md transition-all duration-500 hover:scale-110 hover:border-gold hover:bg-gold hover:text-ink md:size-20 md:text-base">
                  <span className="md:text-base">{s.n}</span>
                  {/* Pulsing ring on first step (live emphasis) */}
                  {i === 0 ? (
                    <span className="absolute inset-0 rounded-full ring-2 ring-gold animate-glow-pulse" />
                  ) : null}
                </div>
              </div>
              <div className="pb-2 pt-1 md:pt-5">
                <h3 className="font-serif text-2xl text-ink transition-colors hover:text-gold md:text-3xl">
                  {s.t}
                </h3>
                <p className="mt-2 max-w-prose text-ink/60">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}

/* ───────────────────────── Insurance ───────────────────────── */
function Insurance() {
  return (
    <section
      id="insurance"
      className="relative overflow-hidden border-y border-ink/5 bg-warm px-6 py-28 md:py-32"
    >
      {/* Decorative top accent */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      {/* Aurora backdrop */}
      <div className="aurora-warm pointer-events-none absolute inset-0 -z-10">
        <div className="animate-aurora absolute inset-0" />
      </div>

      <Reveal className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="reveal-item">
            <Eyebrow>Insurance Concierge</Eyebrow>
          </div>
          <h2 className="mt-5 font-serif text-4xl text-ink md:text-6xl">
            <RevealHeading>
              Insurance companies
              <br />
              <em className="italic gold-shimmer">we work with.</em>
            </RevealHeading>
          </h2>
          <div className="reveal-item mx-auto mt-6 h-px w-16 bg-gold" />
          <p className="reveal-item mt-7 text-ink/60">
            We work directly with 12+ major carriers — filing documentation, talking to adjusters,
            and billing directly so you typically only pay your deductible.
          </p>
        </div>

        {/* Premium logo grid (replaces text ticker) */}
        <div className="reveal-item reveal-scale">
          <CarrierGrid />
        </div>

        <p className="reveal-item mx-auto mt-6 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-ink/40">
          Don't see your carrier? Call us — we work with every major insurer.
        </p>

        {/* Process step cards — premium hover */}
        <div className="reveal-item mx-auto mt-20 grid max-w-5xl gap-5 md:grid-cols-3">
          {[
            {
              n: "01",
              t: "Document",
              d: "Photos, moisture readings, full inventory — built for your adjuster.",
            },
            {
              n: "02",
              t: "File",
              d: "We talk to your adjuster directly so you don't have to negotiate.",
            },
            {
              n: "03",
              t: "Bill",
              d: "Direct insurance billing — you typically only pay your deductible.*",
            },
          ].map((x) => (
            <div
              key={x.n}
              className="group relative overflow-hidden rounded-lg border border-ink/10 bg-bone p-8 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:bg-white hover:shadow-xl"
            >
              {/* Top accent line */}
              <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-transparent via-gold to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold tracking-widest text-emergency">
                  STEP {x.n}
                </span>
                <span className="grid size-9 place-items-center rounded-full border border-ink/10 font-serif text-sm text-ink/60 transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                  {x.n}
                </span>
              </div>
              <h4 className="mt-5 font-serif text-2xl text-ink">{x.t}</h4>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="reveal-item mx-auto mt-4 max-w-4xl text-center text-[10px] uppercase tracking-widest text-ink/40">
          *Subject to claim approval and policy coverage.
        </p>
      </Reveal>
    </section>
  );
}

/* ───────────────────────── Why Us ───────────────────────── */
const WHY = [
  { ic: "⚡", t: "60-Minute Response", d: "Guaranteed in writing. Most arrivals under 45 minutes." },
  { ic: "✦", t: "Family-Owned, 25+ Years", d: "Locally rooted in the San Fernando Valley since 1999." },
  { ic: "◈", t: "IICRC Certified Crews", d: "Medical-grade standards, fully licensed and bonded." },
  { ic: "✓", t: "Insurance Paperwork", d: "We file the claim and bill direct. You stay calm." },
  { ic: "❋", t: "Pet-Friendly Teams", d: "We protect your pets like our own." },
  { ic: "◉", t: "Daily Photo Updates", d: "Always know what's happening in your home." },
  { ic: "★", t: "1-Year Workmanship", d: "Written guarantee on every restoration." },
  { ic: "◆", t: "Latest Equipment", d: "Infrared, HEPA, thermal fogging, structural drying." },
];

function WhyUs() {
  return (
    <section id="about" className="relative isolate overflow-hidden px-6 py-28 md:py-36">
      <div className="aurora-warm pointer-events-none absolute inset-0 -z-10">
        <div className="animate-aurora absolute inset-0" />
      </div>
      <Reveal className="relative mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="reveal-item">
              <Eyebrow>Why First to Respond</Eyebrow>
            </div>
            <h2 className="mt-5 font-serif text-4xl text-ink md:text-6xl">
              <RevealHeading>
                The <em className="italic gold-shimmer">concierge-grade</em> brand the Valley trusts
                at 2 AM.
              </RevealHeading>
            </h2>
          </div>
          <p className="reveal-item max-w-sm text-ink/55">
            Eight reasons families and property managers across LA call us first — and refer us to
            their neighbors.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w, i) => (
            <div
              key={w.t}
              className="reveal-item group relative overflow-hidden rounded-lg border border-ink/10 bg-bone p-7 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/40 hover:bg-white hover:shadow-xl"
            >
              {/* Top gold bar on hover */}
              <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-transparent via-gold to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              {/* Corner glow */}
              <span className="pointer-events-none absolute -top-12 -right-12 size-32 rounded-full bg-gold/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-full border border-ink/10 bg-warm font-serif text-xl text-gold transition-all duration-500 group-hover:rotate-12 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                  {w.ic}
                </span>
                <span className="font-mono text-[10px] font-bold tracking-widest text-emergency">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-5 font-serif text-xl text-ink">{w.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{w.d}</p>
            </div>
          ))}
        </div>
        <div className="reveal-item mt-10 flex justify-center">
          <Link
            to="/about"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-bone"
          >
            More about us <span>→</span>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

/* ───────────────────────── Team ───────────────────────── */
function Team() {
  return (
    <section className="relative isolate overflow-hidden bg-warm px-6 py-28 md:py-36">
      <div className="aurora-warm pointer-events-none absolute inset-0 -z-10">
        <div className="animate-aurora absolute inset-0" />
      </div>
      <Reveal className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div className="reveal-item reveal-left relative">
          <img
            src={teamDoc}
            alt="The First to Respond Restoration crew"
            className="w-full rounded-md object-cover shadow-2xl ring-1 ring-ink/10 transition-transform duration-700 hover:scale-[1.02]"
            width={1600}
            height={1200}
            loading="lazy"
          />
          <div className="absolute -bottom-6 -right-6 hidden bg-ink px-7 py-5 text-bone shadow-xl md:block">
            <div className="font-serif text-3xl font-medium gold-shimmer">★ 5.0</div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-bone/60">
              400+ Google Reviews
            </div>
          </div>
          <div className="absolute -top-4 -left-4 hidden rounded-full bg-gold px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-ink shadow-lg md:block animate-glow-pulse">
            Family-Owned · Est. 1999
          </div>
        </div>
        <div>
          <div className="reveal-item reveal-right">
            <Eyebrow>Meet the Crews</Eyebrow>
          </div>
          <h2 className="mt-5 font-serif text-4xl text-ink md:text-6xl">
            <RevealHeading>
              Real crews. Real homes.
              <br />
              <em className="italic gold-shimmer">Real outcomes.</em>
            </RevealHeading>
          </h2>
          <p className="reveal-item reveal-right mt-7 text-lg leading-relaxed text-ink/70">
            We're a family-operated team of IICRC-certified technicians who live in the
            neighborhoods we serve. When you call us, you reach the same people who will be standing
            in your driveway within the hour.
          </p>
          <blockquote className="reveal-item reveal-right mt-10 border-l-2 border-gold pl-6 font-serif text-xl italic text-ink/80">
            "They arrived within 40 minutes at 1 AM. By the time the sun was up, the water was gone
            and we knew exactly what came next. Concierge service in the middle of chaos."
            <footer className="mt-4 text-sm not-italic text-ink/50">
              — Sarah M., Calabasas · Google Review
            </footer>
          </blockquote>
          <div className="reveal-item reveal-right mt-10 flex flex-wrap gap-3">
            <a
              href={SITE.tel}
              className="rounded-md bg-ink px-7 py-4 font-semibold text-bone transition-colors hover:bg-charcoal"
            >
              Call our team
            </a>
            <Link
              to="/about"
              className="rounded-md border border-ink/20 px-7 py-4 font-semibold text-ink transition-colors hover:bg-ink/5"
            >
              Learn more about us
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ───────────────────────── Testimonials ───────────────────────── */
function Testimonials() {
  const featured = REVIEWS.slice(0, 4);
  return (
    <section id="reviews" className="relative isolate overflow-hidden bg-bone px-6 py-28 md:py-36">
      <div className="aurora-warm pointer-events-none absolute inset-0 -z-10">
        <div className="animate-aurora absolute inset-0" />
      </div>
      <Reveal className="relative mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="reveal-item">
              <Eyebrow>What homeowners say</Eyebrow>
            </div>
            <h2 className="mt-5 font-serif text-4xl text-ink md:text-6xl">
              <RevealHeading>
                <em className="italic gold-shimmer">5.0</em> across 400+ reviews.
              </RevealHeading>
            </h2>
          </div>
          <div className="reveal-item flex items-center gap-4">
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-gold text-xl">★★★★★</span>
                <span className="font-bold">5.0</span>
              </div>
              <span className="text-xs text-ink/50">Google · Yelp · BBB A+</span>
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {featured.map((r, i) => (
            <figure
              key={i}
              className="reveal-item group relative overflow-hidden rounded-lg border border-ink/10 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-2xl md:p-10"
            >
              {/* Top gold bar on hover */}
              <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-transparent via-gold to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              {/* Corner glow */}
              <span className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-gold/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute -top-4 left-8 font-serif text-7xl leading-none text-gold/60 transition-all duration-500 group-hover:text-gold group-hover:scale-110">
                "
              </span>
              <div className="text-gold">★★★★★</div>
              <blockquote className="mt-4 font-serif text-xl leading-snug text-ink md:text-2xl">
                {r.q}
              </blockquote>
              <figcaption className="mt-6 flex items-center justify-between border-t border-ink/5 pt-5 text-sm">
                <div>
                  <div className="font-semibold text-ink">{r.n}</div>
                  <div className="text-ink/50">{r.c}</div>
                </div>
                <span className="rounded-full border border-ink/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-ink/40 transition-colors group-hover:border-gold/40 group-hover:text-ink">
                  Verified · {r.source ?? "Google"}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="reveal-item mt-12 flex justify-center">
          <Link
            to="/testimonials"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-bone"
          >
            See all testimonials <span>→</span>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

/* ───────────────────────── Service Areas ───────────────────────── */
function ServiceAreas() {
  const [hover, setHover] = useState<string | null>(null);
  return (
    <section className="relative isolate overflow-hidden border-y border-ink/5 bg-warm px-6 py-28 md:py-32">
      {/* Aurora backdrop */}
      <div className="aurora-warm pointer-events-none absolute inset-0 -z-10">
        <div className="animate-aurora absolute inset-0" />
      </div>

      <Reveal className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="reveal-item">
            <Eyebrow>Service Areas</Eyebrow>
          </div>
          <h2 className="mt-5 font-serif text-4xl text-ink md:text-6xl">
            <RevealHeading>
              Serving the <em className="italic gold-shimmer">Valley</em> &amp; beyond.
            </RevealHeading>
          </h2>
          <p className="reveal-item mt-4 text-ink/55">
            San Fernando Valley · Los Angeles · Ventura County · 25+ cities · 24/7/365
          </p>
        </div>

        <div className="reveal-item">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {CITIES.map((c, i) => (
              <Link
                key={c}
                to="/contact"
                onMouseEnter={() => setHover(c)}
                onMouseLeave={() => setHover(null)}
                className="group relative overflow-hidden rounded-md border border-ink/10 bg-bone/70 px-4 py-3 text-sm text-ink/70 shadow-sm transition-all duration-500 hover:-translate-y-0.5 hover:border-gold/40 hover:bg-white hover:text-ink hover:shadow-md"
                style={{ animationDelay: `${(i % 5) * 60}ms` }}
              >
                {/* Top accent line on hover */}
                <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-transparent via-gold to-transparent transition-transform duration-500 group-hover:scale-x-100" />
                <span className="flex items-center gap-2.5">
                  <span
                    className={`size-1.5 shrink-0 rounded-full transition-all duration-500 ${
                      hover === c
                        ? "bg-emergency animate-dot"
                        : "bg-ink/15 group-hover:bg-gold group-hover:scale-150"
                    }`}
                  />
                  <span className="transition-transform duration-500 group-hover:translate-x-0.5">
                    {c}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="reveal-item mt-10 text-center text-xs text-ink/40">
          Don't see your city?{" "}
          <a href={SITE.tel} className="font-semibold text-ink underline-offset-4 hover:underline">
            Call us
          </a>{" "}
          — we likely cover it.
        </div>
      </Reveal>
    </section>
  );
}

/* ───────────────────────── FAQ preview ───────────────────────── */
function HomeFAQ() {
  const top = FAQS.slice(0, 5);
  return (
    <section className="relative isolate overflow-hidden px-6 py-28 md:py-36">
      <div className="aurora-warm pointer-events-none absolute inset-0 -z-10">
        <div className="animate-aurora absolute inset-0" />
      </div>
      <Reveal className="relative mx-auto max-w-4xl">
        <div className="mb-14 text-center">
          <div className="reveal-item">
            <Eyebrow>FAQ</Eyebrow>
          </div>
          <h2 className="mt-5 font-serif text-4xl text-ink md:text-6xl">
            <RevealHeading>
              Answers, <em className="italic gold-shimmer">before</em> you call.
            </RevealHeading>
          </h2>
          <p className="reveal-item mt-5 text-ink/55">
            The questions homeowners ask us most often at 2 AM.
          </p>
        </div>
        <div className="reveal-item">
          <FAQList items={top} />
        </div>
        <div className="reveal-item mt-10 flex justify-center">
          <Link
            to="/faq"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-bone"
          >
            Read all FAQs <span>→</span>
          </Link>
        </div>

        {/* keep TrustBadges export referenced to prevent tree-shaking surprises */}
        <span className="hidden">
          <TrustBadges />
        </span>
      </Reveal>
    </section>
  );
}
