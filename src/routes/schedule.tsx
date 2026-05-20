import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Eyebrow, PageHero, CallButton } from "@/components/site/Primitives";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/data/services";

export const Route = createFileRoute("/schedule")({
  head: () => ({
    meta: [
      { title: "Schedule a Call — Restoration Consultation | First to Respond" },
      {
        name: "description",
        content:
          "Request a scheduled callback or restoration consultation. Pick a date and time that works for you — we'll call you back. Active emergencies should call (844) 721-0319 immediately.",
      },
    ],
  }),
  component: SchedulePage,
});

const NEXT_STEPS = [
  {
    n: "01",
    t: "We call you back.",
    d: "A live emergency specialist calls during the window you chose — usually within minutes for daytime requests.",
  },
  {
    n: "02",
    t: "Free assessment.",
    d: "We walk through what happened, what you need, and what your options are. No pressure, no upsell.",
  },
  {
    n: "03",
    t: "Schedule a visit.",
    d: "If you want hands on the property, we schedule an on-site assessment — typically same-day or next-day.",
  },
  {
    n: "04",
    t: "Insurance coordination.",
    d: "If you're filing a claim, we'll help you understand exactly what your policy covers and what to expect.",
  },
];

const TRUST = [
  { t: "Same-day callbacks", d: "Daytime requests typically called back within 30 minutes." },
  { t: "Free assessments", d: "We don't charge to look or to give you an honest opinion." },
  { t: "Family-owned, 25+ yrs", d: "Same family answering the phones since 1999." },
  { t: "IICRC + Licensed", d: `${SITE.iicrc} · ${SITE.license}` },
];

function SchedulePage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Schedule a Call"
        title="Pick a window."
        highlight="We'll call you back."
        description="Great for non-emergencies, second opinions, insurance questions, and free estimates. Active emergency? Call us directly — we dispatch the moment you hang up."
        bgImage="https://images.unsplash.com/photo-1642417188964-870c08705ef3?w=1920&q=80&auto=format&fit=crop"
        bgAlt="Calendar on a tablet"
      >
        <div className="flex flex-col items-stretch gap-3 sm:flex-row">
          <CallButton size="md" label="Active Emergency? Call 24/7" />
        </div>
      </PageHero>

      {/* Main form */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.2fr_1fr]">
          <ScheduleForm />
          <NextSteps />
        </div>
      </section>

      {/* Trust */}
      <section className="bg-warm px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <Eyebrow>Why Schedule a Call</Eyebrow>
            <h2 className="mt-5 font-serif text-3xl text-ink md:text-5xl">
              The friendliest way to get a second opinion.
            </h2>
          </div>
          <div className="grid gap-px overflow-hidden rounded-md bg-ink/10 ring-1 ring-ink/10 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST.map((t, i) => (
              <div key={t.t} className="bg-bone p-8">
                <span className="font-mono text-[10px] font-bold tracking-widest text-emergency">
                  0{i + 1}
                </span>
                <h3 className="mt-3 font-serif text-xl text-ink">{t.t}</h3>
                <p className="mt-1 text-sm text-ink/55">{t.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency banner */}
      <section className="relative isolate overflow-hidden bg-ink px-6 py-20 text-bone">
        <div className="animate-gradient absolute inset-0 bg-[radial-gradient(circle_at_25%_40%,oklch(0.66_0.21_38/0.25),transparent_55%),radial-gradient(circle_at_75%_70%,oklch(0.78_0.13_78/0.15),transparent_55%)]" />
        <div className="bg-grain pointer-events-none absolute inset-0" />
        <div className="relative mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div>
            <Eyebrow tone="gold">In an active emergency?</Eyebrow>
            <h3 className="mt-3 font-serif text-3xl md:text-4xl">
              Don't wait for a callback —{" "}
              <em className="italic gold-shimmer">call us right now.</em>
            </h3>
            <p className="mt-2 text-bone/60">
              Every hour of delay multiplies the damage and the cost.
            </p>
          </div>
          <CallButton size="md" />
        </div>
      </section>
    </SiteLayout>
  );
}

/* ───────────────────────── Form ───────────────────────── */
function ScheduleForm() {
  const [submitted, setSubmitted] = useState(false);

  // TODO: Wire up backend/email integration here.
  // Current implementation captures form data and shows a success state,
  // but does NOT send anything anywhere. Connect to your form service
  // (Calendly, Cal.com, custom backend, etc.) before launch.
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex min-h-[600px] flex-col items-center justify-center rounded-md border border-gold/30 bg-bone p-10 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-gold/20 text-gold">
          <span className="text-3xl">✓</span>
        </span>
        <h2 className="mt-6 font-serif text-3xl text-ink">You're on the calendar.</h2>
        <p className="mt-3 max-w-md text-ink/60">
          We'll call you back within your chosen window. If this turns into an emergency before
          then, call us — we dispatch the moment you hang up.
        </p>
        <div className="mt-8">
          <CallButton size="sm" />
        </div>
      </div>
    );
  }

  // Build today + 7 days as default options
  const todayIso = new Date().toISOString().split("T")[0];

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-md border border-ink/10 bg-bone p-6 shadow-sm md:p-10"
    >
      <Eyebrow>Schedule Form</Eyebrow>
      <h2 className="mt-4 font-serif text-3xl text-ink md:text-4xl">
        Tell us when, we'll call you.
      </h2>
      <p className="mt-3 text-ink/55">
        Free callback. No obligation. Average call length under 10 minutes.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" name="name" required />
        <Field label="Phone" name="phone" type="tel" required />
        <Field label="Email" name="email" type="email" className="sm:col-span-2" required />

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-[0.18em] text-ink/55">
            Preferred Date <span className="text-emergency">*</span>
          </label>
          <input
            name="date"
            type="date"
            required
            min={todayIso}
            defaultValue={todayIso}
            className="mt-2 w-full rounded-md border border-ink/15 bg-white px-4 py-3 text-ink focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-[0.18em] text-ink/55">
            Preferred Time Window <span className="text-emergency">*</span>
          </label>
          <select
            name="time"
            required
            defaultValue=""
            className="mt-2 w-full rounded-md border border-ink/15 bg-white px-4 py-3 text-ink focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
          >
            <option value="" disabled>
              Select a window
            </option>
            <option value="anytime">As soon as possible</option>
            <option value="morning">Morning (7a–11a)</option>
            <option value="midday">Midday (11a–2p)</option>
            <option value="afternoon">Afternoon (2p–5p)</option>
            <option value="evening">Evening (5p–8p)</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-[11px] font-bold uppercase tracking-[0.18em] text-ink/55">
            Service Needed <span className="text-emergency">*</span>
          </label>
          <select
            name="service"
            required
            defaultValue=""
            className="mt-2 w-full rounded-md border border-ink/15 bg-white px-4 py-3 text-ink focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
          >
            <option value="" disabled>
              Select a service
            </option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
            <option value="general">General consultation / Other</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-[0.18em] text-ink/55">
            Property Type
          </label>
          <select
            name="propertyType"
            defaultValue=""
            className="mt-2 w-full rounded-md border border-ink/15 bg-white px-4 py-3 text-ink focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
          >
            <option value="" disabled>
              Select
            </option>
            <option>Single-family home</option>
            <option>Condo / Townhouse</option>
            <option>Apartment / Rental</option>
            <option>Commercial — Office</option>
            <option>Commercial — Restaurant</option>
            <option>Commercial — Retail</option>
            <option>Other</option>
          </select>
        </div>
        <Field label="Property City" name="city" />

        <div className="sm:col-span-2">
          <label className="block text-[11px] font-bold uppercase tracking-[0.18em] text-ink/55">
            Briefly describe the situation
          </label>
          <textarea
            name="message"
            rows={4}
            placeholder="What happened, when, and what you've already done…"
            className="mt-2 w-full rounded-md border border-ink/15 bg-white px-4 py-3 text-ink focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
          />
        </div>

        <label className="flex items-start gap-3 sm:col-span-2">
          <input
            type="checkbox"
            name="emergency"
            className="mt-1 size-5 rounded border-ink/30 accent-emergency"
          />
          <span className="text-sm text-ink/70">
            <strong className="font-semibold text-ink">This is an emergency.</strong> Please call me
            back as soon as possible — and yes, I understand I can also call{" "}
            <a href={SITE.tel} className="text-emergency underline-offset-4 hover:underline">
              {SITE.phone}
            </a>{" "}
            directly for the fastest response.
          </span>
        </label>
      </div>

      <button
        type="submit"
        className="mt-8 w-full rounded-md bg-emergency px-6 py-4 text-base font-bold uppercase tracking-[0.15em] text-bone shadow-lg transition-transform hover:scale-[1.01] active:scale-95"
      >
        Schedule My Callback
      </button>
      <p className="mt-4 text-center text-[10px] uppercase tracking-widest text-ink/40">
        Free · No obligation · Confirmation by text & email
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  className = "",
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="block text-[11px] font-bold uppercase tracking-[0.18em] text-ink/55">
        {label}
        {required ? <span className="text-emergency"> *</span> : null}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full rounded-md border border-ink/15 bg-white px-4 py-3 text-ink focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
      />
    </div>
  );
}

/* ───────────────────────── Sidebar — What happens next ───────────────────────── */
function NextSteps() {
  return (
    <div className="space-y-6">
      <div className="rounded-md border border-ink/10 bg-bone p-8 shadow-sm">
        <Eyebrow>What Happens Next</Eyebrow>
        <h3 className="mt-4 font-serif text-2xl text-ink">From this form to fixed.</h3>
        <ol className="mt-6 space-y-5">
          {NEXT_STEPS.map((s) => (
            <li key={s.n} className="grid grid-cols-[auto_1fr] gap-4">
              <span className="grid size-10 place-items-center rounded-full border border-ink/15 font-mono text-xs font-bold text-ink">
                {s.n}
              </span>
              <div>
                <h4 className="font-serif text-lg text-ink">{s.t}</h4>
                <p className="mt-1 text-sm text-ink/55">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Emergency callout */}
      <div className="relative isolate overflow-hidden rounded-md bg-ink p-8 text-bone shadow-lg">
        <div className="bg-grain pointer-events-none absolute inset-0" />
        <span className="relative inline-flex items-center gap-2 rounded-full border border-bone/15 glass-dark px-3 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-bone">
          <span className="size-2 animate-dot rounded-full bg-emergency" /> Don't wait
        </span>
        <h3 className="relative mt-4 font-serif text-2xl">If it's an emergency right now</h3>
        <p className="relative mt-2 text-sm text-bone/65">
          Call us — every hour of delay multiplies the damage.
        </p>
        <a
          href={SITE.tel}
          className="relative mt-5 block font-serif text-3xl font-medium gold-shimmer"
        >
          {SITE.phone}
        </a>
        <p className="relative mt-2 text-[11px] uppercase tracking-widest text-bone/40">
          Live specialist · Avg. 20-sec answer
        </p>
      </div>
    </div>
  );
}
