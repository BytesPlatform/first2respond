export const SITE = {
  name: "First to Respond Restoration",
  shortName: "First to Respond",
  tagline: "Premium 24/7 Emergency Restoration",
  phone: "(844) 721-0319",
  tel: "tel:8447210319",
  email: "dispatch@first2respond.com",
  address: {
    line1: "18412 Gault St",
    city: "Reseda",
    state: "CA",
    zip: "91335",
  },
  hours: "24/7/365 · Live Dispatch",
  license: "CSLB Lic. #1018174",
  iicrc: "IICRC #158246",
  rating: { stars: 5.0, count: 400 },
  founded: 1999,
  yearsInBusiness: 25,
} as const;

export const NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "FAQ", to: "/faq" },
  { label: "Resources", to: "/resources" },
  { label: "Contact", to: "/contact" },
] as const;
