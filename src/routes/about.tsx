import { createFileRoute, Link } from "@tanstack/react-router";
import teamDoc from "@/assets/team_photo.webp";
import teamImg from "@/assets/team.jpg";
import { SiteLayout } from "@/components/site/SiteLayout";
import {
  Eyebrow,
  PageHero,
  CallButton,
  ScheduleButton,
  SectionCTA,
} from "@/components/site/Primitives";
import { SITE } from "@/lib/site";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Family-Run Emergency Restoration in LA & SF Valley" },
      {
        name: "description",
        content:
          "25+ years of family-run emergency restoration in Los Angeles & the San Fernando Valley. IICRC certified, insurance-savvy, and trusted at 2 AM.",
      },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  {
    n: "01",
    t: "Show up first.",
    d: "Speed isn't a marketing line — it's how we save your home from secondary damage. Average 47-minute arrival, 60-minute guarantee in writing.",
  },
  {
    n: "02",
    t: "Answer like a human.",
    d: "No bots, no answering service. A live emergency specialist who's lived this work picks up in under 20 seconds.",
  },
  {
    n: "03",
    t: "Document everything.",
    d: "Photos, moisture readings, inventory. Every claim arrives at your adjuster's desk fully built — so it gets approved fast.",
  },
  {
    n: "04",
    t: "One accountable team.",
    d: "Mitigation, demo, and rebuild — all in-house. No subcontractor finger-pointing when something needs to be fixed.",
  },
  {
    n: "05",
    t: "Protect what matters.",
    d: "Pets, heirlooms, electronics, kids' rooms. We walk in like guests in your home, not a demolition crew.",
  },
  {
    n: "06",
    t: "Stand behind the work.",
    d: "1-year workmanship guarantee in writing. We come back — quickly — if anything we did fails.",
  },
];

const TIMELINE = [
  {
    year: "1999",
    title: "Founded in the San Fernando Valley.",
    body: "Started as a two-person mitigation crew working out of a Reseda shop. The first 100 jobs were all referrals from neighbors.",
  },
  {
    year: "2006",
    title: "Earned IICRC firm certification.",
    body: "Became a fully IICRC-certified restoration firm and built our first dedicated structural drying fleet.",
  },
  {
    year: "2012",
    title: "Expanded into rebuild & reconstruction.",
    body: "Most clients didn't want to manage a second contractor. We built an in-house rebuild team so every project ends with a finished home, not a stripped one.",
  },
  {
    year: "2018",
    title: "Insurance concierge program launched.",
    body: "We started filing claims and talking to adjusters on behalf of clients. Today we work directly with 12+ major carriers.",
  },
  {
    year: "2024",
    title: "10,000 homes restored.",
    body: "Crossed 10,000 completed projects across Los Angeles, the San Fernando Valley, and Ventura County — still family-run, still answering the phone at 2 AM.",
  },
];

const CERTS = [
  { l: "IICRC Certified Firm", v: SITE.iicrc },
  { l: "California Contractor License", v: SITE.license },
  { l: "EPA Lead-Safe Certified", v: "Renovation, Repair & Painting" },
  { l: "OSHA Compliant", v: "Hazard & PPE protocols" },
  { l: "Insurance Coverage", v: "$2M GL + WC + Auto" },
  { l: "BBB A+ Rating", v: "Accredited since 2008" },
];

function AboutPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About First to Respond"
        title="A family that's been showing up"
        highlight="for 25 years."
        description="Born in Reseda. Forged on 2 AM calls. We're a family-run emergency restoration company that treats your worst day like it's our own."
        bgImage="https://images.unsplash.com/photo-1761227447538-f4e1ec0a9df6?w=1920&q=80&auto=format&fit=crop"
        bgAlt="Restoration crew in safety vests on site"
      >
        <div className="flex flex-col items-stretch gap-3 sm:flex-row">
          <CallButton size="md" />
          <ScheduleButton variant="outline" />
        </div>
      </PageHero>

      {/* Story */}
      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div className="relative">
            <img
              src={teamDoc}
              alt="Our restoration crew"
              className="w-full rounded-md object-cover shadow-2xl ring-1 ring-ink/10"
              width={1600}
              height={1200}
              loading="lazy"
            />
            <div className="absolute -bottom-6 -right-6 hidden bg-ink px-7 py-5 text-bone shadow-xl md:block">
              <div className="font-serif text-3xl font-medium gold-shimmer">25+ Yrs</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-bone/60">
                Family-Owned
              </div>
            </div>
          </div>
          <div>
            <Eyebrow>Our Story</Eyebrow>
            <h2 className="mt-5 font-serif text-4xl text-ink md:text-5xl">
              We started this company because we got the call no one wants — and the wrong people
              showed up.
            </h2>
            <div className="mt-7 space-y-5 text-lg leading-relaxed text-ink/70">
              <p>
                In 1999, our founder's family suffered a kitchen flood that destroyed half the first
                floor of their home. The "restoration" crew that arrived was rude, careless, and
                gone by week three — leaving an unfinished mess, a denied insurance claim, and a
                family that had to start over.
              </p>
              <p>
                He spent the next year learning the industry from the inside, getting certified, and
                rebuilding what was lost. Then he started a company built on a single principle:{" "}
                <strong className="font-semibold text-ink">
                  treat every house like it was your mother's.
                </strong>
              </p>
              <p>
                Twenty-five years and ten thousand homes later, we still answer our own phones.
                Still document every project daily. Still hire crews from the neighborhoods we
                serve. And still pick up at 2 AM — because that's when it counts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative isolate overflow-hidden bg-warm px-6 py-24 md:py-32">
        <div className="aurora-warm pointer-events-none absolute inset-0 -z-10">
          <div className="animate-aurora absolute inset-0" />
        </div>
        <Reveal className="relative mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <div className="reveal-item">
              <Eyebrow>Our Values</Eyebrow>
            </div>
            <h2 className="reveal-item mt-5 font-serif text-4xl text-ink md:text-6xl">
              Six things we don't compromise on.
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v) => (
              <div
                key={v.n}
                className="reveal-item group relative overflow-hidden rounded-lg border border-ink/10 bg-bone p-8 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/40 hover:bg-white hover:shadow-xl"
              >
                {/* Top gold bar on hover */}
                <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-transparent via-gold to-transparent transition-transform duration-500 group-hover:scale-x-100" />
                {/* Corner glow */}
                <span className="pointer-events-none absolute -top-12 -right-12 size-32 rounded-full bg-gold/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <span className="font-mono text-[10px] font-bold tracking-widest text-emergency">
                  {v.n}
                </span>
                <h3 className="mt-4 font-serif text-xl text-ink">{v.t}</h3>
                <p className="mt-2 text-sm text-ink/60">{v.d}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Timeline */}
      <section className="relative isolate overflow-hidden px-6 py-24 md:py-32">
        <div className="aurora-warm pointer-events-none absolute inset-0 -z-10">
          <div className="animate-aurora absolute inset-0" />
        </div>
        <Reveal className="relative mx-auto max-w-5xl">
          <div className="mb-16 text-center">
            <div className="reveal-item">
              <Eyebrow>Our Journey</Eyebrow>
            </div>
            <h2 className="reveal-item mt-5 font-serif text-4xl text-ink md:text-6xl">
              25 years of <em className="italic gold-shimmer">showing up.</em>
            </h2>
          </div>
          <ol className="relative">
            <div className="timeline-line absolute left-[23px] top-2 bottom-2 w-px bg-gradient-to-b from-gold via-gold/40 to-transparent md:left-[39px]" />
            {TIMELINE.map((t, i) => (
              <li
                key={t.year}
                className="reveal-item relative grid grid-cols-[auto_1fr] gap-6 pb-12 last:pb-0 md:gap-10"
              >
                <div className="relative z-10 flex flex-col items-center">
                  <div className="group/year relative grid size-12 place-items-center rounded-full border border-ink/15 bg-bone font-mono text-xs font-bold text-ink shadow-md transition-all duration-500 hover:scale-110 hover:border-gold hover:bg-gold hover:text-ink md:size-20 md:text-sm">
                    {t.year}
                    {i === TIMELINE.length - 1 ? (
                      <span className="absolute inset-0 rounded-full ring-2 ring-gold animate-glow-pulse" />
                    ) : null}
                  </div>
                </div>
                <div className="pt-1 md:pt-5">
                  <h3 className="font-serif text-2xl text-ink transition-colors hover:text-gold md:text-3xl">
                    {t.title}
                  </h3>
                  <p className="mt-2 max-w-prose text-ink/60">{t.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* Team */}
      <section className="bg-ink px-6 py-24 text-bone md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <Eyebrow tone="gold">The Team</Eyebrow>
            <h2 className="mt-5 font-serif text-4xl md:text-6xl">
              IICRC-certified technicians who live{" "}
              <em className="italic gold-shimmer">where they work.</em>
            </h2>
            <p className="mt-7 max-w-prose text-lg leading-relaxed text-bone/70">
              Our crews aren't a roster of subcontractors. They're full-time employees who train
              continuously and live in the neighborhoods they serve. That's why your damage matters
              to them — it could be their neighbor's house next.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3">
              {[
                { n: "40+", l: "Full-time technicians" },
                { n: "100%", l: "IICRC certified" },
                { n: "12+", l: "Service trucks" },
                { n: "24/7", l: "Live dispatch" },
                { n: "47 min", l: "Avg. response" },
                { n: "1-Yr", l: "Workmanship guarantee" },
              ].map((s) => (
                <div key={s.l} className="border-l border-gold/40 pl-3">
                  <div className="font-serif text-2xl text-bone md:text-3xl">{s.n}</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-bone/40">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src={teamImg}
              alt="The First to Respond Restoration team"
              className="w-full rounded-md object-cover shadow-2xl ring-1 ring-bone/10"
              width={1600}
              height={1200}
              loading="lazy"
            />
            <div className="absolute -top-4 -left-4 hidden rounded-full bg-gold px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-ink shadow-lg md:block">
              Family-Owned · Est. 1999
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="relative isolate overflow-hidden bg-warm px-6 py-24 md:py-32">
        <div className="aurora-warm pointer-events-none absolute inset-0 -z-10">
          <div className="animate-aurora absolute inset-0" />
        </div>
        <Reveal className="relative mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <div className="reveal-item">
              <Eyebrow>Trust & Credentials</Eyebrow>
            </div>
            <h2 className="reveal-item mt-5 font-serif text-4xl text-ink md:text-6xl">
              Licensed. Certified. <em className="italic gold-shimmer">Insured.</em>
            </h2>
            <p className="reveal-item mt-5 text-ink/55">
              Documentation available on request. Ask us at the start of any project — most clients
              never have to.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CERTS.map((c) => (
              <div
                key={c.l}
                className="reveal-item group relative overflow-hidden rounded-lg border border-ink/10 bg-bone p-8 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/40 hover:bg-white hover:shadow-xl"
              >
                <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-transparent via-gold to-transparent transition-transform duration-500 group-hover:scale-x-100" />
                <span className="pointer-events-none absolute -top-12 -right-12 size-32 rounded-full bg-gold/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-emergency">
                  Verified
                </span>
                <h3 className="mt-3 font-serif text-xl text-ink">{c.l}</h3>
                <p className="mt-1 text-sm text-ink/55">{c.v}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Internal nav */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-px overflow-hidden rounded-md bg-ink/10 ring-1 ring-ink/10 md:grid-cols-3">
            {[
              {
                t: "Our Services",
                d: "Water, fire, mold, sewage, storm, commercial.",
                to: "/services" as const,
              },
              {
                t: "Testimonials",
                d: "5.0 stars across 400+ verified reviews.",
                to: "/testimonials" as const,
              },
              { t: "FAQ", d: "Insurance, timing, process — answered.", to: "/faq" as const },
            ].map((c) => (
              <Link
                key={c.t}
                to={c.to}
                className="group flex items-center justify-between gap-4 bg-bone p-8 transition-colors hover:bg-white"
              >
                <div>
                  <h3 className="font-serif text-xl text-ink">{c.t}</h3>
                  <p className="mt-1 text-sm text-ink/55">{c.d}</p>
                </div>
                <span className="text-gold transition-transform group-hover:translate-x-1">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SectionCTA
        title={
          <>
            Family-run restoration.
            <br />
            <em className="italic gold-shimmer">One call away.</em>
          </>
        }
        subtitle="The same family that founded this company in 1999 still answers the phone today."
      />
    </SiteLayout>
  );
}
