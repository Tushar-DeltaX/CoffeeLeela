export type ThemeMode = "dark" | "light";

export type MenuSectionGroup = "all" | "beverages" | "food" | "desserts";

export type MenuCategoryId =
  | "all"
  | "cloud-coffee"
  | "hot-coffee"
  | "iced-specials"
  | "cold-coffee"
  | "hot-chocolate"
  | "coolers"
  | "shakes"
  | "pizza"
  | "single-pizza"
  | "pasta"
  | "fries"
  | "quick-bites"
  | "sliders"
  | "garlic-bread"
  | "momos"
  | "buckets"
  | "burgers"
  | "sandwiches"
  | "fried-chicken"
  | "desserts";

export type MoodId = "refreshing" | "sweet" | "coffee-break" | "filling";

export type DietaryType = "veg" | "non-veg";

export interface PriceVariant {
  label: string;
  price: number;
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  group: Exclude<MenuSectionGroup, "all">;
  addOnNote?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, "all">;
  group: Exclude<MenuSectionGroup, "all">;
  description: string;
  /** Single base INR price (or lowest starting price when variants exist) */
  price: number;
  variants?: PriceVariant[];
  currency: string;
  image: string;
  imageAlt: string;
  moods: MoodId[];
  dietary: DietaryType;
  badge?: "MUST TRY" | "NEW EDITION" | "SIGNATURE";
  isFeatured?: boolean;
  addOnNote?: string;
  subGroup?: string;
}

export interface FeaturedCollection {
  id: "coffee-beverages" | "food" | "desserts";
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  imageAlt: string;
  targetCategory: MenuCategoryId;
  itemCountLabel: string;
}

export interface MoodOption {
  id: MoodId;
  label: string;
  subtitle: string;
  prompt: string;
  accentNote: string;
  iconName: "droplets" | "cake-slice" | "coffee" | "utensils";
}

export interface EventItem {
  id: string;
  title: string;
  eyebrow: string;
  category: "Event" | "Seasonal Offer" | "Community";
  dateLabel: string;
  summary: string;
  details: string;
  image: string;
  imageAlt: string;
  isFeatured: boolean;
  isDemo: boolean;
  ctaLabel: string;
}

export interface ReviewItem {
  id: string;
  authorLabel: string;
  source: string;
  rating: number | null;
  quote: string;
  dateLabel: string;
  isPlaceholder: boolean;
}

export interface ReviewSummary {
  averageRating: number | null;
  ratingDisplay: string;
  totalReviews: number | null;
  reviewCountDisplay: string;
  lastVerifiedNote: string;
  isVerified: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: "Coffee" | "Food" | "Atmosphere" | "Craft";
  image: string;
  imageAlt: string;
  aspect: "portrait" | "landscape" | "square";
  isEditorialPreview: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  needsVerification?: boolean;
}

export interface BusinessInfo {
  name: string;
  wordmarkTop: string;
  wordmarkBottom: string;
  tagline: string;
  supportingLine: string;
  neighbourhood: string;
  address: {
    line1: string;
    line2: string;
    cityStatePin: string;
    country: string;
    full: string;
  };
  links: {
    instagram: string;
    instagramHandle: string;
    googleBusinessProfile: string;
    website: string;
    googleMaps: string;
    googleMapsEmbed: string;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string | null;
    phoneVerified: boolean;
    whatsappDisplay: string;
    whatsappHref: string | null;
    whatsappVerified: boolean;
    emailPlaceholder: string;
    emailHref: string | null;
    emailVerified: boolean;
  };
  hours: {
    summary: string;
    entries: { day: string; time: string }[];
    verified: boolean;
    note: string;
  };
  story: {
    headline: string;
    intro: string;
    bodyPlaceholder: string;
    disclaimer: string;
  };
}
