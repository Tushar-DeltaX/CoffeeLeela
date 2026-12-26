"use client";

const ITEMS = [
  "Brewed With Love",
  "Desi Hot Cloud Coffee · ₹99+",
  "Kala Khatta Espresso",
  "Lotus Biscoff Shake",
  "Leela Extravaganza Pizza",
  "Sacred Games Slider",
  "Kurkure Momos",
  "Hot Chocolate Fudge",
  "Sector 3 · Sahibabad",
];

/**
 * High-contrast condensed poster ticker ribbon bridging the Hero and Showcase.
 * Smooth infinite marquee that pauses on hover and disables under reduced motion.
 */
export function EditorialTicker() {
  return (
    <div
      className="group relative overflow-hidden border-y border-border-strong bg-[#410B1F] py-3.5 text-[#F6EDE3] select-none"
      aria-label="Coffee Leela signature menu highlights"
    >
      <div className="ticker-track flex w-max items-center gap-10">
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-10 whitespace-nowrap font-display text-sm font-bold uppercase tracking-[0.2em] sm:text-base"
          >
            <span className={item.includes("Brewed") ? "text-[#E31837]" : ""}>
              {item}
            </span>
            <span
              className="h-2 w-2 rotate-45 bg-[#E31837]"
              aria-hidden="true"
            />
          </span>
        ))}
      </div>
    </div>
  );
}
