// ─── Interfaces ──────────────────────────────────────────────────────────────

export interface NavLink {
  href: string;
  label: string;
}

export interface Step {
  title: string;
  desc: string;
}

export interface Package {
  id: string;
  days: string;
  title: string;
  description: string;
  highlights: string[];
  featured?: boolean;
  whatsappMessage: string;
}

export interface ComfortFeature {
  title: string;
  desc: string;
}

export interface Destination {
  name: string;
  tag: string;
  desc: string;
}

export interface Faq {
  question: string;
  answer: string;
}

// ─── Nav ─────────────────────────────────────────────────────────────────────

export const navLinks: NavLink[] = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#private-trips", label: "Private trips" },
  { href: "#comfort", label: "Comfort" },
  { href: "#plan-trip", label: "Plan your trip" },
  { href: "#faq", label: "FAQ" },
];

// ─── Trust strip ─────────────────────────────────────────────────────────────

export const trustItems: string[] = [
  "Local Georgian planning",
  "Gulf-friendly travel support",
  "Private driver-guide options",
  "Flexible family routes",
  "Airport pickup available",
];

// ─── Experience steps ─────────────────────────────────────────────────────────

export const steps: Step[] = [
  {
    title: "Share your travel dates",
    desc: "Tell us when you plan to arrive and how many days you have in Georgia.",
  },
  {
    title: "Tell us your family size and interests",
    desc: "Mountains, history, wine region, family activities — we shape the route around you.",
  },
  {
    title: "Receive a custom Georgia route",
    desc: "We suggest a private Georgia itinerary that fits your travel style and hotel area.",
  },
  {
    title: "Confirm on WhatsApp",
    desc: "Confirm your private driver, transfers, and tours on WhatsApp before you arrive.",
  },
];

// ─── Packages ─────────────────────────────────────────────────────────────────

export const packages: Package[] = [
  {
    id: "3-day",
    days: "3 days",
    title: "3-Day Georgia Private Trip",
    description:
      "Best for first-time visitors who want Tbilisi, Mtskheta, Kazbegi, or Kakheti.",
    highlights: [
      "Tbilisi old town",
      "Mountain day trip",
      "Private driver option",
      "Airport pickup available",
    ],
    whatsappMessage:
      "Hello Salam Georgia Tours, I am interested in the 3-Day Georgia Private Trip. Please help me plan it.",
  },
  {
    id: "5-day",
    days: "5 days",
    title: "5-Day Georgia Family Trip",
    description:
      "Best for families who want a relaxed mix of city, mountains, nature, and local experiences.",
    highlights: [
      "Family-friendly pace",
      "Tbilisi + Kazbegi + Kakheti",
      "Flexible stops",
      "WhatsApp support",
    ],
    featured: true,
    whatsappMessage:
      "Hello Salam Georgia Tours, I am interested in the 5-Day Georgia Family Trip. Please help me plan it.",
  },
  {
    id: "7-day",
    days: "7 days",
    title: "7-Day Custom Georgia Tour",
    description:
      "Best for travelers who want a complete private Georgia experience with a fully flexible plan.",
    highlights: [
      "Custom route",
      "Driver-guide support",
      "Nature, mountains, wine region",
      "Hotel-area pickup",
    ],
    whatsappMessage:
      "Hello Salam Georgia Tours, I am interested in the 7-Day Custom Georgia Tour. Please help me plan it.",
  },
];

// ─── Comfort features ─────────────────────────────────────────────────────────

export const comfortFeatures: ComfortFeature[] = [
  {
    title: "Halal-friendly food guidance",
    desc: "We suggest restaurants and food options depending on your route and city.",
  },
  {
    title: "Private comfortable transport",
    desc: "A dedicated private vehicle for your family — no shared group buses.",
  },
  {
    title: "Flexible family pace",
    desc: "Stops and timing shaped around your family's comfort, not a fixed group schedule.",
  },
  {
    title: "Hotel and airport pickup",
    desc: "We arrange pickup from your hotel or airport, wherever you are arriving from.",
  },
  {
    title: "WhatsApp support throughout",
    desc: "Reach us on WhatsApp before you arrive and during your trip in Georgia.",
  },
  {
    title: "No rushed group tours",
    desc: "Your itinerary is private and flexible — you set the pace.",
  },
];

// ─── Destinations ─────────────────────────────────────────────────────────────

export const destinations: Destination[] = [
  {
    name: "Tbilisi",
    tag: "Capital city",
    desc: "Georgia's charming capital with cobblestone old town streets, warm café culture, and historic neighborhoods.",
  },
  {
    name: "Kazbegi",
    tag: "Mountains",
    desc: "A scenic mountain town near the Caucasus peaks — perfect for mountain views and highland air.",
  },
  {
    name: "Gudauri",
    tag: "Snow & hiking",
    desc: "Georgia's mountain resort area, popular for snow in winter and scenic hiking in summer.",
  },
  {
    name: "Kakheti",
    tag: "Wine region",
    desc: "The wine region of Georgia, with vineyard valleys, ancient monasteries, and open countryside.",
  },
  {
    name: "Mtskheta",
    tag: "History",
    desc: "Georgia's ancient capital — a short drive from Tbilisi, full of UNESCO heritage sites.",
  },
  {
    name: "Batumi",
    tag: "Black Sea coast",
    desc: "Georgia's coastal city with a seafront promenade, modern hotels, and beaches.",
  },
];

// ─── Interests (form chips) ───────────────────────────────────────────────────

export const interests: string[] = [
  "Mountains",
  "Tbilisi",
  "Nature",
  "Snow",
  "Shopping",
  "Halal-friendly food",
  "History",
  "Wine region",
  "Family activities",
];

// ─── FAQs ─────────────────────────────────────────────────────────────────────

export const faqs: Faq[] = [
  {
    question: "Is Georgia good for Gulf families?",
    answer:
      "Yes. Georgia is popular with Gulf travelers because it is close, scenic, family-friendly, and easy to explore with private transport.",
  },
  {
    question: "Can you arrange a private driver?",
    answer:
      "Yes. We can help with private driver-guide support for airport transfers, day trips, and multi-day tours.",
  },
  {
    question: "Can you help with halal-friendly food options?",
    answer:
      "Yes. We can suggest halal-friendly restaurants and food options depending on your route and travel plan.",
  },
  {
    question: "Do you offer fixed packages or custom trips?",
    answer:
      "Both. You can choose a suggested private trip or request a fully custom itinerary.",
  },
  {
    question: "How do I book?",
    answer:
      "Send your travel details through the form or WhatsApp, and we will help you plan the best route.",
  },
  {
    question: "Do you arrange airport pickup?",
    answer:
      "Yes. Airport pickup can be included depending on your arrival time and travel plan.",
  },
];
