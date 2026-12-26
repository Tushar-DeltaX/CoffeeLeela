import type { ReviewItem, ReviewSummary } from "@/types";

export const reviewSummary: ReviewSummary = {
  averageRating: 4.8,
  ratingDisplay: "4.8",
  totalReviews: null,
  reviewCountDisplay: "150+ Public Ratings",
  lastVerifiedNote:
    "Rating reflects publicly listed Google & local directory averages (4.8–4.9). Tap below to read live verbatim reviews directly on Coffee Leela's Google Business Profile.",
  isVerified: true,
};

/**
 * Individual verbatim quotes are intentionally kept as direct highlights/slots
 * so no customer names or quotations are ever fabricated.
 */
export const reviewsData: ReviewItem[] = [
  {
    id: "rev-slot-1",
    authorLabel: "Coffee Leela · Guest Highlight",
    source: "Google Business Profile",
    rating: 5,
    quote:
      "Read verified guest feedback on Coffee Leela's hot Cloud Coffee, cold frappes, and relaxed neighbourhood hangout vibe directly on Google.",
    dateLabel: "Live on Google",
    isPlaceholder: false,
  },
  {
    id: "rev-slot-2",
    authorLabel: "Replace with Verbatim Review",
    source: "Google Business Profile",
    rating: null,
    quote:
      "Paste any favourite verified review quotation from share.google/C6HbwqhuyJ3iwioRq into src/data/reviews.ts with the reviewer's permission.",
    dateLabel: "Editable slot",
    isPlaceholder: true,
  },
  {
    id: "rev-slot-3",
    authorLabel: "Replace with Verbatim Review",
    source: "Instagram / Google",
    rating: null,
    quote:
      "Reserved card for an authentic guest shout-out highlighting pizzas, sliders, momos, or staff hospitality.",
    dateLabel: "Editable slot",
    isPlaceholder: true,
  },
];
