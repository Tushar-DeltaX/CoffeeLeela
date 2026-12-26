"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Razor-thin scroll progress hairline anchored to the top viewport edge.
 * GPU-accelerated via scaleX transform only.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2.5px] origin-left bg-gradient-to-r from-[#513527] via-accent to-[#F0E5D5]"
    />
  );
}
