import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatMenuPrice(
  price: number | null,
  currency = "INR",
  fallback = "Price on visit"
): string {
  if (price === null || Number.isNaN(price)) {
    return fallback;
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}
