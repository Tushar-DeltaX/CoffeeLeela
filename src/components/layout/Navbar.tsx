"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Search } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { cn } from "@/lib/utils";
import type { ThemeMode } from "@/types";

export const LEFT_LINKS = [
  { label: "Beverages", href: "/menu?group=beverages" },
  { label: "Food", href: "/menu?group=food" },
];

export const RIGHT_LINKS = [
  { label: "Story", href: "#story" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#visit" },
];

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  mounted: boolean;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
}

/**
 * Exact 3-zone minimalist sticky header from the reference video:
 * Left: BEVERAGES | FOOD | SEARCH   Center: Coffee लीला Logo   Right: STORY | GALLERY | VISIT | Theme
 */
export function Navbar({
  theme,
  onToggleTheme,
  mounted,
  drawerOpen,
  setDrawerOpen,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-border bg-[var(--color-nav-bg)] backdrop-blur-md"
            : "bg-bg/95"
        )}
      >
        <div className="mx-auto grid h-[68px] max-w-[1440px] grid-cols-3 items-center px-4 sm:h-[76px] sm:px-8 lg:px-10">
          {/* LEFT ZONE */}
          <div className="flex items-center gap-5 lg:gap-7">
            <nav aria-label="Menu links" className="hidden md:flex items-center gap-5 lg:gap-7">
              {LEFT_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="font-display text-[13px] font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/menu?focus=search"
                className="inline-flex items-center gap-1.5 font-display text-[13px] font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:text-accent"
              >
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Search</span>
              </Link>
            </nav>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center border border-border-strong text-ink transition-colors hover:border-accent hover:text-accent md:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* CENTER LOGO */}
          <div className="flex justify-center">
            <Link href="/" aria-label="Coffee Leela Home" className="flex items-center">
              <BrandLogo
                theme={theme}
                mounted={mounted}
                priority
                className="h-9 w-auto sm:h-11 lg:h-12"
              />
            </Link>
          </div>

          {/* RIGHT ZONE */}
          <div className="flex items-center justify-end gap-4 lg:gap-6">
            <nav aria-label="Site links" className="hidden md:flex items-center gap-5 lg:gap-7">
              {RIGHT_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-display text-[13px] font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} mounted={mounted} />
          </div>
        </div>
      </header>

      <MobileNavigation
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        theme={theme}
        onToggleTheme={onToggleTheme}
        mounted={mounted}
      />
    </>
  );
}
