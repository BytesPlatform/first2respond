import sWater from "@/assets/service-water.jpg";
import sFire from "@/assets/service-fire.jpg";
import sMold from "@/assets/service-mold.jpg";
import sStorm from "@/assets/service-storm.jpg";

export type ServiceSlug =
  | "water-damage"
  | "fire-smoke"
  | "mold-remediation"
  | "sewage-cleanup"
  | "storm-damage"
  | "commercial";

export interface Service {
  slug: ServiceSlug;
  code: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  hero: string;
  tag: string;
  warningSigns: string[];
  process: { n: string; t: string; d: string }[];
  faqs: { q: string; a: string }[];
}

export const SERVICES: Service[] = [
  {
    slug: "water-damage",
    code: "01",
    name: "Water Damage Restoration",
    shortName: "Water Damage",
    tagline: "Burst pipes, floods, leaks — extracted, dried, and rebuilt.",
    description:
      "Industrial drying, moisture mapping, and structural recovery after floods, burst pipes, slab leaks, and appliance overflows. We extract water within hours and dry the structure with calibrated equipment to prevent secondary mold and warping.",
    hero: sWater,
    tag: "Arrive in 45 min",
    warningSigns: [
      "Standing or pooling water on floors",
      "Sagging or stained ceilings",
      "Warped hardwood or buckled laminate",
      "Musty smell or visible humidity",
      "Sudden spike in your water bill",
      "Peeling paint or bubbling drywall",
    ],
    process: [
      {
        n: "01",
        t: "Emergency extraction",
        d: "Truck-mounted extractors remove standing water in the first 60 minutes on site.",
      },
      {
        n: "02",
        t: "Moisture mapping",
        d: "Infrared cameras and pin-meter readings map hidden moisture behind walls and under floors.",
      },
      {
        n: "03",
        t: "Structural drying",
        d: "Commercial dehumidifiers and air movers calibrated to your sq. footage — dried in 3–5 days, not 2 weeks.",
      },
      {
        n: "04",
        t: "Antimicrobial treatment",
        d: "EPA-registered antimicrobial applied to prevent mold colonization in affected materials.",
      },
      {
        n: "05",
        t: "Reconstruction",
        d: "Drywall, paint, flooring and trim restored to pre-loss condition — one team, fully accountable.",
      },
    ],
    faqs: [
      {
        q: "How fast does water damage cause mold?",
        a: "Mold can begin colonizing within 24–48 hours of water intrusion. That's why our 60-minute response window matters — every hour shaves days off your dry-out and saves materials.",
      },
      {
        q: "Will my homeowner's insurance cover this?",
        a: "Sudden and accidental water damage (burst pipe, appliance failure, supply-line break) is almost always covered. Gradual seepage and flooding are usually separate. We document everything so your claim has the best chance of approval.",
      },
      {
        q: "Do I need to move out during drying?",
        a: "Most of our projects let you stay in unaffected rooms. We contain the work area with poly barriers and run quiet equipment overnight. If your kitchen or only bathroom is affected, we'll help arrange ALE through your carrier.",
      },
      {
        q: "How long does the dry-out take?",
        a: "Average 3–5 days for residential water losses. Hardwood, plaster, or concrete slab losses may require 7–10 days. We monitor moisture daily and only stop when materials hit dry standard.",
      },
    ],
  },
  {
    slug: "fire-smoke",
    code: "02",
    name: "Fire & Smoke Damage Repair",
    shortName: "Fire & Smoke",
    tagline: "From soot to smell — total reset of your home after fire.",
    description:
      "Soot removal, thermal fogging, and odor neutralization to restore air and surfaces after structure fires, kitchen fires, and electrical events. We handle board-up, contents pack-out, structural cleaning, and full rebuild — in one accountable scope.",
    hero: sFire,
    tag: "24/7 Dispatch",
    warningSigns: [
      "Visible soot or char on walls/ceilings",
      "Lingering smoke odor",
      "Yellow staining on surfaces",
      "Damaged HVAC ductwork",
      "Heat-warped fixtures or finishes",
      "Water damage from firefighting efforts",
    ],
    process: [
      {
        n: "01",
        t: "Emergency board-up & tarping",
        d: "Secure the structure within hours — board up broken windows, tarp roof openings, prevent secondary damage.",
      },
      {
        n: "02",
        t: "Contents pack-out",
        d: "Photographed and inventoried — salvageable items cleaned offsite in a controlled environment.",
      },
      {
        n: "03",
        t: "Soot & smoke cleaning",
        d: "Chemical sponges, HEPA vacuuming, and surface-specific cleaning for every wall, ceiling, and fixture.",
      },
      {
        n: "04",
        t: "Odor neutralization",
        d: "Thermal fogging and hydroxyl treatment — molecular-level odor removal, not masking.",
      },
      {
        n: "05",
        t: "Reconstruction",
        d: "Demo, framing, drywall, paint, flooring — back to pre-loss condition with a single accountable team.",
      },
    ],
    faqs: [
      {
        q: "Can the smoke smell really be removed?",
        a: "Yes — at the molecular level. We use thermal fogging and hydroxyl generators, which break down odor compounds rather than masking them. Surface cleaning alone isn't enough; the smoke penetrates porous materials and HVAC systems.",
      },
      {
        q: "What about my furniture and belongings?",
        a: "Salvageable items are packed out, inventoried, photographed, and cleaned in a controlled offsite facility. Non-salvageable items are documented for your claim.",
      },
      {
        q: "How long until I can move back in?",
        a: "Mitigation typically takes 1–2 weeks. Full reconstruction depends on damage severity — anywhere from 3 weeks to several months. We give you a realistic timeline at the start, not at the end.",
      },
    ],
  },
  {
    slug: "mold-remediation",
    code: "03",
    name: "Mold Removal & Remediation",
    shortName: "Mold Remediation",
    tagline: "Contain. Remove. Verify. To medical-grade clearance.",
    description:
      "Containment, HEPA scrubbing, and independent third-party clearance testing — to medical-grade standards. We don't just remove what you see; we identify the moisture source and prevent return.",
    hero: sMold,
    tag: "IICRC Certified",
    warningSigns: [
      "Visible mold growth (any color)",
      "Persistent musty smell",
      "Allergy-like symptoms indoors",
      "Recent water damage event",
      "Discoloration on walls or ceilings",
      "Peeling wallpaper or bubbling paint",
    ],
    process: [
      {
        n: "01",
        t: "Assessment & testing",
        d: "Visual inspection, moisture readings, and optional air sampling sent to a certified lab.",
      },
      {
        n: "02",
        t: "Containment",
        d: "6-mil poly barriers with negative air pressure — no cross-contamination to the rest of the home.",
      },
      {
        n: "03",
        t: "Removal",
        d: "Affected materials carefully removed and bagged. HEPA-vacuumed and chemically treated surfaces.",
      },
      {
        n: "04",
        t: "Source correction",
        d: "We identify and address the moisture source — otherwise the mold comes back. Period.",
      },
      {
        n: "05",
        t: "Clearance testing",
        d: "Independent third-party testing confirms the space is mold-free before we close the project.",
      },
    ],
    faqs: [
      {
        q: "Is mold dangerous to my family?",
        a: "Mold exposure can cause respiratory issues, allergic reactions, and worsen asthma. Toxic varieties (like Stachybotrys) can have more serious effects. We treat every job as if it were affecting children, the elderly, and immunocompromised residents.",
      },
      {
        q: "Will insurance cover mold removal?",
        a: "Many policies have mold caps ($5K–$10K) unless the mold resulted from a covered water loss (like a recent burst pipe). We document everything to maximize coverage.",
      },
      {
        q: "Why third-party clearance testing?",
        a: "Self-clearance is a conflict of interest. We pay for an independent industrial hygienist to test post-remediation — so the result is trustworthy and admissible for real estate, legal, or medical purposes.",
      },
    ],
  },
  {
    slug: "sewage-cleanup",
    code: "04",
    name: "Sewage Damage Cleanup",
    shortName: "Sewage Cleanup",
    tagline: "Category 3 water — handled to medical-grade standards.",
    description:
      "Sewage backups are Category 3 (black water) — biohazardous and dangerous. Our IICRC-certified crews remove contaminated materials, sanitize affected surfaces with EPA-registered disinfectants, and restore the area to safe occupancy.",
    hero: sWater,
    tag: "Biohazard Certified",
    warningSigns: [
      "Sewage backup from toilet, tub, or floor drain",
      "Strong sewage odor",
      "Visible black/gray contaminated water",
      "Backed-up main sewer line",
      "Flooded basement after heavy rain",
    ],
    process: [
      {
        n: "01",
        t: "PPE & containment",
        d: "Crews in full PPE establish containment to protect unaffected areas.",
      },
      {
        n: "02",
        t: "Removal & extraction",
        d: "Contaminated water and porous materials (drywall, carpet, pad) removed and disposed of per hazmat regulations.",
      },
      {
        n: "03",
        t: "Disinfection",
        d: "EPA-registered hospital-grade disinfectants on every affected surface — multiple applications.",
      },
      {
        n: "04",
        t: "Drying & deodorizing",
        d: "Structural drying and odor neutralization to restore air quality and prevent secondary mold.",
      },
      {
        n: "05",
        t: "Restoration",
        d: "Drywall, flooring, and trim restored. Final inspection before re-occupancy.",
      },
    ],
    faqs: [
      {
        q: "Is sewage water really that dangerous?",
        a: "Yes. Sewage water (Category 3) contains pathogens, bacteria, viruses, and parasites. Direct exposure can cause serious illness. Never attempt sewage cleanup without certified PPE and disinfection protocols.",
      },
      {
        q: "What needs to be thrown away?",
        a: "Porous materials that absorbed sewage water (carpet, drywall below the waterline, insulation, particleboard) must be removed. Hard surfaces can be disinfected and salvaged.",
      },
      {
        q: "Does insurance cover sewage backup?",
        a: "Most policies require a separate 'water and sewer backup' rider for sewage backups from municipal lines. Internal plumbing failures are usually covered. We help you understand exactly what applies.",
      },
    ],
  },
  {
    slug: "storm-damage",
    code: "05",
    name: "Storm Damage Restoration",
    shortName: "Storm Damage",
    tagline: "Wind, rain, and flood — full structural recovery.",
    description:
      "Emergency tarping, board-up, water removal, and full structural recovery after wind, rain, and flood events. We respond to roof damage, fallen trees, broken windows, and large-loss flooding — and document everything for your carrier.",
    hero: sStorm,
    tag: "Insurance-Filed",
    warningSigns: [
      "Roof damage, missing shingles, or visible holes",
      "Broken windows or doors",
      "Water intrusion from wind-driven rain",
      "Fallen trees on the structure",
      "Power loss with sump pump failure",
    ],
    process: [
      {
        n: "01",
        t: "Emergency board-up & tarping",
        d: "Secure the structure first — prevent further water and security loss while we plan recovery.",
      },
      {
        n: "02",
        t: "Water removal",
        d: "Extract any standing water and start structural drying immediately.",
      },
      {
        n: "03",
        t: "Damage assessment",
        d: "Photo-documented inventory of structural and contents damage — built for your insurance claim.",
      },
      {
        n: "04",
        t: "Demo & mitigation",
        d: "Remove unsalvageable materials and dry the structure to industry standard before rebuild.",
      },
      {
        n: "05",
        t: "Full reconstruction",
        d: "Roof, framing, drywall, flooring — restored to pre-storm condition with one accountable team.",
      },
    ],
    faqs: [
      {
        q: "Should I tarp the roof myself?",
        a: "Only if it's safe and you're insured to do so. Our crews can tarp within hours and the temporary repair is documented for your claim — that often matters more than a DIY fix.",
      },
      {
        q: "Will insurance cover storm damage?",
        a: "Wind, rain, and hail damage are typically covered under standard homeowner's policies. Flood from outside surface water requires separate flood insurance. We help you understand which applies to your situation.",
      },
      {
        q: "How quickly should I act?",
        a: "Immediately. Continued water intrusion through a damaged roof or window will multiply your damage hourly. The first 24 hours determine whether you have a mitigation job or a major reconstruction.",
      },
    ],
  },
  {
    slug: "commercial",
    code: "06",
    name: "Commercial Restoration",
    shortName: "Commercial",
    tagline: "Minimize downtime. Maximize recovery. Keep doors open.",
    description:
      "Restaurants, offices, retail, multi-tenant. We work nights and weekends, coordinate with property managers and insurance, and prioritize getting your doors back open. Single-point-of-contact project management from first call to final walkthrough.",
    hero: sFire,
    tag: "Priority Dispatch",
    warningSigns: [
      "Water loss in a commercial space",
      "Fire damage requiring rapid reopening",
      "Multi-tenant building water/fire event",
      "HVAC contamination",
      "Required compliance/certification after damage",
    ],
    process: [
      {
        n: "01",
        t: "Rapid commercial dispatch",
        d: "Dedicated commercial crews who understand business-critical timelines.",
      },
      {
        n: "02",
        t: "Tenant & PM coordination",
        d: "Single point of contact handles tenants, property managers, building engineers, and your carrier.",
      },
      {
        n: "03",
        t: "After-hours mitigation",
        d: "Night and weekend work to keep your operation running through restoration.",
      },
      {
        n: "04",
        t: "Documented compliance",
        d: "All work documented for code compliance, health department, or franchise standards.",
      },
      {
        n: "05",
        t: "Reopen-ready handoff",
        d: "Final clearance, walkthrough, and certified reopening — done right the first time.",
      },
    ],
    faqs: [
      {
        q: "Can you work around our business hours?",
        a: "Yes. Most of our commercial mitigation is performed nights and weekends to keep your operation open. For major events, we coordinate a phased shutdown to minimize revenue loss.",
      },
      {
        q: "Do you work with our property manager and carrier?",
        a: "Always. We assign one project manager as a single point of contact who coordinates tenants, the property manager, your insurance, and our crews.",
      },
      {
        q: "What about specialty environments — restaurants, medical, retail?",
        a: "We hold the necessary certifications and follow the protocols required for restaurants (health department), medical (infection control), and retail (rapid reopen). Tell us your industry and we'll match the right crew.",
      },
    ],
  },
];

export const SECONDARY_SERVICES = [
  {
    name: "Emergency Mitigation",
    desc: "Board-up, tarp, water removal — keep small damage from becoming catastrophic.",
  },
  {
    name: "Hoarding & Biohazard Cleanup",
    desc: "Compassionate, certified cleanup of hoarding and biohazard scenes.",
  },
  {
    name: "Odor Removal",
    desc: "Thermal fogging, hydroxyl generators, and source-level deodorizing.",
  },
  { name: "Contents Pack-Out", desc: "Inventoried, photographed, restored offsite, and returned." },
];

export function getService(slug: ServiceSlug): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
