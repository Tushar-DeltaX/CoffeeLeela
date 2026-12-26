"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "mx-auto max-w-2xl items-center text-center" : "max-w-2xl items-start",
        className
      )}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="font-display text-[clamp(2rem,4vw,3.35rem)] font-light leading-[1.06] tracking-[-0.025em] text-ink">
        {title}
      </h2>
      {description ? (
        <p className="max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
