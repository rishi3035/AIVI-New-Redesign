"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { HeroMockup } from "@/components/hero-mockup";
import { ProblemSection } from "@/components/section-problem";
import { PricingSection } from "@/components/section-pricing";
import { Footer } from "@/components/footer";
import { DemoModal } from "@/components/demo-modal";

export default function HomePage() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col w-full bg-[#FAF9F6] text-[#171717] selection:bg-[#C8102E] selection:text-white">
      {/* Floating Navbar */}
      <Navbar onOpenDemo={() => setIsDemoOpen(true)} />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col w-full">
        {/* SECTION 1: FULL-PAGE LUXURY HERO WITH RIBBON FIELD WEBGL SHADER */}
        <Hero onOpenDemo={() => setIsDemoOpen(true)} />

        {/* SECTION 1.5: DESKTOP / TABLET HARDWARE MOCKUP WITH CHATGPT/CLAUDE INTERFACE */}
        <HeroMockup onOpenDemo={() => setIsDemoOpen(true)} />

        {/* SECTION 2: THE PROBLEM */}
        <ProblemSection />

        {/* SECTION 9: PRICING PREVIEW */}
        <PricingSection onOpenDemo={() => setIsDemoOpen(true)} />
      </main>

      {/* FOOTER */}
      <Footer />

      {/* Interactive Booking / Audit Modal */}
      <DemoModal
        isOpen={isDemoOpen}
        onClose={() => setIsDemoOpen(false)}
      />
    </div>
  );
}
