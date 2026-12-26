"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

const SIGNATURES = [
  {
    name: "Cloud Classic",
    meta: "Desi Hot · Veg",
    price: "₹99+",
    image: "/images/cloud-coffee.jpg",
    alt: "Cloud Classic terracotta coffee",
    href: "/menu?group=beverages",
    brandedCup: true,
  },
  {
    name: "Orange Spritz",
    meta: "Special Iced · Veg",
    price: "₹189",
    image: "/images/iced-espresso-fusion.jpg",
    alt: "Orange Coffee Spritz",
    href: "/menu?group=beverages",
    brandedCup: true,
  },
  {
    name: "Leela Extravaganza",
    meta: "Must Try Pizza · Veg",
    price: "₹289+",
    image: "/images/food-collection.jpg",
    alt: "Leela Extravaganza Pizza",
    href: "/menu?group=food",
    brandedCup: false,
  },
  {
    name: "Hot Choc Fudge",
    meta: "Signature Dessert · Veg",
    price: "₹199",
    image: "/images/dessert-collection.jpg",
    alt: "Hot Chocolate Fudge dessert",
    href: "/menu?group=desserts",
    brandedCup: false,
  },
];

/**
 * Full-bleed deep wine-espresso (#410B1F) featured band matching 00:12–00:16 of the video.
 */
export function SignatureBand() {
  return (
    <section className="relative overflow-hidden bg-[#410B1F] py-20 text-[#F6EDE3] sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-xs font-bold uppercase tracking-[0.26em] text-[#E31837]">
            Signature Picks
          </p>
          <h2 className="mt-3 font-poster text-[clamp(3rem,7.2vw,6rem)] uppercase leading-[0.88] tracking-[-0.01em] text-[#F6EDE3]">
            Made To Be
            <br />
            Savoured
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SIGNATURES.map((item, idx) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
            >
              <Link
                href={item.href}
                className="group block overflow-hidden border border-[#F6EDE3]/16 bg-[#2A0714] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E31837]"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1D050E]/88 via-transparent to-transparent" />

                  {item.brandedCup ? (
                    <span className="absolute left-3 top-3 bg-[#410B1F]/88 px-2.5 py-1 backdrop-blur-sm">
                      <BrandLogo tone="light" className="h-4 w-auto" />
                    </span>
                  ) : null}

                  <span className="absolute right-3 top-3 bg-[#E31837] px-2.5 py-1 font-display text-xs font-bold tracking-wider text-white">
                    {item.price}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 p-5">
                  <div>
                    <h3 className="font-display text-xl font-bold uppercase tracking-[0.04em] text-[#F6EDE3]">
                      {item.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#F6EDE3]/68">{item.meta}</p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#E31837] transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link href="/menu" className="btn-editorial btn-editorial-light">
            <span>Browse All 100+ Items</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
