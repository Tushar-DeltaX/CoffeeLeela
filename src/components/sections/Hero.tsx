"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import LiquidDrag, { type LiquidDragItem } from "@/components/reactbits/LiquidDrag";

const HERO_SLIDES: LiquidDragItem[] = [
  {
    title: "CLOUD COFFEE",
    image: "/images/cloud-coffee.jpg",
    background: "#410B1F",
    color: "#F6EDE3",
    imageScale: 1.0,
    alt: "Signature terracotta hot Cloud Coffee pour",
  },
  {
    title: "ORANGE SPRITZ",
    image: "/images/iced-espresso-fusion.jpg",
    background: "#5A2418",
    color: "#F6EDE3",
    imageScale: 1.0,
    alt: "Citrus iced orange espresso spritz",
  },
  {
    title: "ICED ESPRESSO",
    image: "/images/coffee-hero.jpg",
    background: "#230E15",
    color: "#F6EDE3",
    imageScale: 1.0,
    alt: "Freshly prepared iced espresso under copper light",
  },
  {
    title: "CAFÉ KITCHEN",
    image: "/images/food-collection.jpg",
    background: "#351C14",
    color: "#F6EDE3",
    imageScale: 1.0,
    alt: "Artisanal pizza and grilled sourdough sandwich",
  },
];

/**
 * Full-bleed Hero powered by React Bits <LiquidDrag /> WebGL2 slideshow:
 * - Clean giant shader-refracted Anton titles above unobstructed photography
 * - Automated loop + drag, swipe, arrows, keyboard & dot jump navigation
 */
export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0];

  return (
    <section
      id="home"
      className="relative mt-[68px] flex h-[calc(100svh-68px)] min-h-[560px] max-h-[840px] w-full flex-col overflow-hidden bg-[#410B1F] sm:mt-[76px] sm:h-[calc(100svh-76px)]"
    >
      {/* Interactive WebGL2 LiquidDrag Slideshow */}
      <div className="relative min-h-0 w-full flex-1">
        <LiquidDrag
          items={HERO_SLIDES}
          initialIndex={0}
          duration={0.9}
          dragSensitivity={1.05}
          distortion={1.05}
          dispersion={1.0}
          shine={1.05}
          titleSize={1.05}
          imageSize={1.0}
          rotateImages={false}
          fontFamily="var(--font-anton), Impact, sans-serif"
          fontWeight={400}
          maxDpr={2}
          draggable
          keyboard
          showArrows
          showDots
          loop
          autoPlay
          autoPlayInterval={4200}
          onIndexChange={setActiveIndex}
          ariaLabel="Coffee Leela hero signature slideshow"
        />

        {/* Bottom-right tabular slide counter synced above dots */}
        <div className="pointer-events-none absolute bottom-10 right-6 z-20 hidden items-baseline gap-1 font-poster text-[#F6EDE3] sm:flex">
          <AnimatePresence mode="wait">
            <motion.span
              key={activeIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="text-2xl text-[#E31837]"
            >
              0{activeIndex + 1}
            </motion.span>
          </AnimatePresence>
          <span className="text-xs text-[#F6EDE3]/65">/ 0{HERO_SLIDES.length}</span>
        </div>

        {/* Compact accessible H1 / CTA overlay anchored bottom-left */}
        <div className="pointer-events-none absolute bottom-5 left-5 z-20 flex flex-col items-start gap-2.5 sm:bottom-7 sm:left-8 lg:left-10">
          <h1 className="sr-only">Coffee Leela — {current.title} — Brewed with Love.</h1>
          <div className="pointer-events-auto flex flex-wrap items-center gap-2.5">
            <Link href="/menu" className="btn-editorial btn-editorial-solid">
              <span>Explore Menu</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="#visit"
              className="btn-editorial btn-editorial-light bg-[#1D0810]/45 backdrop-blur-sm"
            >
              Find Our Café
            </a>
          </div>
          <p className="hidden text-[10px] font-medium uppercase tracking-[0.2em] text-[#F6EDE3]/72 sm:block">
            Drag, swipe or let it flow · Sector 3, Sahibabad
          </p>
        </div>
      </div>
    </section>
  );
}
