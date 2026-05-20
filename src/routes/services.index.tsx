import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import {
  Eyebrow,
  PageHero,
  CallButton,
  ScheduleButton,
  SectionCTA,
} from "@/components/site/Primitives";
import { FAQList } from "@/components/site/FAQList";
import { ServiceCard } from "@/components/site/ServiceCard";
import { Reveal } from "@/components/site/Reveal";
import { SERVICES, SECONDARY_SERVICES } from "@/data/services";
import { FAQS } from "@/data/faqs";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services — 24/7 Emergency Restoration | First to Respond" },
      {
        name: "description",
        content:
          "Water, fire, smoke, mold, sewage, storm, and commercial restoration. 24/7 emergency response across LA, the San Fernando Valley & Ventura County.",
      },
    ],
  }),
  component: ServicesIndexPage,
});

const PILLARS = [
  {
    t: "Medical-grade standards",
    d: "IICRC-certified protocols, hospital-grade disinfectants, and HEPA-filtered air. Your home, restored like a clean room.",
  },
  {
    t: "Insurance-built scopes",
    d: "Every scope is built to match your carrier's documentation requirements — claims get approved faster.",
  },
  {
    t: "Single accountable team",
    d: "Mitigation, demo, and rebuild all in-house. No subcontractor finger-pointing.",
  },
];

function ServicesIndexPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Our Services"
        title="Full-spectrum emergency restoration —"
        highlight="from minute one to move-back day."
        description="Whatever the damage, one accountable team handles mitigation, documentation, insurance coordination, and full reconstruction."
        bgImage="https://images.unsplash.com/photo-1735447814038-92e736f1c788?w=1920&q=80&auto=format&fit=crop"
        bgAlt="Restoration service van on a job site"
      >
        <div className="flex flex-col items-stretch gap-3 sm:flex-row">
          <CallButton size="md" />
          <ScheduleButton variant="outline" />
        </div>
      </PageHero>

      {/* Pillars */}
      <section className="relative isolate overflow-hidden border-b border-ink/5 bg-warm px-6 py-20">
        <div className="aurora-warm pointer-events-none absolute inset-0 -z-10">
          <div className="animate-aurora absolute inset-0" />
        </div>
        <Reveal className="relative mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <div
              key={p.t}
              className="reveal-item group relative overflow-hidden rounded-lg border border-ink/10 bg-bone p-8 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:bg-white hover:shadow-xl"
            >
              <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-transparent via-gold to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              <span className="font-mono text-[10px] font-bold tracking-widest text-emergency">
                0{i + 1}
              </span>
              <h3 className="mt-3 font-serif text-xl text-ink">{p.t}</h3>
              <p className="mt-2 text-sm text-ink/60">{p.d}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Primary services grid */}
      <section className="relative isolate overflow-hidden px-6 py-24 md:py-32">
        <div className="aurora-warm pointer-events-none absolute inset-0 -z-10">
          <div className="animate-aurora absolute inset-0" />
        </div>
        <Reveal className="relative mx-auto max-w-7xl">
          <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="reveal-item">
                <Eyebrow>Core Capabilities</Eyebrow>
              </div>
              <h2 className="reveal-item mt-5 font-serif text-4xl leading-[1.05] text-ink md:text-6xl">
                Six core services.
                <br />
                <em className="italic gold-shimmer">One accountable team.</em>
              </h2>
            </div>
            <p className="reveal-item max-w-md text-ink/55">
              Tap any service for our process, warning signs, FAQs, and a same-day estimate.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <div key={s.slug} className="reveal-item">
                <ServiceCard service={s} index={i} />
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Secondary services list */}
      <section className="relative isolate overflow-hidden bg-warm px-6 py-20">
        <div className="aurora-warm pointer-events-none absolute inset-0 -z-10">
          <div className="animate-aurora absolute inset-0" />
        </div>
        <Reveal className="relative mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <div className="reveal-item">
              <Eyebrow>Specialty</Eyebrow>
            </div>
            <h2 className="reveal-item mt-5 font-serif text-3xl text-ink md:text-5xl">
              And the smaller services that keep homes safe.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {SECONDARY_SERVICES.map((n, i) => (
              <Link
                to="/contact"
                key={n.name}
                className="reveal-item group relative flex items-start justify-between gap-4 overflow-hidden rounded-lg border border-ink/10 bg-bone p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:bg-white hover:shadow-xl"
              >
                <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-transparent via-gold to-transparent transition-transform duration-500 group-hover:scale-x-100" />
                <div>
                  <span className="font-mono text-[10px] font-bold text-ink/40">0{i + 5}</span>
                  <h4 className="mt-1 font-serif text-lg text-ink">{n.name}</h4>
                  <p className="mt-1 text-sm text-ink/55">{n.desc}</p>
                </div>
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-ink/10 text-gold transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink group-hover:rotate-[-45deg]">
                  →
                </span>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Why professional restoration matters */}
      <section className="bg-ink px-6 py-24 text-bone md:py-32">
        <div className="mx-auto grid max-w-7xl items-start gap-16 lg:grid-cols-2">
          <div>
            <Eyebrow tone="gold">Why It Matters</Eyebrow>
            <h2 className="mt-5 font-serif text-4xl md:text-6xl">
              The first 24 hours decide the next 24 weeks.
            </h2>
            <p className="mt-7 max-w-prose text-lg leading-relaxed text-bone/70">
              Untreated water damage colonizes mold in 24–48 hours. Soot bonds permanently to
              surfaces within days. Sewage exposure is a public-health hazard from minute one. The
              decision you make in the first hour of an event has more impact on the cost, timeline,
              and outcome than every decision after.
            </p>
            <p className="mt-5 max-w-prose text-lg leading-relaxed text-bone/70">
              We've built our entire operation around getting to your door — fully equipped, fully
              documented — before any of that damage cascades.
            </p>
          </div>
          <div className="grid gap-5">
            {[
              {
                t: "Hour 1: Stabilization",
                d: "Stop the water source, extract standing water, secure the structure. Damage stops multiplying.",
              },
              {
                t: "Day 1: Documentation",
                d: "Photos, moisture readings, inventoried losses — your claim gets built right.",
              },
              {
                t: "Days 2–5: Dry out",
                d: "Calibrated equipment removes moisture before mold becomes the next problem.",
              },
              {
                t: "Week 1+: Rebuild",
                d: "Drywall, paint, flooring — restored to pre-loss with one accountable team.",
              },
            ].map((step, i) => (
              <div
                key={step.t}
                className="rounded-md border border-bone/10 bg-bone/[0.03] p-6 transition-colors hover:bg-bone/[0.06]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold tracking-widest text-gold">
                    PHASE {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h4 className="mt-2 font-serif text-xl text-bone">{step.t}</h4>
                <p className="mt-1 text-sm text-bone/60">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-4xl">
          <div className="mb-14 text-center">
            <Eyebrow>Service FAQs</Eyebrow>
            <h2 className="mt-5 font-serif text-4xl text-ink md:text-6xl">
              Common questions, <em className="italic gold-shimmer">answered.</em>
            </h2>
          </div>
          <FAQList
            items={FAQS.filter((f) => f.category === "services" || f.category === "process").slice(
              0,
              6,
            )}
          />
          <div className="mt-10 flex justify-center">
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-bone"
            >
              View full FAQ <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      <SectionCTA
        title={
          <>
            Active emergency?
            <br />
            <em className="italic gold-shimmer">We're already moving.</em>
          </>
        }
        subtitle="60-minute response window. We dispatch the moment you hang up."
      />
    </SiteLayout>
  );
}
