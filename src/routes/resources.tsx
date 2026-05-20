import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import {
  Eyebrow,
  PageHero,
  CallButton,
  ScheduleButton,
  SectionCTA,
} from "@/components/site/Primitives";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources — Restoration & Insurance Guides | First to Respond" },
      {
        name: "description",
        content:
          "Free guides, emergency checklists, and insurance claim help for property damage events. Water, fire, mold, and storm — what to do in the first hour.",
      },
    ],
  }),
  component: ResourcesPage,
});

const EMERGENCY_CHECKLIST = [
  {
    n: "01",
    t: "Stop the source if safe.",
    d: "Shut the water main, kill the breaker, or evacuate. Don't enter standing water or a smoke-filled space.",
  },
  {
    n: "02",
    t: "Call us — before anyone else.",
    d: "60-minute response, fully documented from minute one — exactly what your insurance carrier wants.",
  },
  {
    n: "03",
    t: "Photograph everything.",
    d: "Wide shots, close-ups, every affected room. Photos matter more than memory in a claim.",
  },
  {
    n: "04",
    t: "Don't throw anything out.",
    d: "Even damaged items should be inventoried before disposal. Your adjuster will want to see them.",
  },
  {
    n: "05",
    t: "Track your expenses.",
    d: "Hotel, meals out, replacement essentials — Additional Living Expenses (ALE) is often covered.",
  },
  {
    n: "06",
    t: "Let us handle the carrier.",
    d: "We talk to your adjuster directly, with proper documentation. You don't have to negotiate.",
  },
];

import type { ServiceSlug } from "@/data/services";

type GuideCTA =
  | { to: "/contact"; slug?: undefined; label: string }
  | { to: "/services/$slug"; slug: ServiceSlug; label: string };

interface Guide {
  title: string;
  blurb: string;
  badge: string;
  points: string[];
  cta: GuideCTA;
}

const GUIDES: Guide[] = [
  {
    title: "Water Damage: First 24 Hours",
    blurb:
      "Burst pipe? Slab leak? Appliance overflow? Exactly what to do in the first hour to prevent mold and minimize the rebuild.",
    badge: "Water",
    points: [
      "Shut the water main before you touch anything else",
      "Lift, separate, prop — get fabric and wood up off the floor",
      "Don't run the HVAC — you'll spread moisture and contaminate ducts",
      "Document with photos before you start moving things",
    ],
    cta: { to: "/services/$slug", slug: "water-damage", label: "See water damage service" },
  },
  {
    title: "Fire & Smoke: What to Do (and Not Do)",
    blurb:
      "After the fire is out, the real damage starts. Soot bonds permanently within days. Here's the playbook before our crew arrives.",
    badge: "Fire",
    points: [
      "Don't touch soot with bare hands or rags — you'll smear it permanently",
      "Don't run the HVAC — smoke contaminates ductwork",
      "Don't try to wash walls yourself — wrong cleaner will set the stain",
      "Don't toss food until your adjuster sees it",
    ],
    cta: { to: "/services/$slug", slug: "fire-smoke", label: "See fire & smoke service" },
  },
  {
    title: "Mold Prevention 101",
    blurb:
      "Mold isn't a cleaning problem — it's a moisture problem. Stop the moisture and you stop the mold. Here's how.",
    badge: "Mold",
    points: [
      "Indoor humidity should stay 30–50% — get a $15 hygrometer",
      "Bathroom and kitchen fans need to vent outside, not into the attic",
      "Fix leaks immediately — every hour is colony growth",
      "Annual roof and grading inspection prevents 80% of intrusion",
    ],
    cta: { to: "/services/$slug", slug: "mold-remediation", label: "See mold service" },
  },
  {
    title: "Insurance Claim: A Plain-English Walkthrough",
    blurb:
      "What 'mitigation,' 'ALE,' 'deductible,' and 'depreciation' actually mean — and how to file a claim that gets approved fast.",
    badge: "Insurance",
    points: [
      "Always file within 24–48 hours — late filing is the #1 denial reason",
      "Mitigation is your responsibility under the policy — don't wait to dry out",
      "Ask about ALE (Additional Living Expenses) if you can't stay home",
      "Your adjuster is the insurer's employee — we work for you",
    ],
    cta: { to: "/contact", label: "Get free claim help" },
  },
  {
    title: "Storm Damage: Before, During, After",
    blurb:
      "California storms are getting harder. Here's what to do in the days before, hours during, and minutes after a major weather event.",
    badge: "Storm",
    points: [
      "Trim trees in the dry season — half of storm damage is from falling limbs",
      "Photograph your property annually — pre-loss documentation matters",
      "Don't go on the roof — call a professional for a tarp",
      "Sump pumps need backup power — power loss is when they're needed most",
    ],
    cta: { to: "/services/$slug", slug: "storm-damage", label: "See storm service" },
  },
  {
    title: "Sewage Backup: Health & Safety First",
    blurb:
      "Sewage water (Category 3) is biohazardous. Here's exactly what NOT to touch and how to keep your family safe until our crew arrives.",
    badge: "Sewage",
    points: [
      "Keep children and pets out of the affected area — no exceptions",
      "Don't run the HVAC — pathogens travel through ductwork",
      "Wash any skin contact immediately with soap and hot water",
      "Wait for certified PPE — household gloves aren't enough",
    ],
    cta: { to: "/services/$slug", slug: "sewage-cleanup", label: "See sewage service" },
  },
];

function ResourcesPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Resources"
        title="The information we wish"
        highlight="every homeowner had."
        description="Free guides, emergency checklists, and insurance walkthroughs — written by IICRC-certified technicians, not marketers. Bookmark it for the day you wish you didn't need it."
        bgImage="https://images.unsplash.com/photo-1769776400238-cd24612240ea?w=1920&q=80&auto=format&fit=crop"
        bgAlt="Magnifying glass over a wooden house model"
      >
        <div className="flex flex-col items-stretch gap-3 sm:flex-row">
          <CallButton size="md" />
          <ScheduleButton variant="outline" />
        </div>
      </PageHero>

      {/* Emergency checklist */}
      <section className="relative isolate overflow-hidden bg-warm px-6 py-24 md:py-32">
        <div className="aurora-warm pointer-events-none absolute inset-0 -z-10">
          <div className="animate-aurora absolute inset-0" />
        </div>
        <Reveal className="relative mx-auto max-w-5xl">
          <div className="mb-16 text-center">
            <div className="reveal-item">
              <Eyebrow>Emergency Checklist</Eyebrow>
            </div>
            <h2 className="reveal-item mt-5 font-serif text-4xl text-ink md:text-6xl">
              Six things to do in the <em className="italic gold-shimmer">first hour.</em>
            </h2>
            <p className="reveal-item mt-5 text-ink/55">
              Save this page — or screenshot it now. What you do in the first 60 minutes determines
              the next 60 days.
            </p>
          </div>
          <ol className="relative">
            <div className="timeline-line absolute left-[23px] top-0 bottom-0 w-px bg-gradient-to-b from-gold via-gold/40 to-transparent md:left-[39px]" />
            {EMERGENCY_CHECKLIST.map((s, i) => (
              <li
                key={s.n}
                className="reveal-item relative grid grid-cols-[auto_1fr] gap-6 pb-10 last:pb-0 md:gap-10"
              >
                <div className="relative z-10 flex flex-col items-center">
                  <div className="relative grid size-12 place-items-center rounded-full border border-ink/15 bg-bone font-mono text-xs font-bold text-ink shadow-md transition-all duration-500 hover:scale-110 hover:border-gold hover:bg-gold hover:text-ink md:size-20 md:text-base">
                    {s.n}
                    {i === 0 ? (
                      <span className="absolute inset-0 rounded-full ring-2 ring-gold animate-glow-pulse" />
                    ) : null}
                  </div>
                </div>
                <div className="pt-1 md:pt-5">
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

      {/* Guides */}
      <section className="relative isolate overflow-hidden px-6 py-24 md:py-32">
        <div className="aurora-warm pointer-events-none absolute inset-0 -z-10">
          <div className="animate-aurora absolute inset-0" />
        </div>
        <Reveal className="relative mx-auto max-w-7xl">
          <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="reveal-item">
                <Eyebrow>Guides</Eyebrow>
              </div>
              <h2 className="reveal-item mt-5 font-serif text-4xl leading-[1.05] text-ink md:text-6xl">
                Free, plain-English
                <br />
                <em className="italic gold-shimmer">restoration guides.</em>
              </h2>
            </div>
            <p className="reveal-item max-w-md text-ink/55">
              Written by technicians who do this work every day — not by marketers. Skim the
              highlights or tap through for our service breakdown.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {GUIDES.map((g) => (
              <article
                key={g.title}
                className="reveal-item group relative flex h-full flex-col overflow-hidden rounded-lg border border-ink/10 bg-bone p-8 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/40 hover:bg-white hover:shadow-xl"
              >
                <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-transparent via-gold to-transparent transition-transform duration-500 group-hover:scale-x-100" />
                <span className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-gold/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-emergency px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-bone">
                    {g.badge}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-2xl text-ink">{g.title}</h3>
                <p className="mt-2 text-ink/60">{g.blurb}</p>
                <ul className="mt-5 space-y-2 text-sm text-ink/70">
                  {g.points.map((p) => (
                    <li key={p} className="flex items-start gap-3">
                      <span className="mt-1 size-1.5 shrink-0 rounded-full bg-gold" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                {g.cta.to === "/services/$slug" ? (
                  <Link
                    to="/services/$slug"
                    params={{ slug: g.cta.slug }}
                    className="mt-6 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-ink transition-colors group-hover:text-emergency"
                  >
                    {g.cta.label}
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                ) : (
                  <Link
                    to="/contact"
                    className="mt-6 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-ink transition-colors group-hover:text-emergency"
                  >
                    {g.cta.label}
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                )}
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Downloads / Quick links */}
      <section className="bg-ink px-6 py-20 text-bone">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Eyebrow tone="gold">More Help</Eyebrow>
            <h2 className="mt-5 font-serif text-3xl md:text-5xl">
              Need something specific? <em className="italic gold-shimmer">Just ask.</em>
            </h2>
            <p className="mt-5 max-w-prose text-bone/60">
              We're happy to share PDFs of our emergency checklists, talk through your insurance
              policy, or just give a second opinion. Free, no obligation.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Link
              to="/contact"
              className="rounded-md border border-bone/15 bg-bone/[0.04] p-5 transition-colors hover:bg-bone/10"
            >
              <span className="text-[10px] font-bold uppercase tracking-widest text-gold">Ask</span>
              <p className="mt-1 font-serif text-lg">Contact us</p>
            </Link>
            <Link
              to="/schedule"
              className="rounded-md border border-bone/15 bg-bone/[0.04] p-5 transition-colors hover:bg-bone/10"
            >
              <span className="text-[10px] font-bold uppercase tracking-widest text-gold">
                Free
              </span>
              <p className="mt-1 font-serif text-lg">Schedule call</p>
            </Link>
            <Link
              to="/faq"
              className="rounded-md border border-bone/15 bg-bone/[0.04] p-5 transition-colors hover:bg-bone/10"
            >
              <span className="text-[10px] font-bold uppercase tracking-widest text-gold">
                Search
              </span>
              <p className="mt-1 font-serif text-lg">Full FAQ</p>
            </Link>
            <Link
              to="/services"
              className="rounded-md border border-bone/15 bg-bone/[0.04] p-5 transition-colors hover:bg-bone/10"
            >
              <span className="text-[10px] font-bold uppercase tracking-widest text-gold">
                Explore
              </span>
              <p className="mt-1 font-serif text-lg">All services</p>
            </Link>
          </div>
        </div>
      </section>

      <SectionCTA
        title={
          <>
            Don't have time to read?
            <br />
            <em className="italic gold-shimmer">Call us — we'll walk you through it.</em>
          </>
        }
        subtitle="Free phone consult, even if you don't hire us."
      />
    </SiteLayout>
  );
}
