export interface HomepagePackage {
  title: string;
  description: string;
  highlights: string[];
}

export interface HomepageFaq {
  question: string;
  answer: string;
}

export const whatsappHref =
  "https://wa.me/995551181358?text=Hello%20Salam%20Georgia%20Tours%2C%20I%20want%20to%20plan%20a%20private%20Georgia%20trip.";

export const routeChips = ["Tbilisi", "Kazbegi", "Kakheti", "Gudauri", "Batumi"];

export const heroStats = [
  ["24/7", "WhatsApp support"],
  ["Private", "Driver-guide options"],
  ["Custom", "Family-friendly routes"],
] as const;

export const trustItems = [
  "Local Georgian planning",
  "Gulf-friendly travel support",
  "Private driver-guide options",
  "Flexible family routes",
  "Airport pickup available",
];

export const steps = [
  "Share your travel dates",
  "Tell us your family size and interests",
  "Receive a custom Georgia route",
  "Confirm private driver, transfers, and tours on WhatsApp",
];

export const packages: HomepagePackage[] = [
  {
    title: "3-Day Georgia Private Trip",
    description:
      "Best for first-time visitors who want Tbilisi, Mtskheta, Kazbegi, or Kakheti.",
    highlights: [
      "Tbilisi old town",
      "Mountain day trip",
      "Private driver option",
      "Airport pickup available",
    ],
  },
  {
    title: "5-Day Georgia Family Trip",
    description:
      "Best for families who want a relaxed mix of city, mountains, nature, and local experiences.",
    highlights: [
      "Family-friendly pace",
      "Tbilisi + Kazbegi + Kakheti",
      "Flexible stops",
      "WhatsApp support",
    ],
  },
  {
    title: "7-Day Custom Georgia Tour",
    description:
      "Best for travelers who want a complete private Georgia experience with a fully flexible plan.",
    highlights: [
      "Custom route",
      "Driver-guide support",
      "Nature, mountains, wine region",
      "Hotel-area pickup",
    ],
  },
];

export const comfortItems = [
  "Halal-friendly food guidance",
  "Restaurant suggestions depending on your route",
  "Comfortable private transport",
  "Flexible stops for families",
  "Family-friendly pacing",
  "Hotel pickup",
  "Avoiding rushed group tours",
];

export const faqs: HomepageFaq[] = [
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
];
