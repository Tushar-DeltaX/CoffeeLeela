"use client";

import { useState } from "react";
import { ArrowUpRight, Quote, Star } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import BounceCards from "@/components/reactbits/BounceCards";
import { businessInfo } from "@/data/business";
import { reviewSummary } from "@/data/reviews";

const SPOTLIGHTS = [
  {
    src: "/images/cloud-coffee.jpg",
    alt: "Cloud Coffee highlight",
    tag: "Signature Pour",
    title: "Desi Hot Cloud Coffee",
    note: "Read live Google guest feedback about our terracotta-served hot Cloud Coffee & soothing hangout vibe.",
  },
  {
    src: "/images/iced-espresso-fusion.jpg",
    alt: "Iced espresso fusion highlight",
    tag: "Cold Favourites",
    title: "Kala Khatta & Spritzes",
    note: "Guests explore bold espresso fusions, chilled frappes, and refreshing coolers all evening.",
  },
  {
    src: "/images/coffee-hero.jpg",
    alt: "Coffee Leela evening iced coffee",
    tag: "4.8★ Rated Café",
    title: "Rajendra Nagar Hangout",
    note: "Over 150+ public directory ratings celebrating warm hospitality and budget-friendly café comfort.",
  },
  {
    src: "/images/cafe-momos-burger.jpg",
    alt: "Momos and burger table highlight",
    tag: "Kitchen Must-Tries",
    title: "Momos, Sliders & Burgers",
    note: "From Kurkure Momos to web-series sliders like Sacred Games & Panchayat — built to share.",
  },
  {
    src: "/images/dessert-collection.jpg",
    alt: "Chocolate dessert highlight",
    tag: "Sweet Finishes",
    title: "Brownies & Affogato",
    note: "End the evening with Hot Chocolate Fudge, sizzling Brownie Sundaes, or espresso-drowned Affogato.",
  },
];

/**
 * Guest Voices / Testimonials powered by React Bits <BounceCards />.
 * Keeps full honesty: zero fabricated customer names or quotations — highlights
 * link directly to live verified Google reviews on share.google/C6HbwqhuyJ3iwioRq.
 */
export function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(2);
  const current = SPOTLIGHTS[activeIdx] ?? SPOTLIGHTS[0];

  return (
    <section
      id="reviews"
      className="overflow-hidden border-t border-border bg-[#410B1F] py-20 text-[#F6EDE3] sm:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
        {/* LEFT — Rating Summary + Live Card Note */}
        <div className="space-y-6 lg:col-span-5">
          <div className="flex items-center gap-3">
            <span className="border border-[#E31837] bg-[#E31837] px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-white">
              Guest Voices
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#F6EDE3]/90">
              <Star className="h-3.5 w-3.5 fill-[#E31837] text-[#E31837]" aria-hidden="true" />
              {reviewSummary.ratingDisplay} / 5.0 · {reviewSummary.reviewCountDisplay}
            </span>
          </div>

          <h2 className="font-poster text-[clamp(2.8rem,5.8vw,4.8rem)] uppercase leading-[0.88] text-[#F6EDE3]">
            Loved By
            <br />
            <span className="text-[#E31837]">The Neighbourhood</span>
          </h2>

          {/* Dynamic highlight quote synced to clicked BounceCard */}
          <div className="min-h-[140px] border-l-2 border-[#E31837] bg-[#2A0714] p-5">
            <Quote className="h-4 w-4 text-[#E31837]" aria-hidden="true" />
            <AnimatePresence mode="wait">
              <motion.div
                key={current.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="mt-2"
              >
                <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#E31837]">
                  {current.tag} · {current.title}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#F6EDE3]/86">
                  {current.note}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <a
            href={businessInfo.links.googleBusinessProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial btn-editorial-light"
          >
            <span>Read Live Google Reviews</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* RIGHT — Interactive React Bits BounceCards Fan */}
        <div className="flex flex-col items-center justify-center lg:col-span-7">
          <BounceCards
            images={SPOTLIGHTS.map((s) => ({ src: s.src, alt: s.alt }))}
            containerWidth={620}
            containerHeight={340}
            cardSize={190}
            spread={82}
            rotation={11}
            arc={24}
            pushDistance={130}
            hoverScale={1.08}
            bounciness={0.62}
            animationDelay={0.2}
            animationStagger={0.07}
            borderWidth={5}
            borderColor="#F6EDE3"
            radius={22}
            shadow
            enableHover
            onCardClick={(idx) => setActiveIdx(idx)}
            className="mx-auto"
          />
          <p className="mt-4 font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#F6EDE3]/60">
            Hover to spread · Click any card to inspect
          </p>
        </div>
      </div>
    </section>
  );
}
