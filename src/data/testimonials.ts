export interface Testimonial {
  q: string;
  n: string;
  c: string;
  r: number;
  service?: string;
  date?: string;
  source?: "Google" | "Yelp" | "BBB" | "Direct";
}

export const REVIEWS: Testimonial[] = [
  {
    q: "They arrived within 40 minutes at 1 AM. By the time the sun was up, the water was gone and we knew exactly what came next. Concierge service in the middle of chaos.",
    n: "Sarah M.",
    c: "Calabasas, CA",
    r: 5,
    service: "Water Damage",
    date: "Apr 2026",
    source: "Google",
  },
  {
    q: "Handled the insurance, the contractors, everything. We paid our deductible and got our home back. I cannot recommend them more highly.",
    n: "David K.",
    c: "Encino, CA",
    r: 5,
    service: "Fire & Smoke",
    date: "Mar 2026",
    source: "Google",
  },
  {
    q: "Daily photo updates. I never wondered what was happening. Genuinely the most professional crew we've worked with on any project.",
    n: "Priya R.",
    c: "Sherman Oaks, CA",
    r: 5,
    service: "Mold Remediation",
    date: "Mar 2026",
    source: "Yelp",
  },
  {
    q: "I called three companies. First to Respond was the only one who answered with a human at 2 AM. Made all the difference that night.",
    n: "Michael T.",
    c: "Tarzana, CA",
    r: 5,
    service: "Sewage Cleanup",
    date: "Feb 2026",
    source: "Google",
  },
  {
    q: "After our kitchen fire, they walked us through every step. Even talked to our adjuster on a Sunday. Family-run is no exaggeration — they treated us like family.",
    n: "Janet L.",
    c: "Woodland Hills, CA",
    r: 5,
    service: "Fire & Smoke",
    date: "Feb 2026",
    source: "Google",
  },
  {
    q: "Storm took out half our roof. They had a tarp up within two hours of the call and a full rebuild crew there by Monday. Five stars.",
    n: "Carlos V.",
    c: "Northridge, CA",
    r: 5,
    service: "Storm Damage",
    date: "Jan 2026",
    source: "Google",
  },
  {
    q: "We had mold from a slow leak we didn't catch. They did the testing, the removal, and the clearance — and the air feels different now. Truly thorough.",
    n: "Emily H.",
    c: "Studio City, CA",
    r: 5,
    service: "Mold Remediation",
    date: "Jan 2026",
    source: "Google",
  },
  {
    q: "Our restaurant flooded the night before a Friday dinner service. They worked through the night and we opened on time. That's why I'll never call anyone else.",
    n: "Andrew P.",
    c: "Burbank, CA",
    r: 5,
    service: "Commercial",
    date: "Dec 2025",
    source: "Direct",
  },
  {
    q: "Most professional, most communicative restoration team I've worked with in 20 years of property management. They make us look good.",
    n: "Rachel B.",
    c: "Glendale, CA",
    r: 5,
    service: "Commercial",
    date: "Dec 2025",
    source: "Google",
  },
];
