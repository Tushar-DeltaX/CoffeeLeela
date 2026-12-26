"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { menuItems } from "@/data/menu";

function AnimatedNumber({
  target,
  decimals = 0,
  suffix = "",
}: {
  target: number;
  decimals?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1100;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(eased * target);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {decimals > 0 ? val.toFixed(decimals) : Math.round(val)}
      {suffix}
    </span>
  );
}

const STATS = [
  { label: "Verified Menu Items", value: menuItems.length, decimals: 0, suffix: "+" },
  { label: "Official Menu Pages", value: 17, decimals: 0, suffix: "" },
  { label: "Public Google Rating", value: 4.8, decimals: 1, suffix: "★" },
  { label: "Hours Every Day", value: 12, decimals: 0, suffix: " HRS" },
];

/**
 * Clean hairline-bordered stat proof band with scroll-triggered count-up animation.
 */
export function EditorialStats() {
  return (
    <section
      aria-label="Coffee Leela at a glance"
      className="border-y border-border bg-bg"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-y divide-border md:grid-cols-4 md:divide-x md:divide-y-0">
        {STATS.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="flex flex-col items-center justify-center px-5 py-10 text-center sm:py-12"
          >
            <p className="font-poster text-[clamp(2.4rem,4.6vw,3.8rem)] leading-none text-accent">
              <AnimatedNumber
                target={stat.value}
                decimals={stat.decimals}
                suffix={stat.suffix}
              />
            </p>
            <p className="mt-2 font-display text-xs font-bold uppercase tracking-[0.2em] text-ink-muted">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
