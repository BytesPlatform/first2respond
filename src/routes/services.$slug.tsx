import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import beforeKitchen from "@/assets/before-kitchen.jpg";
import afterKitchen from "@/assets/after-kitchen.jpg";
import { SiteLayout } from "@/components/site/SiteLayout";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Eyebrow, CallButton, ScheduleButton, SectionCTA } from "@/components/site/Primitives";
import { FAQList } from "@/components/site/FAQList";
import { ServiceCard } from "@/components/site/ServiceCard";
import { Reveal } from "@/components/site/Reveal";
import { SERVICES, getService, type Service, type ServiceSlug } from "@/data/services";
import { CARRIERS } from "@/data/areas";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const svc = getService(params.slug as ServiceSlug);
    if (!svc) throw notFound();
    return { svc };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.svc.name} — First to Respond Restoration`
          : "Service — First to Respond Restoration",
      },
      {
        name: "description",
        content: loaderData?.svc.description ?? "",
      },
    ],
  }),
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const { svc } = Route.useLoaderData();
  const related = SERVICES.filter((s) => s.slug !== svc.slug).slice(0, 3);

  return (
    <SiteLayout>
      <ServiceHero svc={svc} />
      <EmergencyCallout />
      <ProblemExplanation svc={svc} />
      <WarningSigns svc={svc} />
      <Process svc={svc} />
      <BeforeAfterBlock svc={svc} />
      <InsuranceBlock />
      <ServiceFAQ svc={svc} />
      <Related related={related} />
      <SectionCTA
        title={
          <>
            {svc.shortName} emergency?
            <br />
            <em className="italic gold-shimmer">We're already moving.</em>
          </>
        }
        subtitle="A live specialist answers in under 20 seconds. We dispatch the moment you hang up."
      />
    </SiteLayout>
  );
}

/* ───────────────────────── Hero ───────────────────────── */
function ServiceHero({ svc }: { svc: Service }) {
  return (
    <section className="relative isolate flex min-h-[68vh] items-end overflow-hidden bg-ink text-bone">
      <div className="absolute inset-0 z-0">
        <img
          src={svc.hero}
          alt={svc.name}
          className="size-full scale-[1.04] object-cover animate-fade-in"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/40 to-transparent" />
        <div className="bg-grain pointer-events-none absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28 pb-16 md:pb-24">
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.25em] text-bone/60">
          <Link to="/" className="hover:text-gold">
            Home
          </Link>
          <span>/</span>
          <Link to="/services" className="hover:text-gold">
            Services
          </Link>
          <span>/</span>
          <span className="text-bone/80">{svc.shortName}</span>
        </div>
        <div className="mt-6 flex items-center gap-3">
          <span className="rounded-full glass-dark px-2.5 py-1 font-mono text-[10px] font-bold tracking-widest text-bone/80">
            {svc.code}
          </span>
          <span className="rounded-full bg-gold/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-ink">
            {svc.tag}
          </span>
        </div>
        <h1 className="mt-6 max-w-4xl font-serif text-4xl leading-[1.04] md:text-6xl lg:text-7xl">
          {svc.name}
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-bone/70 md:text-xl">{svc.tagline}</p>
        <div className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row">
          <CallButton size="md" />
          <ScheduleButton variant="outline" />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Emergency callout ───────────────────────── */
function EmergencyCallout() {
  return (
    <section className="border-y border-ink/5 bg-warm px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div className="flex items-center gap-4">
          <span className="grid size-12 place-items-center rounded-full bg-emergency text-bone">
            <span className="size-2.5 animate-dot rounded-full bg-bone" />
          </span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-emergency">
              Active emergency?
            </p>
            <p className="font-serif text-2xl text-ink md:text-3xl">
              We dispatch within 60 minutes — 24/7/365.
            </p>
          </div>
        </div>
        <div className="flex flex-col items-stretch gap-3 sm:flex-row">
          <CallButton size="sm" />
          <ScheduleButton variant="dark" />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Problem explanation ───────────────────────── */
function ProblemExplanation({ svc }: { svc: Service }) {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-start gap-16 lg:grid-cols-2">
        <div>
          <Eyebrow>The Problem</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl text-ink md:text-5xl">
            What we actually do when{" "}
            <em className="italic gold-shimmer">{svc.shortName.toLowerCase()}</em> happens.
          </h2>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-ink/70">
          <p>{svc.description}</p>
          <p>
            Every project starts with a live person on the phone, a fully-equipped crew on the road,
            and a documented scope that holds up to your insurance carrier. No subcontractor chain.
            No surprises. One accountable team from the first call to the final walk-through.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Warning signs ───────────────────────── */
function WarningSigns({ svc }: { svc: Service }) {
  return (
    <section className="relative isolate overflow-hidden bg-warm px-6 py-24 md:py-32">
      <div className="aurora-warm pointer-events-none absolute inset-0 -z-10">
        <div className="animate-aurora absolute inset-0" />
      </div>
      <Reveal className="relative mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <div className="reveal-item">
            <Eyebrow>Warning Signs</Eyebrow>
          </div>
          <h2 className="reveal-item mt-5 font-serif text-4xl text-ink md:text-5xl">
            If you're seeing any of this, call us today.
          </h2>
          <p className="reveal-item mt-5 text-ink/55">
            Early intervention is the difference between a small mitigation job and a major
            reconstruction. If in doubt — call.
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {svc.warningSigns.map((w, i) => (
            <li
              key={w}
              className="reveal-item group relative flex items-start gap-4 overflow-hidden rounded-lg border border-ink/10 bg-bone p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-emergency/40 hover:bg-white hover:shadow-xl"
            >
              <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-transparent via-emergency to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-emergency text-bone shadow-md transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                <span className="font-mono text-[10px] font-bold">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>
              <span className="text-ink/80">{w}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

/* ───────────────────────── Process ───────────────────────── */
function Process({ svc }: { svc: Service }) {
  return (
    <section className="relative isolate overflow-hidden px-6 py-24 md:py-32">
      <div className="aurora-warm pointer-events-none absolute inset-0 -z-10">
        <div className="animate-aurora absolute inset-0" />
      </div>
      <Reveal className="relative mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <div className="reveal-item">
            <Eyebrow>Our Process</Eyebrow>
          </div>
          <h2 className="reveal-item mt-5 font-serif text-4xl text-ink md:text-6xl">
            How we restore <em className="italic gold-shimmer">{svc.shortName.toLowerCase()}.</em>
          </h2>
          <p className="reveal-item mt-5 text-ink/55">
            Every step documented for your insurance — and for your peace of mind.
          </p>
        </div>
        <ol className="relative">
          <div className="timeline-line absolute left-[23px] top-0 bottom-0 w-px bg-gradient-to-b from-gold via-gold/40 to-transparent md:left-[39px]" />
          {svc.process.map((s, i) => (
            <li
              key={s.n}
              className="reveal-item relative grid grid-cols-[auto_1fr] gap-6 pb-12 last:pb-0 md:gap-10"
            >
              <div className="relative z-10 flex flex-col items-center">
                <div className="group/step relative grid size-12 place-items-center rounded-full border border-ink/15 bg-bone font-mono text-xs font-bold text-ink shadow-md transition-all duration-500 hover:scale-110 hover:border-gold hover:bg-gold hover:text-ink md:size-20 md:text-base">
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
  );
}

/* ───────────────────────── Before / After ───────────────────────── */
function BeforeAfterBlock({ svc }: { svc: Service }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink px-6 py-24 text-bone md:py-32">
      <div className="bg-grain pointer-events-none absolute inset-0" />
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div>
          <Eyebrow tone="gold">Proof of Work</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl leading-[1.05] md:text-6xl">
            From loss to <em className="italic gold-shimmer">finished home.</em>
          </h2>
          <p className="mt-7 max-w-prose text-lg text-bone/60">
            Every {svc.shortName.toLowerCase()} project is documented daily — photo logs, moisture
            readings, and a full damage inventory. Drag the slider to see what restoration looks
            like.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {[
              { n: "5 Days", l: "Avg. Mitigation" },
              { n: "100%", l: "Insurance Filed" },
              { n: "1-Yr", l: "Workmanship Guarantee" },
            ].map((x) => (
              <div key={x.l} className="border-l border-gold/40 pl-3">
                <div className="font-serif text-xl text-bone md:text-2xl">{x.n}</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-bone/40">
                  {x.l}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <BeforeAfter
            beforeSrc={beforeKitchen}
            afterSrc={afterKitchen}
            beforeAlt="Before restoration"
            afterAlt="After restoration"
          />
          <p className="mt-4 text-center text-[11px] font-bold uppercase tracking-[0.25em] text-bone/40">
            Drag to compare · Real project
          </p>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Insurance ───────────────────────── */
function InsuranceBlock() {
  return (
    <section className="bg-warm px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <Eyebrow>Insurance Assistance</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl text-ink md:text-5xl">
            We file. We bill. <em className="italic gold-shimmer">You pay your deductible.</em>
          </h2>
          <p className="mt-5 text-ink/55">
            Direct billing with 12+ major carriers. Full claim documentation built from minute one.
          </p>
        </div>
        <div className="relative mask-ticker overflow-hidden py-4">
          <div className="flex w-max gap-12 animate-ticker">
            {[...CARRIERS, ...CARRIERS].map((c, i) => (
              <span
                key={i}
                className="whitespace-nowrap font-serif text-xl font-medium tracking-tight text-ink/35"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
        <p className="mx-auto mt-6 max-w-4xl text-center text-[10px] uppercase tracking-widest text-ink/40">
          *Subject to claim approval and policy coverage.
        </p>
      </div>
    </section>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */
function ServiceFAQ({ svc }: { svc: Service }) {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        <div className="mb-14 text-center">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl text-ink md:text-6xl">
            {svc.shortName} — <em className="italic gold-shimmer">answered.</em>
          </h2>
        </div>
        <FAQList items={svc.faqs} />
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
  );
}

/* ───────────────────────── Related services ───────────────────────── */
function Related({ related }: { related: Service[] }) {
  return (
    <section className="bg-warm px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <Eyebrow>Related Services</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl text-ink md:text-5xl">
            Other restoration work we handle.
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {related.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
