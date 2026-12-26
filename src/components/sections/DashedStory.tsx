"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

/**
 * Exact dashed-trail storytelling section from the reference video (00:07–00:11):
 * Left bold headline + sharp button, curved dashed crimson SVG line drawing on scroll,
 * connecting to a slightly tilted editorial photograph.
 */
export function DashedStory() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 35%"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 0.7], [0, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-6, 3]);

  return (
    <section
      id="story"
      ref={ref}
      className="relative overflow-hidden py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
        {/* LEFT COPY */}
        <div className="relative z-10 space-y-6 lg:col-span-5">
          <span className="inline-block border border-border-strong px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.22em] text-ink">
            Our Craft
          </span>

          <h2 className="font-poster text-[clamp(3rem,6.5vw,5.4rem)] uppercase leading-[0.9] tracking-[-0.01em] text-ink">
            Crafted To
            <br />
            <span className="text-accent">Feel Real</span>
          </h2>

          <p className="max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
            From terracotta-served desi hot Cloud Coffee in Rajendra Nagar to bold Kala Khatta
            espresso spritzes and crispy late-evening momos — every order is made warm, honest,
            and unhurried.
          </p>

          <Link href="/menu" className="btn-editorial">
            <span>View Full Menu</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* CENTER DASHED CRIMSON PATH (Desktop) */}
        <div className="pointer-events-none hidden lg:col-span-3 lg:flex items-center justify-center">
          <svg
            viewBox="0 0 240 160"
            className="w-full overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <motion.path
              d="M -20 110 C 40 140, 70 15, 130 55 C 180 88, 200 120, 260 60"
              stroke="#E31837"
              strokeWidth="2.5"
              strokeDasharray="8 8"
              strokeLinecap="round"
              style={{ pathLength }}
            />
          </svg>
        </div>

        {/* RIGHT TILTED FLOATING PHOTO */}
        <div className="flex justify-center lg:col-span-4 lg:justify-end">
          <motion.div
            style={{ rotate }}
            className="relative aspect-square w-full max-w-[360px] overflow-hidden border-[6px] border-surface bg-[#1D0810] shadow-medium"
          >
            <Image
              src="/images/coffee-preparation.jpg"
              alt="Close-up espresso pour with golden tiger-stripe crema"
              fill
              sizes="(max-width: 1024px) 90vw, 360px"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1D0810]/80 via-transparent to-transparent p-4">
              <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#F6EDE3]">
                Fresh Extraction · Daily
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
