import type { BusinessInfo } from "@/types";

export const businessInfo: BusinessInfo = {
  name: "Coffee Leela",
  wordmarkTop: "Coffee",
  wordmarkBottom: "Leela",
  tagline: "Brewed with Love.",
  supportingLine: "A little coffee. A lot of moments.",
  neighbourhood: "Sector 3, Rajendra Nagar · Sahibabad",
  address: {
    line1: "Shop No. 11/154, UG 3, Sector 3",
    line2: "Rajendra Nagar, Sahibabad",
    cityStatePin: "Ghaziabad, Uttar Pradesh 201005",
    country: "India",
    full: "Shop No. 11/154, UG 3, Sector 3, Rajendra Nagar, Sahibabad, Ghaziabad, Uttar Pradesh 201005, India.",
  },
  links: {
    instagram: "https://www.instagram.com/meetatcoffeeleela_/",
    instagramHandle: "@meetatcoffeeleela_",
    googleBusinessProfile: "https://share.google/C6HbwqhuyJ3iwioRq",
    website: "https://coffeeleela.com/",
    googleMaps:
      "https://www.google.com/maps/search/?api=1&query=Coffee+Leela+Sector+3+Rajendra+Nagar+Sahibabad+Ghaziabad",
    googleMapsEmbed:
      "https://maps.google.com/maps?q=Coffee+Leela+Sector+3+Rajendra+Nagar+Sahibabad+Ghaziabad+201005&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
  contact: {
    phoneDisplay: "+91 98996 97788",
    phoneHref: "tel:+919899697788",
    phoneVerified: true,
    whatsappDisplay: "+91 98996 97788",
    whatsappHref: "https://wa.me/919899697788",
    whatsappVerified: true,
    emailPlaceholder: "Editable business email placeholder",
    emailHref: null,
    emailVerified: false,
  },
  hours: {
    summary: "Daily: 11:00 AM – 11:00 PM",
    entries: [
      { day: "Monday – Sunday", time: "11:00 AM – 11:00 PM" },
    ],
    verified: true,
    note: "Hours reflect public café listings — confirm holiday timings on Google or by calling ahead.",
  },
  story: {
    headline: "Desi warmth meets café culture, right in Rajendra Nagar.",
    intro:
      "From terracotta-served Cloud Coffee and Kala Khatta Espresso to signature pizzas, momos, and web-series sliders — Coffee Leela brings playful character to every table.",
    bodyPlaceholder:
      "Built around the phrase \"Brewed with Love.\", Coffee Leela is a neighbourhood café hangout in Sector 3, Rajendra Nagar, Sahibabad — pairing comforting hot and iced beverages with bold, shareable food plates and sweet finishes.",
    disclaimer:
      "Menu names and prices sourced directly from the official Coffee Leela menu PDF. Photography shown is editorial artwork until replaced with live café shots.",
  },
};
