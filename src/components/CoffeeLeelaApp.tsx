"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { EditorialTicker } from "@/components/sections/EditorialTicker";
import { CategoryShowcase } from "@/components/sections/CategoryShowcase";
import { DashedStory } from "@/components/sections/DashedStory";
import { SignatureBand } from "@/components/sections/SignatureBand";
import { EditorialStats } from "@/components/sections/EditorialStats";
import { SpiritBand } from "@/components/sections/SpiritBand";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { VisitSection } from "@/components/sections/VisitSection";
import { useTheme } from "@/hooks/useTheme";

export function CoffeeLeelaApp() {
  const { theme, toggleTheme, mounted } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />

      <div className="relative min-h-screen bg-bg text-ink">
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          mounted={mounted}
          drawerOpen={mobileMenuOpen}
          setDrawerOpen={setMobileMenuOpen}
        />

        <main id="main-content">
          <Hero />
          <EditorialTicker />
          <CategoryShowcase />
          <DashedStory />
          <SignatureBand />
          <EditorialStats />
          <SpiritBand />
          <Gallery />
          <Testimonials />
          <VisitSection />
        </main>

        <Footer theme={theme} mounted={mounted} />
      </div>
    </MotionConfig>
  );
}
