import type { EventItem } from "@/types";

/**
 * Editable demonstration event & seasonal offer entries.
 * Do NOT publish these as active promotions — replace with real dates,
 * pricing, and verified Coffee Leela announcements in `src/data/events.ts`.
 */
export const eventsData: EventItem[] = [
  {
    id: "demo-event-1",
    title: "Seasonal Pour & Pairing Showcase",
    eyebrow: "Featured Demonstration",
    category: "Seasonal Offer",
    dateLabel: "Sample Slot · Add verified dates",
    summary:
      "Placeholder layout for Coffee Leela's headline seasonal drink release, festive collaboration, or limited-time café pairing.",
    details:
      "This entry is strictly a demonstration card showing how a featured seasonal release or campaign modal behaves. Replace the title, dates, terms, and imagery with verified details from the Coffee Leela team before publishing.",
    image: "/images/coffee-preparation.jpg",
    imageAlt: "Espresso extraction close-up representing a seasonal showcase placeholder",
    isFeatured: true,
    isDemo: true,
    ctaLabel: "Preview details",
  },
  {
    id: "demo-event-2",
    title: "Neighbourhood Acoustic Evening",
    eyebrow: "Demonstration Entry",
    category: "Event",
    dateLabel: "Sample Slot · Add schedule",
    summary:
      "Reserved template card for live music evenings, open-mic gatherings, or community meetups hosted in Rajendra Nagar.",
    details:
      "Demonstration placeholder only — no event is currently scheduled or accepting bookings on this frontend preview. Update with confirmed dates, seating info, and RSVP instructions when verified.",
    image: "/images/cafe-atmosphere.jpg",
    imageAlt: "Warm evening café lighting representing an event placeholder",
    isFeatured: false,
    isDemo: true,
    ctaLabel: "Preview details",
  },
  {
    id: "demo-event-3",
    title: "Brewing Session & Tasting Note",
    eyebrow: "Demonstration Entry",
    category: "Community",
    dateLabel: "Sample Slot · Add timing",
    summary:
      "Reserved template card for weekend coffee tastings, brewing workshops, or Instagram community announcements.",
    details:
      "Demonstration placeholder only. Replace with authentic Coffee Leela workshop details and direct Instagram or phone contact instructions before launch.",
    image: "/images/latte-art-pour.jpg",
    imageAlt: "Latte art pour representing a workshop placeholder",
    isFeatured: false,
    isDemo: true,
    ctaLabel: "Preview details",
  },
];
