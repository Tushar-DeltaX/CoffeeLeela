import { Suspense } from "react";
import type { Metadata } from "next";
import { MenuPageClient } from "@/components/menu/MenuPageClient";

export const metadata: Metadata = {
  title: "Menu — Coffee Leela | Official Beverages, Food & Desserts",
  description:
    "Browse the complete 17-page Coffee Leela menu in Sector 3, Rajendra Nagar, Sahibabad — Cloud Coffee, Iced Specials, Pizzas, Pastas, Momos, Sliders, Burgers & Desserts.",
};

export default function MenuPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-bg font-display text-sm font-bold uppercase tracking-[0.2em] text-ink">
          Loading Coffee Leela Menu…
        </div>
      }
    >
      <MenuPageClient />
    </Suspense>
  );
}
