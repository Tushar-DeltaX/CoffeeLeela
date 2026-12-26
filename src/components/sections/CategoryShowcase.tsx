"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

const PANELS = [
  {
    id: "beverages",
    title: "Beverages",
    eyebrow: "Pages 1–7 · 55+ Drinks",
    copy: "Desi hot terracotta Cloud Coffee, Kala Khatta & Tonic Espresso spritzes, frappes, coolers & freak shakes.",
    cta: "Explore Beverages",
    href: "/menu?group=beverages",
    image: "/images/cloud-coffee.jpg",
    alt: "Terracotta teapot pouring hot desi Cloud Coffee",
    bgClass: "bg-[#410B1F] text-[#F6EDE3]",
    stampLogo: true,
    btnClass: "btn-editorial btn-editorial-light",
  },
  {
    id: "food",
    title: "Food & Desserts",
    eyebrow: "Pages 8–17 · 60+ Plates",
    copy: "Special pizzas, baked pastas, loaded fries, web-series sliders, momos, sharing buckets & warm brownies.",
    cta: "Explore Kitchen",
    href: "/menu?group=food",
    image: "/images/food-collection.jpg",
    alt: "Artisanal pizza and grilled sourdough sandwich",
    bgClass: "bg-[#2C1814] text-[#F6EDE3]",
    stampLogo: false,
    btnClass: "btn-editorial btn-editorial-light",
  },
];

/**
 * Exact 2-column tall split showcase matching the reference video:
 * Floating branded visuals + bold uppercase display titles + crimson-wipe CTA buttons.
 */
export function CategoryShowcase() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 sm:py-16 lg:px-10">
      <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
        {PANELS.map((panel, idx) => (
          <motion.article
            key={panel.id}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={`group relative flex min-h-[480px] flex-col justify-between overflow-hidden p-7 sm:min-h-[540px] sm:p-10 ${panel.bgClass}`}
          >
            {/* Subtle top copy */}
            <div className="relative z-10 flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-[0.22em] text-[#E31837]">
                  {panel.eyebrow}
                </p>
                <h2 className="mt-2 font-poster text-[clamp(2.8rem,5.5vw,4.8rem)] uppercase leading-[0.9] tracking-[-0.01em] text-[#F6EDE3]">
                  {panel.title}
                </h2>
              </div>

              {panel.stampLogo ? (
                <div className="hidden border border-[#F6EDE3]/25 bg-[#1B060E]/60 px-3 py-2 sm:block">
                  <BrandLogo tone="light" className="h-6 w-auto" />
                </div>
              ) : null}
            </div>

            {/* Tilted floating product frame with Coffee लीला branding sleeve */}
            <div className="relative mx-auto my-6 w-full max-w-[360px]">
              <div className="relative aspect-[4/3] overflow-hidden border-[3px] border-[#F6EDE3]/18 shadow-[0_26px_60px_rgba(0,0,0,0.48)] transition-transform duration-500 ease-editorial group-hover:-rotate-2 group-hover:scale-[1.03]">
                <Image
                  src={panel.image}
                  alt={panel.alt}
                  fill
                  sizes="(max-width: 768px) 90vw, 380px"
                  className="object-cover"
                />
                {/* Subtle printed Coffee लीला cup-sleeve watermark badge */}
                <div className="absolute bottom-3 left-3 bg-[#410B1F]/88 px-3 py-1.5 backdrop-blur-sm">
                  <BrandLogo tone="light" className="h-4 w-auto" />
                </div>
              </div>
            </div>

            {/* Bottom copy & sharp button */}
            <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-xs text-sm leading-relaxed text-[#F6EDE3]/80">
                {panel.copy}
              </p>
              <Link href={panel.href} className={`${panel.btnClass} shrink-0`}>
                <span>{panel.cta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
