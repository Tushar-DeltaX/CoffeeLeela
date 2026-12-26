"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Instagram, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { businessInfo } from "@/data/business";
import type { ThemeMode } from "@/types";

interface FooterProps {
  theme?: ThemeMode;
  mounted?: boolean;
}

/**
 * Exact iconic Footer from frames 00:24–00:25 of the reference video:
 * - Top deep wine (#410B1F) band with two angled Coffee लीला branded showcase cards peeking out
 * - Warm cream middle band with logo + 3 compact link columns + social icons
 * - Massive tilted crimson (#E31837) edge-to-edge wordmark: "BREWED WITH LOVE"
 * - Crisp legal bottom bar
 */
export function Footer({ theme = "light", mounted = true }: FooterProps) {
  const year = new Date().getFullYear();
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wordmarkRef,
    offset: ["start end", "end start"],
  });
  const wordmarkX = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <footer className="relative overflow-hidden bg-bg text-ink">
      {/* TOP DEEP WINE BANNER WITH OVERLAPPING BRANDED CARDS (frame 00:24) */}
      <div className="relative h-44 w-full bg-[#410B1F] sm:h-56">
        <div className="mx-auto flex h-full max-w-[1440px] items-end justify-center gap-4 px-4">
          <div className="relative h-[88%] w-[44%] max-w-[230px] translate-y-2 -rotate-3 overflow-hidden border-[3px] border-[#F6EDE3]/30 shadow-medium transition-transform duration-500 ease-editorial hover:-translate-y-2 hover:rotate-0">
            <Image
              src="/images/cloud-coffee.jpg"
              alt="Coffee Leela Cloud Coffee"
              fill
              sizes="230px"
              className="object-cover"
            />
            <div className="absolute bottom-2 left-2 bg-[#410B1F]/90 px-2.5 py-1">
              <BrandLogo tone="light" className="h-3.5 w-auto" />
            </div>
          </div>

          <div className="relative h-[96%] w-[44%] max-w-[230px] translate-y-1 rotate-3 overflow-hidden border-[3px] border-[#F6EDE3]/30 shadow-medium transition-transform duration-500 ease-editorial hover:-translate-y-2 hover:rotate-0">
            <Image
              src="/images/food-collection.jpg"
              alt="Coffee Leela Pizza and Kitchen"
              fill
              sizes="230px"
              className="object-cover"
            />
            <div className="absolute bottom-2 left-2 bg-[#410B1F]/90 px-2.5 py-1">
              <BrandLogo tone="light" className="h-3.5 w-auto" />
            </div>
          </div>
        </div>
      </div>

      {/* MIDDLE CREAM NAVIGATION ROW */}
      <div className="mx-auto max-w-[1440px] px-5 pt-14 sm:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Logo */}
          <div className="md:col-span-3">
            <Link href="/" aria-label="Coffee Leela Home" className="inline-block">
              <BrandLogo theme={theme} mounted={mounted} className="h-11 w-auto sm:h-12" />
            </Link>
            <p className="mt-3 max-w-[220px] text-xs leading-relaxed text-ink-soft">
              Shop No. 11/154, UG 3, Sector 3, Rajendra Nagar, Sahibabad, Ghaziabad 201005.
            </p>
          </div>

          {/* 3 compact link columns matching reference */}
          <div className="grid grid-cols-3 gap-6 md:col-span-6">
            <div>
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-ink">
                Beverages
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-ink-muted">
                <li><Link href="/menu?group=beverages" className="hover:text-accent">Cloud Coffee</Link></li>
                <li><Link href="/menu?group=beverages" className="hover:text-accent">Iced Specials</Link></li>
                <li><Link href="/menu?group=beverages" className="hover:text-accent">Frappes &amp; Shakes</Link></li>
                <li><Link href="/menu?group=beverages" className="hover:text-accent">All Drinks</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-ink">
                Food
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-ink-muted">
                <li><Link href="/menu?group=food" className="hover:text-accent">Special Pizza</Link></li>
                <li><Link href="/menu?group=food" className="hover:text-accent">Pasta &amp; Sliders</Link></li>
                <li><Link href="/menu?group=food" className="hover:text-accent">Momos &amp; Buckets</Link></li>
                <li><Link href="/menu?group=desserts" className="hover:text-accent">Desserts</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-ink">
                Café
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-ink-muted">
                <li><a href="/#story" className="hover:text-accent">Our Story</a></li>
                <li><a href="/#gallery" className="hover:text-accent">Gallery</a></li>
                <li><a href="/#visit" className="hover:text-accent">Visit Us</a></li>
                <li>
                  <a
                    href={businessInfo.links.googleBusinessProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent"
                  >
                    Google Reviews
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Right circular social icons */}
          <div className="flex items-center gap-2.5 md:col-span-3 md:justify-end">
            <a
              href={businessInfo.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Coffee Leela Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-ink transition-colors hover:border-accent hover:bg-accent hover:text-white"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
            </a>
            {businessInfo.contact.phoneHref ? (
              <a
                href={businessInfo.contact.phoneHref}
                aria-label="Call Coffee Leela"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-ink transition-colors hover:border-accent hover:bg-accent hover:text-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
            <a
              href={businessInfo.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Coffee Leela Google Maps"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-ink transition-colors hover:border-accent hover:bg-accent hover:text-white"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* MASSIVE TILTED CRIMSON EDGE-TO-EDGE POSTER STATEMENT (exact frame 00:25!) */}
      <div ref={wordmarkRef} className="relative mt-10 overflow-hidden py-6 sm:mt-14 sm:py-10">
        <motion.p
          style={{ x: wordmarkX }}
          aria-hidden="true"
          className="origin-center -rotate-[4.5deg] select-none whitespace-nowrap text-center font-poster text-[clamp(3.6rem,13.6vw,13.5rem)] uppercase leading-[0.82] tracking-[-0.02em] text-[#E31837] will-change-transform"
        >
          Brewed With Love
        </motion.p>
      </div>

      {/* BOTTOM LEGAL BAR */}
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 py-5 text-[11px] text-ink-soft sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p>© {year} {businessInfo.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <span>Sahibabad, Ghaziabad</span>
            <a
              href={businessInfo.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent"
            >
              {businessInfo.links.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
