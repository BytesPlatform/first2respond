import { createFileRoute } from "@tanstack/react-router";
import heroTruck from "@/assets/hero-truck.jpg";
import beforeKitchen from "@/assets/before-kitchen.jpg";
import afterKitchen from "@/assets/after-kitchen.jpg";
import teamPhoto from "@/assets/team.jpg";
import { BeforeAfter } from "@/components/BeforeAfter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "First to Respond Restoration — 60-Min Emergency Response | LA & SF Valley" },
      { name: "description", content: "Family-run 24/7 emergency restoration in Los Angeles, San Fernando Valley & Ventura County. Water, fire, mold, sewage. 60-minute response. IICRC certified. Call (844) 721-0319." },
      { property: "og:title", content: "First to Respond Restoration — When disaster hits, we're already on the way." },
      { property: "og:description", content: "Concierge-grade 24/7 emergency restoration. 25+ years family-run in the Valley. We handle the damage and your insurance." },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500&family=Inter:wght@400;500;600;700&display=swap" },
      { rel: "preload", as: "image", href: heroTruck, fetchpriority: "high" } as any,
    ],
  }),
  component: Home,
});

const PHONE = "(844) 721-0319";
const TEL = "tel:8447210319";

function Home() {
  return (
    <div className="min-h-screen bg-bone text-charcoal">
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <BeforeAfterSection />
        <Process />
        <Insurance />
        <WhyUs />
        <Team />
        <ServiceAreas />
        <FinalCTA />
      </main>
      <Footer />
      <MobileStickyBar />
    </div>
  );
}

function Header() {
  return (
    <nav className="sticky top-0 z-50 border-b border-navy/5 bg-bone/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-3">
          <div className="grid size-10 place-items-center bg-navy rounded-sm">
            <span className="font-serif text-xl font-bold text-bone">F</span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-serif font-bold tracking-tight text-navy">FIRST TO RESPOND</span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-navy/60">Restoration Specialists</span>
          </div>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {["Services", "Before & After", "Insurance", "About", "Reviews"].map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace(/\s|&/g, "")}`} className="text-sm font-medium text-navy/70 transition-colors hover:text-navy">
              {l}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden flex-col items-end leading-tight md:flex">
            <span className="text-[10px] font-bold uppercase tracking-widest text-navy/50">24/7 Dispatch</span>
            <a href={TEL} className="text-base font-bold text-navy">{PHONE}</a>
          </div>
          <a href={TEL} className="animate-pulse-soft inline-flex items-center gap-2 rounded-full bg-emergency px-5 py-2.5 text-sm font-bold text-bone shadow-lg">
            <span className="size-1.5 animate-dot rounded-full bg-bone" />
            Call Now
          </a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-[88vh] items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src={heroTruck} alt="First to Respond restoration crew arriving at a home at dusk" className="size-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-r from-bone via-bone/85 to-bone/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-bone via-transparent to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <div className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-navy/10 bg-navy/5 px-3 py-1.5">
            <span className="size-2 animate-dot rounded-full bg-emergency" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-navy">Dispatching Now • Los Angeles & Valley</span>
          </div>
          <h1 className="animate-fade-up font-serif text-5xl font-medium leading-[1.05] text-navy md:text-7xl" style={{ animationDelay: "0.08s" }}>
            When disaster hits, we're <em className="font-serif italic">already</em> on the way.
          </h1>
          <p className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-navy/70 md:text-xl" style={{ animationDelay: "0.16s" }}>
            60-minute emergency response for water, fire, mold and sewage damage. Family-run in the San Fernando Valley for over 25 years. We handle your insurance — you reclaim your home.
          </p>

          <div className="animate-fade-up mt-10 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center" style={{ animationDelay: "0.24s" }}>
            <a href={TEL} className="animate-pulse-soft group flex flex-col items-center justify-center rounded-sm bg-navy px-10 py-5 text-center text-bone shadow-xl transition-all hover:bg-navy/90 active:scale-95">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] opacity-70">Emergency Dispatch</span>
              <span className="text-2xl font-bold tracking-tight">{PHONE}</span>
            </a>
            <a href="#contact" className="rounded-sm border border-navy/15 px-8 py-5 text-center font-semibold text-navy transition-colors hover:bg-navy/5">
              Request Help Online
            </a>
          </div>

          <div className="animate-fade-up mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-navy/60" style={{ animationDelay: "0.4s" }}>
            <Badge>IICRC Certified Firm</Badge>
            <Badge>EPA Lead-Safe</Badge>
            <Badge>BCA Accredited</Badge>
            <div className="flex items-center gap-2">
              <span className="text-emergency">★★★★★</span>
              <span className="text-xs font-bold uppercase tracking-tight">5.0 Google</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return <span className="text-[11px] font-bold uppercase tracking-[0.15em]">{children}</span>;
}

function TrustStrip() {
  const stats = [
    { n: "25+", l: "Years Family-Run" },
    { n: "60 min", l: "Avg Response Time" },
    { n: "10,000+", l: "Homes Restored" },
    { n: "24/7/365", l: "Live Dispatch" },
  ];
  return (
    <section className="border-y border-navy/5 bg-navy text-bone">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-bone/10 px-6 md:grid-cols-4 md:divide-x">
        {stats.map((s) => (
          <div key={s.l} className="px-4 py-10 text-center">
            <div className="font-serif text-3xl font-medium md:text-5xl">{s.n}</div>
            <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-bone/60">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

const SERVICES = [
  { code: "W01", name: "Water Damage & Extraction", desc: "Industrial drying, moisture mapping, and structural restoration after floods and burst pipes.", tag: "Arrive in 45 min" },
  { code: "F02", name: "Fire & Smoke Remediation", desc: "Soot removal, thermal fogging and odor neutralization to restore your home's air and surfaces.", tag: "24/7 Response" },
  { code: "M03", name: "Mold Remediation & Testing", desc: "Containment, HEPA scrubbing, and independent clearance — done to medical-grade standards.", tag: "Certified IICRC" },
  { code: "S04", name: "Sewage & Biohazard Cleanup", desc: "Discreet, compassionate decontamination handled to hospital-grade sanitation standards.", tag: "Priority Dispatch" },
  { code: "T05", name: "Storm & Flood Damage", desc: "Emergency tarping, board-up, water removal and full structural recovery after storms.", tag: "Insurance-Filed" },
  { code: "H06", name: "Hoarding & Odor Removal", desc: "Respectful, confidential cleanouts with full sanitization and deodorization.", tag: "Confidential" },
  { code: "R07", name: "Rodent Cleanup", desc: "Droppings removal, contamination cleanup, and full sanitization of affected areas.", tag: "Same-Day" },
  { code: "C08", name: "Commercial Restoration", desc: "Minimize downtime — we restore offices, retail and multi-unit properties with priority crews.", tag: "After-Hours OK" },
];

function Services() {
  return (
    <section id="services" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-emergency">Capabilities</span>
            <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl">
              <em className="italic">Comprehensive</em> emergency restoration.
            </h2>
            <p className="mt-4 text-navy/60">
              Medical-grade cleanup and structural restoration for residential and commercial properties across LA and Ventura County.
            </p>
          </div>
          <div className="flex gap-2">
            <button className="rounded-full bg-navy px-5 py-2 text-xs font-bold uppercase tracking-widest text-bone">Residential</button>
            <button className="rounded-full border border-navy/10 px-5 py-2 text-xs font-bold uppercase tracking-widest text-navy/60 hover:bg-navy/5">Commercial</button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm bg-navy/5 ring-1 ring-navy/5 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <div key={s.code} className="group flex flex-col bg-bone p-8 transition-colors hover:bg-white">
              <div className="mb-8 grid size-12 place-items-center rounded-full bg-navy/5 font-mono text-[10px] font-bold text-navy/60 transition-colors group-hover:bg-navy group-hover:text-bone">
                {s.code}
              </div>
              <h3 className="font-serif text-xl text-navy">{s.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-navy/60">{s.desc}</p>
              <div className="mt-6 flex items-center justify-between border-t border-navy/5 pt-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-sage">{s.tag}</span>
                <span className="text-xs font-bold text-navy transition-transform group-hover:translate-x-1">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BeforeAfterSection() {
  return (
    <section id="beforeafter" className="bg-navy px-6 py-24 text-bone md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-sage">Proof of Restoration</span>
          <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
            From total loss to total <em className="italic">restoration</em>.
          </h2>
          <p className="mt-6 max-w-prose text-lg text-bone/60">
            We don't just clear the damage — we rebuild what mattered. Every project is documented for your insurance adjuster and your peace of mind. Drag the slider to see what 5 days of work can do.
          </p>

          <div className="mt-10 space-y-3">
            <CaseRow active title="Kitchen Main Line Burst — Calabasas" meta="Restored in 5 days · State Farm" />
            <CaseRow title="Electrical Fire Attic Recovery — Encino" meta="Restored in 14 days · Farmers" />
            <CaseRow title="Mold Remediation — Sherman Oaks" meta="Cleared in 8 days · Allstate" />
            <CaseRow title="Sewage Backup — Tarzana" meta="Restored in 3 days · Liberty Mutual" />
          </div>
        </div>

        <div>
          <BeforeAfter
            beforeSrc={beforeKitchen}
            afterSrc={afterKitchen}
            beforeAlt="Water-damaged kitchen before restoration"
            afterAlt="Fully restored modern kitchen after restoration"
          />
          <p className="mt-4 text-center text-[11px] font-bold uppercase tracking-[0.2em] text-bone/40">Drag to compare · Real project, real outcome</p>
        </div>
      </div>
    </section>
  );
}

function CaseRow({ active, title, meta }: { active?: boolean; title: string; meta: string }) {
  return (
    <div className={`flex items-start gap-4 border p-5 transition-all ${active ? "border-sage/40 bg-bone/5" : "border-transparent opacity-50 hover:opacity-100"}`}>
      <span className={`font-serif text-2xl ${active ? "text-sage" : "text-bone/20"}`}>●</span>
      <div>
        <h4 className="font-bold text-bone">{title}</h4>
        <p className="text-xs italic text-bone/40">{meta}</p>
      </div>
    </div>
  );
}

const STEPS = [
  { n: "01", t: "You call. A human answers.", d: "Live emergency specialist 24/7/365. No bots, no answering service — calm guidance from the first ring." },
  { n: "02", t: "We dispatch in 60 minutes.", d: "Our nearest fully-equipped crew is on the road within minutes, headed straight to your address." },
  { n: "03", t: "We assess & document.", d: "Infrared moisture mapping, photo logs, and full damage inventory — built for your insurance claim from minute one." },
  { n: "04", t: "We restore with daily updates.", d: "Drying, demo, cleaning and rebuild — with daily photo updates so you always know where things stand." },
  { n: "05", t: "Your home is yours again.", d: "Final walkthrough, clearance testing where required, and a 1-year workmanship guarantee in writing." },
];

function Process() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="mb-20 text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-emergency">What Happens Next</span>
          <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl">A calm path from <em className="italic">crisis</em> to restoration.</h2>
        </div>

        <ol className="space-y-12">
          {STEPS.map((s, i) => (
            <li key={s.n} className="grid grid-cols-[auto_1fr] gap-6 md:gap-12">
              <div className="flex flex-col items-center">
                <div className="grid size-12 place-items-center rounded-full border border-navy bg-bone font-mono text-xs font-bold text-navy">{s.n}</div>
                {i < STEPS.length - 1 && <div className="mt-3 w-px flex-1 bg-navy/10" />}
              </div>
              <div className="pb-8">
                <h3 className="font-serif text-2xl text-navy">{s.t}</h3>
                <p className="mt-2 max-w-prose text-navy/60">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const CARRIERS = ["STATE FARM", "ALLSTATE", "FARMERS", "LIBERTY MUTUAL", "GEICO", "TRAVELERS", "AIG", "AAA", "METLIFE", "NATIONWIDE", "MERCURY", "CHUBB"];

function Insurance() {
  return (
    <section id="insurance" className="border-y border-navy/5 bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-emergency">Insurance Concierge</span>
          <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl">We handle your <em className="italic">insurance</em>, you handle your family.</h2>
          <p className="mt-5 text-navy/60">
            We work directly with 12+ major carriers — filing documentation, talking to adjusters, and billing directly so you typically only pay your deductible.
          </p>
        </div>

        <div className="grid grid-cols-2 items-center gap-x-8 gap-y-10 md:grid-cols-3 lg:grid-cols-6">
          {CARRIERS.map((c) => (
            <div key={c} className="text-center font-serif text-base font-bold tracking-tighter text-navy/40 transition-colors hover:text-navy md:text-lg">
              {c}
            </div>
          ))}
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl gap-px overflow-hidden rounded-sm bg-navy/10 ring-1 ring-navy/10 md:grid-cols-3">
          {[
            { n: "01", t: "Document", d: "Photos, moisture readings, full inventory" },
            { n: "02", t: "File", d: "We talk to your adjuster directly" },
            { n: "03", t: "Bill", d: "Direct insurance billing — deductible only*" },
          ].map((x) => (
            <div key={x.n} className="bg-white p-8">
              <span className="font-mono text-[10px] font-bold tracking-widest text-emergency">STEP {x.n}</span>
              <h4 className="mt-3 font-serif text-xl text-navy">{x.t}</h4>
              <p className="mt-1 text-sm text-navy/60">{x.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const WHY = [
  { t: "60-Minute Response", d: "Guaranteed in writing. Most arrivals under 45 min." },
  { t: "Family-Owned, 25+ Years", d: "Locally rooted in the Valley since 1999." },
  { t: "Pet-Friendly Crews", d: "We protect your pets like our own." },
  { t: "Insurance Paperwork", d: "We handle the claim, you stay calm." },
  { t: "Local & Licensed", d: "Lic. #1018174 · IICRC #158246" },
  { t: "1-Year Workmanship", d: "Written guarantee on every restoration." },
];

function WhyUs() {
  return (
    <section id="about" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-xl">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-emergency">Why First to Respond</span>
          <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl">The <em className="italic">concierge-grade</em> restoration brand the Valley trusts at 2 AM.</h2>
        </div>
        <div className="grid grid-cols-1 gap-px bg-navy/5 ring-1 ring-navy/5 md:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w, i) => (
            <div key={w.t} className="group bg-bone p-10 transition-colors hover:bg-white">
              <span className="font-mono text-[10px] font-bold tracking-widest text-emergency">0{i + 1}</span>
              <h3 className="mt-4 font-serif text-xl text-navy">{w.t}</h3>
              <p className="mt-2 text-sm text-navy/60">{w.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className="bg-bone px-6 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div className="relative">
          <img src={teamPhoto} alt="The First to Respond Restoration crew" className="w-full rounded-sm object-cover ring-1 ring-navy/10" width={1600} height={1000} loading="lazy" />
          <div className="absolute -bottom-6 -right-6 hidden bg-emergency px-6 py-4 text-bone md:block">
            <div className="font-serif text-3xl font-medium">★ 5.0</div>
            <div className="text-[10px] font-bold uppercase tracking-widest">Across 400+ Reviews</div>
          </div>
        </div>
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-emergency">Meet the Team</span>
          <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl">Real crews. Real homes. <em className="italic">Real outcomes.</em></h2>
          <p className="mt-6 text-lg leading-relaxed text-navy/70">
            We're a family-operated team of IICRC-certified technicians who live in the same neighborhoods we serve. When you call us, you reach the same people who will be standing in your driveway within the hour.
          </p>
          <blockquote className="mt-10 border-l-2 border-emergency pl-6 font-serif text-xl italic text-navy/80">
            "They arrived within 40 minutes at 1 AM. By the time the sun was up, the water was gone and we knew exactly what came next. Concierge service in the middle of chaos."
            <footer className="mt-4 text-sm not-italic text-navy/50">— Sarah M., Calabasas · Google Review</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

const CITIES = ["Agoura Hills", "Burbank", "Calabasas", "Canoga Park", "Chatsworth", "Culver City", "Encino", "Glendale", "Granada Hills", "Hidden Hills", "Los Angeles", "Mission Hills", "North Hills", "North Hollywood", "Northridge", "Porter Ranch", "Reseda", "San Fernando", "Sherman Oaks", "Tarzana", "Van Nuys", "West Hills", "Westlake Village", "Winnetka", "Woodland Hills"];

function ServiceAreas() {
  return (
    <section className="border-y border-navy/5 bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-emergency">Service Areas</span>
          <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl">Serving the <em className="italic">Valley</em> & beyond.</h2>
          <p className="mt-4 text-navy/60">San Fernando Valley · Los Angeles · Ventura County · 25+ cities · 24/7/365</p>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {CITIES.map((c) => (
            <a key={c} href="#contact" className="group flex items-center gap-2 border-b border-navy/5 py-2 text-sm text-navy/70 transition-colors hover:text-navy">
              <span className="size-1 rounded-full bg-emergency/0 transition-colors group-hover:bg-emergency" />
              {c}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section id="contact" className="relative overflow-hidden bg-navy px-6 py-24 text-bone md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,oklch(0.62_0.21_38/0.18),transparent_60%)]" />
      <div className="relative mx-auto max-w-4xl text-center">
        <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-emergency">We're Standing By</span>
        <h2 className="mt-6 font-serif text-4xl leading-tight md:text-6xl">
          Call now, or tell us <em className="italic">what happened</em>.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-bone/60">
          A live emergency specialist is waiting. Average answer time: under 20 seconds. We dispatch the moment you hang up.
        </p>

        <div className="mt-12 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
          <a href={TEL} className="animate-pulse-soft flex flex-col items-center justify-center rounded-sm bg-emergency px-12 py-6 text-bone shadow-2xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] opacity-80">Emergency Hotline</span>
            <span className="text-3xl font-bold tracking-tight">{PHONE}</span>
          </a>
          <a href="#" className="rounded-sm border border-bone/20 px-10 py-6 font-semibold text-bone transition-colors hover:bg-bone/10">
            Open 30-Second Form
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy px-6 pt-20 pb-12 text-bone">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-sm bg-bone">
                <span className="font-serif text-xl font-bold text-navy">F</span>
              </div>
              <span className="font-serif text-xl font-bold tracking-tight">FIRST TO RESPOND</span>
            </div>
            <p className="mt-6 max-w-sm italic text-bone/40">
              "The concierge-grade restoration company Los Angeles trusts at 2 AM. Family-owned, locally rooted, insurance-savvy."
            </p>
            <a href={TEL} className="mt-8 inline-block font-serif text-3xl font-medium text-emergency">{PHONE}</a>
            <div className="mt-4 space-y-1 text-sm text-bone/60">
              <p>18412 Gault St, Reseda, CA 91335</p>
              <p>Available 24/7/365 · Lic. #1018174 · IICRC #158246</p>
            </div>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-bone/40">Services</h4>
            <ul className="mt-6 space-y-3 text-sm text-bone/70">
              {["Water Damage", "Fire & Smoke", "Mold Remediation", "Sewage Cleanup", "Storm Damage", "Biohazard"].map((x) => (
                <li key={x}><a href="#services" className="hover:text-bone">{x}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-bone/40">Service Areas</h4>
            <ul className="mt-6 space-y-3 text-sm text-bone/70">
              {["Woodland Hills", "Calabasas", "Encino", "Sherman Oaks", "Tarzana", "Northridge"].map((x) => (
                <li key={x}><a href="#" className="hover:text-bone">{x}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-bone/10 pt-8 md:flex-row">
          <p className="text-xs text-bone/30">© 2026 First to Respond Restoration. All rights reserved.</p>
          <div className="flex gap-6 text-[11px] font-bold uppercase tracking-[0.18em] text-bone/40">
            <a href="#" className="hover:text-sage">Reviews</a>
            <a href="#insurance" className="hover:text-sage">Insurance</a>
            <a href="#contact" className="hover:text-sage">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-[60] grid grid-cols-2 border-t border-bone/10 bg-navy text-bone shadow-2xl lg:hidden">
      <a href={TEL} className="flex flex-col items-center justify-center gap-0.5 bg-emergency py-4">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] opacity-80">Emergency Call</span>
        <span className="font-bold tracking-tight">{PHONE}</span>
      </a>
      <a href="#contact" className="flex flex-col items-center justify-center gap-0.5 py-4">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] opacity-60">Live Chat</span>
        <span className="font-bold">Get Help</span>
      </a>
    </div>
  );
}
