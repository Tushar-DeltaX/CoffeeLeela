"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import type { ThemeMode } from "@/types";

interface BrandLogoProps {
  theme?: ThemeMode;
  mounted?: boolean;
  /** Force a specific ink tone regardless of active theme (e.g. footer / dark hero overlays) */
  tone?: "auto" | "light" | "dark";
  className?: string;
  priority?: boolean;
}

/**
 * Renders the extracted transparent Coffee लीला wordmark (zero brown background).
 * Aspect ratio matches the tightly cropped source PNG (1489 x 594 ≈ 2.507:1).
 */
export function BrandLogo({
  theme = "dark",
  mounted = true,
  tone = "auto",
  className,
  priority = false,
}: BrandLogoProps) {
  const useLight =
    tone === "light" ? true : tone === "dark" ? false : mounted ? theme === "dark" : true;

  return (
    <span className={cn("relative inline-block shrink-0 align-middle", className)}>
      <Image
        src={
          useLight
            ? "/images/coffee-leela-logo-light.png"
            : "/images/coffee-leela-logo-dark.png"
        }
        alt="Coffee Leela"
        width={1489}
        height={594}
        priority={priority}
        className="h-full w-auto object-contain select-none"
      />
    </span>
  );
}
