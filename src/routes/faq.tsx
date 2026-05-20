import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import {
  Eyebrow,
  PageHero,
  CallButton,
  ScheduleButton,
  SectionCTA,
} from "@/components/site/Primitives";
import { FAQList } from "@/components/site/FAQList";
import { Reveal } from "@/components/site/Reveal";
import { FAQS, FAQ_CATEGORIES } from "@/data/faqs";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Emergency Restoration Questions Answered | First to Respond" },
      {
        name: "description",
        content:
          "Answers to the questions homeowners ask most about emergency restoration — response times, insurance, mold, water damage, and what to do first.",
      },
    ],
  }),
  component: FAQPage,
});

const CATEGORY_LABELS: Record<string, string> = {
  emergency: "Emergency Response",
  insurance: "Insurance & Billing",
  process: "Our Process",
  services: "Services",
  general: "General",
};

function FAQPage() {
  const [active, setActive] = useState<string>("emergency");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const byCat = FAQS.filter((f) => f.category === active);
    if (!query.trim()) return byCat;
    const q = query.toLowerCase();
    return byCat.filter((f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));
  }, [active, query]);

  return (
    <SiteLayout>
      <PageHero
        eyebrow="FAQ"
        title="Answers,"
        highlight="before you call."
        description="The questions homeowners ask us most often — collected, categorized, and answered honestly. Can't find what you need? Call us. No script."
        bgImage="https://images.unsplash.com/photo-1765112879694-04d88759cb19?w=1920&q=80&auto=format&fit=crop"
        bgAlt="Painted question mark on concrete"
      >
        <div className="flex flex-col items-stretch gap-3 sm:flex-row">
          <CallButton size="md" />
          <ScheduleButton variant="outline" />
        </div>
      </PageHero>

      {/* Search & categories */}
      <section className="border-b border-ink/5 bg-warm px-6 py-12">
        <div className="mx-auto max-w-5xl">
          <div className="relative">
            <input
              type="search"
              placeholder="Search FAQs… (e.g. 'mold', 'insurance', 'response time')"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-full border border-ink/15 bg-bone px-6 py-4 pr-12 text-ink shadow-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
            />
            <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-ink/40">
              ⌕
            </span>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {FAQ_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setActive(c.id)}
                className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] transition-colors ${
                  active === c.id
                    ? "border-ink bg-ink text-bone"
                    : "border-ink/15 text-ink/70 hover:border-ink/30 hover:text-ink"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ list */}
      <section className="relative isolate overflow-hidden px-6 py-20 md:py-28">
        <div className="aurora-warm pointer-events-none absolute inset-0 -z-10">
          <div className="animate-aurora absolute inset-0" />
        </div>
        <Reveal className="relative mx-auto max-w-4xl" key={`${active}-${query}`}>
          <div className="mb-10">
            <div className="reveal-item">
              <Eyebrow>{CATEGORY_LABELS[active]}</Eyebrow>
            </div>
            <h2 className="reveal-item mt-3 font-serif text-3xl text-ink md:text-5xl">
              {filtered.length} {filtered.length === 1 ? "answer" : "answers"}
              {query ? <> matching "{query}"</> : null}
            </h2>
          </div>
          {filtered.length > 0 ? (
            <div className="reveal-item">
              <FAQList items={filtered} />
            </div>
          ) : (
            <div className="reveal-item rounded-md border border-ink/10 bg-bone p-10 text-center">
              <p className="text-ink/55">
                No FAQs match "{query}". Try a different keyword or call us — we'll answer
                personally.
              </p>
              <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <CallButton size="sm" />
                <ScheduleButton variant="dark" />
              </div>
            </div>
          )}
        </Reveal>
      </section>

      <SectionCTA
        title={
          <>
            Still have questions?
            <br />
            <em className="italic gold-shimmer">Ask us directly.</em>
          </>
        }
        subtitle="No phone tree, no script. A live specialist who's actually done the work."
      />
    </SiteLayout>
  );
}
