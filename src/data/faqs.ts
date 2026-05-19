export interface FAQ {
  q: string;
  a: string;
  category: "emergency" | "insurance" | "process" | "services" | "general";
}

export const FAQS: FAQ[] = [
  // Emergency
  {
    category: "emergency",
    q: "How fast can you actually arrive?",
    a: "Our written guarantee is 60 minutes. In practice, our average response across the San Fernando Valley is 47 minutes — and we'll give you a real-time ETA from the moment you hang up.",
  },
  {
    category: "emergency",
    q: "Are you really available 24/7?",
    a: "Yes — 24/7/365. Holidays, nights, weekends. A live emergency specialist (not an answering service) answers in under 20 seconds.",
  },
  {
    category: "emergency",
    q: "What should I do before the crew arrives?",
    a: "If safe: shut off the water main (water loss), kill the breaker (electrical), or get out and stay out (fire). Don't enter standing water. Don't disturb mold. We'll guide you on the phone — call first.",
  },
  {
    category: "emergency",
    q: "What if it's not a true emergency?",
    a: "Call us anyway. We'll talk you through it, give honest advice, and schedule a non-emergency assessment if appropriate. No pressure, no upsell.",
  },

  // Insurance
  {
    category: "insurance",
    q: "Do you bill insurance directly?",
    a: "Yes. We work with 12+ major carriers (State Farm, Allstate, Farmers, Liberty Mutual, and more) and bill them directly so you typically only pay your deductible. We also handle the documentation and adjuster calls for you.",
  },
  {
    category: "insurance",
    q: "What happens if my insurance denies the claim?",
    a: "We provide a clear, photo-documented scope and pricing so you always know what to expect. If a claim is denied or you choose to pay out of pocket, we'll work with you on a payment plan.",
  },
  {
    category: "insurance",
    q: "Do you work with my specific insurance company?",
    a: "Almost certainly. We're on the preferred-vendor list of most major carriers. If we're not, we work as your contractor of choice — your policy gives you the right to choose who restores your home.",
  },
  {
    category: "insurance",
    q: "Will making a claim raise my premium?",
    a: "We aren't insurance brokers, but in our experience: a single-event, sudden-and-accidental claim rarely raises premiums significantly. Multiple claims in a short window can. Your agent is the right person to ask.",
  },

  // Process
  {
    category: "process",
    q: "Are you licensed, insured, and certified?",
    a: "Fully. CSLB Lic. #1018174, IICRC-certified firm (#158246), EPA Lead-Safe, and carrying full general liability + workers' compensation insurance. Documentation available on request.",
  },
  {
    category: "process",
    q: "Do you handle the rebuild, or just the mitigation?",
    a: "Both. We're a full-service restoration firm — drying, demo, mold remediation, structural repair, drywall, paint, flooring and final detail. One accountable team from the first call to the final walkthrough.",
  },
  {
    category: "process",
    q: "Do you provide photo documentation?",
    a: "Yes, daily. Every project gets a daily photo log shared with you and your adjuster. You always know what's happening in your home.",
  },
  {
    category: "process",
    q: "Do you offer a workmanship guarantee?",
    a: "Yes. Every restoration carries a 1-year workmanship guarantee in writing. If something we did fails within that period, we fix it — no questions.",
  },

  // Services
  {
    category: "services",
    q: "How fast does water damage cause mold?",
    a: "Mold can begin colonizing within 24–48 hours of water intrusion. That's why our 60-minute response window matters — every hour shaves days off your dry-out and saves materials.",
  },
  {
    category: "services",
    q: "Can the smoke smell really be removed?",
    a: "Yes — at the molecular level. We use thermal fogging and hydroxyl generators, which break down odor compounds rather than masking them. Surface cleaning alone isn't enough; the smoke penetrates porous materials and HVAC systems.",
  },
  {
    category: "services",
    q: "Is mold dangerous to my family?",
    a: "Mold exposure can cause respiratory issues, allergic reactions, and worsen asthma. Toxic varieties (like Stachybotrys) can have more serious effects. We treat every job as if it were affecting children, the elderly, and immunocompromised residents.",
  },
  {
    category: "services",
    q: "What is Category 3 water (sewage)?",
    a: "Category 3 (black water) contains pathogens, bacteria, viruses, and parasites — sewage backups, toilet overflows beyond the bowl, and floodwater from outside. Never clean this yourself. Certified PPE and EPA-registered disinfectants are required.",
  },

  // General
  {
    category: "general",
    q: "What areas do you serve?",
    a: "San Fernando Valley, Greater Los Angeles, and Ventura County. 25+ cities including Calabasas, Encino, Sherman Oaks, Tarzana, Woodland Hills, Northridge, Burbank, Glendale, and surrounding communities.",
  },
  {
    category: "general",
    q: "How long have you been in business?",
    a: "Since 1999 — 25+ years as a family-owned and operated restoration company. We live in the neighborhoods we serve.",
  },
  {
    category: "general",
    q: "Do you serve commercial properties?",
    a: "Yes. Restaurants, offices, retail, multi-tenant buildings, and medical. We work nights and weekends to minimize downtime and coordinate with property managers and tenants.",
  },
];

export const FAQ_CATEGORIES = [
  { id: "emergency", label: "Emergency Response" },
  { id: "insurance", label: "Insurance & Billing" },
  { id: "process", label: "Our Process" },
  { id: "services", label: "Services" },
  { id: "general", label: "General" },
] as const;
