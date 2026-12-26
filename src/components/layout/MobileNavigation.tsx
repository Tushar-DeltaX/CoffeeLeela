"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Instagram, MapPin, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { businessInfo } from "@/data/business";
import type { ThemeMode } from "@/types";

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  mounted: boolean;
}

const DRAWER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Beverages Menu", href: "/menu?group=beverages" },
  { label: "Food Menu", href: "/menu?group=food" },
  { label: "Desserts Menu", href: "/menu?group=desserts" },
  { label: "Our Story", href: "/#story" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Visit Us", href: "/#visit" },
];

export function MobileNavigation({
  open,
  onClose,
  theme,
  onToggleTheme,
  mounted,
}: MobileNavigationProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-[90] md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[var(--color-overlay)] backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 left-0 flex w-[84%] max-w-xs flex-col justify-between border-r border-border bg-bg p-6 shadow-medium"
          >
            <div>
              <div className="flex items-center justify-between border-b border-border pb-4">
                <BrandLogo theme={theme} mounted={mounted} className="h-9 w-auto" />
                <div className="flex items-center gap-2">
                  <ThemeToggle theme={theme} onToggle={onToggleTheme} mounted={mounted} />
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 items-center justify-center border border-border-strong text-ink"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <nav aria-label="Mobile links" className="mt-6">
                <ul className="divide-y divide-border">
                  {DRAWER_LINKS.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        onClick={onClose}
                        className="flex items-center justify-between py-3.5 font-display text-2xl font-bold uppercase tracking-[0.06em] text-ink transition-colors hover:text-accent"
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="space-y-3 border-t border-border pt-4">
              <a
                href={businessInfo.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial btn-editorial-solid w-full"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Get Directions
              </a>
              <a
                href={businessInfo.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted hover:text-accent"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                {businessInfo.links.instagramHandle}
              </a>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
