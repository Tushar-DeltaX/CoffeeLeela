"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

/**
 * Elevated Spirit Manifesto Band:
 * - Split-poster scroll choreography ("IGNITE YOUR" glides left→center, "TRUE SPIRIT" right→center)
 * - Fixed line-height spacing so condensed Anton glyphs never collide
 * - Center café photograph expands, straightens, and shifts inner parallax on scroll + subtle pointer 3D tilt
 * - Scroll-rotating circular Coffee लीला stamp anchored to the photo corner
 * - Crisp editorial side markers filling wide desktop margins delicately
 */
export function SpiritBand() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "end 25%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  // Kinetic split headline opposing horizontal drift
  const line1X = useTransform(smoothProgress, [0, 0.55], ["-8%", "0%"]);
  const line2X = useTransform(smoothProgress, [0, 0.55], ["8%", "0%"]);

  // Photo card straightens, lifts, and grows dramatically on scroll
  const cardRotate = useTransform(smoothProgress, [0, 0.65], [-6.5, 0]);
  const cardScale = useTransform(smoothProgress, [0, 0.6], [0.88, 1.02]);
  const cardY = useTransform(smoothProgress, [0, 0.85], [40, -14]);
  const imgInnerScale = useTransform(smoothProgress, [0, 0.75], [1.18, 1.0]);

  // Circular badge rotates smoothly tied to scroll position
  const stampRotate = useTransform(smoothProgress, [0, 1], [-45, 135]);

  // Subtle interactive mouse 3D tilt on photo card
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 10 });
  };
  const handleLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-bg pb-24 pt-24 text-center sm:pb-32 sm:pt-32"
    >
      {/* Subtle warm radial atmosphere behind centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.09] blur-[120px]"
      />

      {/* Editorial margin markers (desktop only — balances empty side space!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-8 hidden flex-col justify-between py-20 font-display text-[10px] font-bold uppercase tracking-[0.28em] text-ink-soft/70 xl:flex"
      >
        <span>28.67° N</span>
        <span className="h-24 w-px bg-border-strong self-center" />
        <span>SAHIBABAD</span>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-8 hidden flex-col justify-between py-20 font-display text-[10px] font-bold uppercase tracking-[0.28em] text-ink-soft/70 xl:flex"
      >
        <span>77.36° E</span>
        <span className="h-24 w-px bg-border-strong self-center" />
        <span>EST · LOVE</span>
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Eyebrow Badge */}
        <motion.span
          initial={{ opacity: 0, y: 14, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2.5 border border-border-strong bg-surface/60 px-4 py-1.5 font-display text-[11px] font-bold uppercase tracking-[0.24em] text-ink backdrop-blur-sm"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          The Coffee Leela Spirit
        </motion.span>

        {/* Split-Poster Monumental Headline — generous leading prevents glyph collision */}
        <div className="mt-8 overflow-x-clip">
          <h2 className="flex flex-col items-center font-poster text-[clamp(3.3rem,10.2vw,8.6rem)] uppercase leading-[0.95] tracking-[-0.01em] text-ink">
            <motion.span
              style={{ x: line1X }}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="block will-change-transform"
            >
              Ignite Your
            </motion.span>
            <motion.span
              style={{ x: line2X }}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-1 block will-change-transform"
            >
              True <span className="text-accent">Spirit</span>
            </motion.span>
          </h2>
        </div>

        {/* Centerpiece Scroll-Straightening + Interactive 3D-Tilt Café Photo */}
        <div className="relative mx-auto mt-6 w-full max-w-[540px] [perspective:1100px] sm:mt-8">
          {/* Scroll-rotating circular stamp tucked at top-right */}
          <motion.div
            style={{ rotate: stampRotate }}
            aria-hidden="true"
            className="pointer-events-none absolute -right-5 -top-9 z-20 hidden h-24 w-24 items-center justify-center rounded-full border border-accent/60 bg-bg/90 text-accent shadow-soft backdrop-blur-sm sm:flex"
          >
            <svg viewBox="0 0 100 100" className="h-full w-full p-1.5">
              <defs>
                <path
                  id="spiritStampCircle"
                  d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                />
              </defs>
              <text
                fill="currentColor"
                fontSize="9.2"
                fontWeight="700"
                letterSpacing="2.4"
              >
                <textPath href="#spiritStampCircle">
                  BREWED WITH LOVE • SAHIBABAD •
                </textPath>
              </text>
            </svg>
            <span className="absolute h-2 w-2 rotate-45 bg-accent" />
          </motion.div>

          <motion.div
            style={{ rotate: cardRotate, scale: cardScale, y: cardY }}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            className="relative will-change-transform"
          >
            <motion.div
              animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              className="group relative aspect-[4/3] w-full overflow-hidden border-[5px] border-surface bg-[#1D0810] shadow-[0_28px_72px_rgba(0,0,0,0.48)] transition-colors duration-300 hover:border-accent"
            >
              <motion.div
                style={{ scale: imgInnerScale }}
                className="relative h-full w-full will-change-transform"
              >
                <Image
                  src="/images/cafe-atmosphere.jpg"
                  alt="Illustrative warm contemporary café evening atmosphere"
                  fill
                  sizes="(max-width: 640px) 92vw, 540px"
                  className="object-cover"
                />
              </motion.div>

              {/* Soft vignette + subtle bottom caption appearing on hover */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D0810]/70 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-90" />
              <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-[#F6EDE3] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 translate-y-2">
                <span>Editorial Mood Study</span>
                <span className="text-[#E31837]">● Open Daily</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Location line with staggered fade */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto mt-10 max-w-lg font-display text-xs font-bold uppercase tracking-[0.22em] text-ink-soft sm:text-sm"
        >
          Sector 3 · Rajendra Nagar · Sahibabad — Daily 11 AM to 11 PM
        </motion.p>
      </div>
    </section>
  );
}
