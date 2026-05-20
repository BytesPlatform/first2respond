import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import {
  Eyebrow,
  PageHero,
  CallButton,
  ScheduleButton,
  SectionCTA,
} from "@/components/site/Primitives";
import { REVIEWS, type Testimonial } from "@/data/testimonials";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Testimonials — 5.0 Stars · 400+ Reviews | First to Respond" },
      {
        name: "description",
        content:
          "5.0 stars across 400+ verified reviews on Google, Yelp, and BBB. Read what Los Angeles homeowners say about working with First to Respond Restoration.",
      },
    ],
  }),
  component: TestimonialsPage,
});

const FILTERS = [
  "All",
  "Water Damage",
  "Fire & Smoke",
  "Mold Remediation",
  "Sewage Cleanup",
  "Storm Damage",
  "Commercial",
];

function TestimonialsPage() {
  const [filter, setFilter] = useState<string>("All");
  const filtered: Testimonial[] =
    filter === "All" ? REVIEWS : REVIEWS.filter((r) => r.service === filter);

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Testimonials"
        title="5.0 stars."
        highlight="400+ verified reviews."
        description="Real homeowners and business owners across LA, the San Fernando Valley, and Ventura County — sharing what restoration done right looks like."
        bgImage="https://images.unsplash.com/photo-1609220136736-443140cffec6?w=1920&q=80&auto=format&fit=crop"
        bgAlt="Father carrying child at home"
      >
        <div className="flex flex-col items-stretch gap-3 sm:flex-row">
          <CallButton size="md" />
          <ScheduleButton variant="outline" />
        </div>
      </PageHero>

      {/* Rating snapshot */}
      <section className="border-b border-ink/5 bg-warm px-6 py-12">
        <div className="mx-auto grid max-w-7xl gap-px overflow-hidden rounded-md bg-ink/10 ring-1 ring-ink/10 md:grid-cols-4">
          {[
            { n: "5.0", l: "Average Rating", sub: "Across all platforms" },
            { n: "400+", l: "Verified Reviews", sub: "Google · Yelp · BBB" },
            { n: "98%", l: "Recommendation Rate", sub: "Would refer to a friend" },
            { n: "A+", l: "BBB Rating", sub: "Accredited since 2008" },
          ].map((s) => (
            <div key={s.l} className="bg-bone p-8 text-center">
              <div className="font-serif text-4xl text-ink md:text-5xl">{s.n}</div>
              <div className="mt-2 text-[11px] font-bold uppercase tracking-widest text-emergency">
                {s.l}
              </div>
              <div className="mt-1 text-xs text-ink/50">{s.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Filters */}
      <section className="px-6 pt-16 md:pt-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] transition-colors ${
                  filter === f
                    ? "border-ink bg-ink text-bone"
                    : "border-ink/15 text-ink/70 hover:border-ink/30 hover:text-ink"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews grid */}
      <section className="relative isolate overflow-hidden px-6 py-12 md:py-16">
        <div className="aurora-warm pointer-events-none absolute inset-0 -z-10">
          <div className="animate-aurora absolute inset-0" />
        </div>
        <Reveal className="relative mx-auto max-w-7xl" key={filter}>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((r, i) => (
              <div key={i} className="reveal-item">
                <ReviewCard r={r} />
              </div>
            ))}
          </div>
          {filtered.length === 0 ? (
            <p className="mt-12 text-center text-ink/50">No reviews in this category yet.</p>
          ) : null}
        </Reveal>
      </section>

      {/* Video testimonial placeholder */}
      <section className="bg-ink px-6 py-24 text-bone md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <Eyebrow tone="gold">Video Testimonials</Eyebrow>
            <h2 className="mt-5 font-serif text-4xl md:text-6xl">
              Hear it directly from <em className="italic gold-shimmer">our homeowners.</em>
            </h2>
            <p className="mt-7 max-w-prose text-lg text-bone/65">
              Selected video walkthroughs of real restoration projects — from the moment of damage
              to the moment of move-back. New videos added regularly.
            </p>
            <div className="mt-8">
              <ScheduleButton variant="outline" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="group relative isolate aspect-video overflow-hidden rounded-md border border-bone/10 bg-bone/[0.04]"
              >
                <div className="absolute inset-0 grid place-items-center">
                  <span className="grid size-14 place-items-center rounded-full bg-gold/90 text-ink transition-transform group-hover:scale-110">
                    ▶
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 text-[10px] font-bold uppercase tracking-widest text-bone/60">
                  Coming soon
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="bg-warm px-6 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <Eyebrow>Verified Customer Trust</Eyebrow>
          <h2 className="mt-5 font-serif text-3xl text-ink md:text-5xl">
            We don't write our own reviews.{" "}
            <em className="italic gold-shimmer">Our customers do.</em>
          </h2>
          <p className="mt-4 text-ink/55">
            Every review on this page is verified — pulled from public Google, Yelp, and BBB
            profiles, or shared directly with permission.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-[11px] font-bold uppercase tracking-[0.2em] text-ink/55">
            <span>★★★★★ Google · 5.0</span>
            <span className="hidden h-3 w-px bg-ink/20 sm:block" />
            <span>★★★★★ Yelp · 5.0</span>
            <span className="hidden h-3 w-px bg-ink/20 sm:block" />
            <span>BBB A+ · Accredited 2008</span>
          </div>
          <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Link
              to="/contact"
              className="rounded-md bg-ink px-7 py-4 font-semibold text-bone transition-colors hover:bg-charcoal"
            >
              Become our next 5-star review
            </Link>
            <ScheduleButton variant="dark" />
          </div>
        </div>
      </section>

      <SectionCTA
        title={
          <>
            Ready to be our next <em className="italic gold-shimmer">5-star story?</em>
          </>
        }
        subtitle="One call. We handle the rest — including your insurance."
      />
    </SiteLayout>
  );
}

function ReviewCard({ r }: { r: Testimonial }) {
  return (
    <figure className="group relative flex h-full flex-col rounded-md border border-ink/10 bg-bone p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
      <span className="absolute -top-4 left-8 font-serif text-7xl leading-none text-gold/60">
        "
      </span>
      <div className="flex items-center justify-between">
        <div className="text-gold">★★★★★</div>
        <span className="rounded-full bg-ink/5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-ink/60">
          {r.source ?? "Google"}
        </span>
      </div>
      <blockquote className="mt-4 flex-1 font-serif text-lg leading-snug text-ink md:text-xl">
        {r.q}
      </blockquote>
      <figcaption className="mt-6 flex items-end justify-between border-t border-ink/5 pt-5">
        <div>
          <div className="font-semibold text-ink">{r.n}</div>
          <div className="text-sm text-ink/50">{r.c}</div>
          {r.service ? (
            <div className="mt-1 text-[10px] font-bold uppercase tracking-widest text-emergency">
              {r.service}
            </div>
          ) : null}
        </div>
        {r.date ? <div className="text-xs text-ink/40">{r.date}</div> : null}
      </figcaption>
    </figure>
  );
}
