import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Eyebrow, PageHero, CallButton, ScheduleButton } from "@/components/site/Primitives";
import { FAQList } from "@/components/site/FAQList";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/data/services";
import { FAQS } from "@/data/faqs";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — 24/7 Emergency Restoration | First to Respond" },
      {
        name: "description",
        content:
          "Call (844) 721-0319 for 24/7 emergency restoration in LA, the San Fernando Valley & Ventura County. Or request a callback through our contact form.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Contact"
        title="Tell us what happened."
        highlight="We'll take it from here."
        description="A live emergency specialist answers in under 20 seconds. For active emergencies, call. For estimates and questions, the form below is the fastest way."
        bgImage="https://images.unsplash.com/photo-1552452518-f921c926b76b?w=1920&q=80&auto=format&fit=crop"
        bgAlt="Person on a telephone call"
      >
        <div className="flex flex-col items-stretch gap-3 sm:flex-row">
          <CallButton size="md" />
          <ScheduleButton variant="outline" />
        </div>
      </PageHero>

      {/* Main grid */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.2fr_1fr]">
          <ContactForm />
          <ContactInfo />
        </div>
      </section>

      {/* Coverage */}
      <CoverageMap />

      {/* FAQ */}
      <section className="bg-warm px-6 py-24 md:py-32">
        <div className="mx-auto max-w-4xl">
          <div className="mb-14 text-center">
            <Eyebrow>Common Questions</Eyebrow>
            <h2 className="mt-5 font-serif text-4xl text-ink md:text-5xl">
              Before you call — the basics.
            </h2>
          </div>
          <FAQList
            items={FAQS.filter((f) => f.category === "emergency" || f.category === "process").slice(
              0,
              5,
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
    </SiteLayout>
  );
}

/* ───────────────────────── Contact form ───────────────────────── */
function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  // TODO: Wire up backend/email integration here.
  // Current implementation captures form data and shows a success state,
  // but does NOT send anything anywhere. Connect to your form service
  // (Formspree, Resend, SendGrid, Cloudflare Worker, etc.) before launch.
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex min-h-[500px] flex-col items-center justify-center rounded-md border border-gold/30 bg-bone p-10 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-gold/20 text-gold">
          <span className="text-3xl">✓</span>
        </span>
        <h2 className="mt-6 font-serif text-3xl text-ink">Thanks — we've got it.</h2>
        <p className="mt-3 max-w-md text-ink/60">
          A live specialist will reach out shortly. If this is an active emergency, please call us
          directly — we dispatch the moment you ring.
        </p>
        <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row">
          <CallButton size="sm" />
          <ScheduleButton variant="dark" />
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-md border border-ink/10 bg-bone p-6 shadow-sm md:p-10"
    >
      <Eyebrow>Send a Message</Eyebrow>
      <h2 className="mt-4 font-serif text-3xl text-ink md:text-4xl">
        Free estimate within 24 hours.
      </h2>
      <p className="mt-3 text-ink/55">
        For active emergencies please call — our average answer time is under 20 seconds.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" name="name" required />
        <Field label="Phone" name="phone" type="tel" required />
        <Field label="Email" name="email" type="email" required className="sm:col-span-2" />

        <div className="sm:col-span-2">
          <label className="block text-[11px] font-bold uppercase tracking-[0.18em] text-ink/55">
            Service Needed
          </label>
          <select
            name="service"
            required
            className="mt-2 w-full rounded-md border border-ink/15 bg-white px-4 py-3 text-ink focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
            defaultValue=""
          >
            <option value="" disabled>
              Select a service
            </option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
            <option value="other">Other / Not sure</option>
          </select>
        </div>

        <Field label="Property Address" name="address" className="sm:col-span-2" />

        <div className="sm:col-span-2">
          <label className="block text-[11px] font-bold uppercase tracking-[0.18em] text-ink/55">
            Tell us what's going on
          </label>
          <textarea
            name="message"
            rows={5}
            required
            placeholder="Briefly describe the damage and any timing constraints…"
            className="mt-2 w-full rounded-md border border-ink/15 bg-white px-4 py-3 text-ink focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
          />
        </div>

        <label className="flex items-center gap-3 sm:col-span-2">
          <input
            type="checkbox"
            name="emergency"
            className="size-5 rounded border-ink/30 accent-emergency"
          />
          <span className="text-sm text-ink/70">
            This is an active emergency — please prioritize my callback.
          </span>
        </label>
      </div>

      <button
        type="submit"
        className="mt-8 w-full rounded-md bg-emergency px-6 py-4 text-base font-bold uppercase tracking-[0.15em] text-bone shadow-lg transition-transform hover:scale-[1.01] active:scale-95"
      >
        Request Free Estimate
      </button>
      <p className="mt-4 text-center text-[10px] uppercase tracking-widest text-ink/40">
        We respond within 24 hours · No spam · No obligation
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

/* ───────────────────────── Sidebar info ───────────────────────── */
function ContactInfo() {
  return (
    <div className="space-y-6">
      {/* Emergency block */}
      <div className="relative isolate overflow-hidden rounded-md bg-ink p-8 text-bone shadow-lg">
        <div className="bg-grain pointer-events-none absolute inset-0" />
        <span className="relative inline-flex items-center gap-2 rounded-full border border-bone/15 glass-dark px-3 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-bone">
          <span className="size-2 animate-dot rounded-full bg-emergency" /> 24/7 Emergency
        </span>
        <h3 className="relative mt-5 font-serif text-2xl">Active emergency? Call now.</h3>
        <a
          href={SITE.tel}
          className="relative mt-3 block font-serif text-4xl font-medium gold-shimmer"
        >
          {SITE.phone}
        </a>
        <p className="relative mt-3 text-sm text-bone/60">
          Avg. answer time under 20 seconds · Live specialist, not a service.
        </p>
      </div>

      {/* Schedule */}
      <div className="rounded-md border border-ink/10 bg-bone p-8 shadow-sm">
        <h3 className="font-serif text-xl text-ink">Prefer a scheduled call?</h3>
        <p className="mt-2 text-sm text-ink/55">
          Pick a window that works and we'll call you. Great for non-emergencies, second opinions,
          and insurance questions.
        </p>
        <div className="mt-5">
          <ScheduleButton variant="dark" className="w-full" />
        </div>
      </div>

      {/* Location & hours */}
      <div className="rounded-md border border-ink/10 bg-bone p-8 shadow-sm">
        <h3 className="font-serif text-xl text-ink">Headquarters</h3>
        <p className="mt-3 text-sm leading-relaxed text-ink/65">
          {SITE.address.line1}
          <br />
          {SITE.address.city}, {SITE.address.state} {SITE.address.zip}
        </p>
        <div className="mt-6 border-t border-ink/10 pt-5">
          <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/55">
            Business Hours
          </h4>
          <ul className="mt-3 space-y-1 text-sm text-ink/65">
            <li className="flex justify-between">
              <span>Emergency dispatch</span>
              <span className="font-semibold text-ink">24/7/365</span>
            </li>
            <li className="flex justify-between">
              <span>Office & estimates</span>
              <span>Mon–Sat · 7a–7p</span>
            </li>
          </ul>
        </div>
        <div className="mt-6 border-t border-ink/10 pt-5">
          <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/55">
            Credentials
          </h4>
          <ul className="mt-3 space-y-1 text-sm text-ink/65">
            <li>{SITE.license}</li>
            <li>{SITE.iicrc}</li>
            <li>EPA Lead-Safe Certified</li>
            <li>BBB A+ Rating · Accredited since 2008</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Coverage map block ───────────────────────── */
function CoverageMap() {
  const coverage = [
    "San Fernando Valley",
    "Greater Los Angeles",
    "Ventura County",
    "Calabasas",
    "Encino",
    "Sherman Oaks",
    "Tarzana",
    "Woodland Hills",
    "Northridge",
    "Burbank",
    "Glendale",
    "Studio City",
  ];
  return (
    <section className="border-y border-ink/5 bg-warm px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl">
          <Eyebrow>Coverage</Eyebrow>
          <h2 className="mt-5 font-serif text-3xl text-ink md:text-5xl">Where we go, fast.</h2>
          <p className="mt-4 text-ink/55">
            25+ cities across the Valley, LA, and Ventura County. Don't see your city? Call us — we
            likely cover it.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {coverage.map((c) => (
            <div
              key={c}
              className="rounded-md border border-ink/10 bg-bone px-4 py-3 text-sm text-ink/70"
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
