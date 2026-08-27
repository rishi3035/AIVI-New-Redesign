"use client";

import React, { useState } from "react";
import { AnnouncementBanner } from "@/components/announcement-banner";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { LogoBar } from "@/components/logo-bar";
import { IndustriesBento } from "@/components/industries-bento";
import { HowItWorksStages } from "@/components/how-it-works-stages";
import { LanguagesSection } from "@/components/languages-section";
import { CustomerSpotlight } from "@/components/customer-spotlight";
import { PreFooterCta } from "@/components/pre-footer-cta";
import { Footer } from "@/components/footer";
import { DemoModal } from "@/components/demo-modal";

export default function GigaHomePage() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [prefilledProduct, setPrefilledProduct] = useState("");

  const handleOpenDemo = (productName?: string) => {
    setPrefilledProduct(productName || "");
    setDemoModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#060606] text-white font-sans antialiased selection:bg-[#0D9B8A] selection:text-white">
      {/* 1. Top Announcement Bar */}
      <AnnouncementBanner />

      {/* 2. Frosted Floating Header with Official Dark Logo */}
      <Navbar onOpenDemo={() => handleOpenDemo()} />

      <main>
        {/* 3. Dark Hero with Amber Glow Flare, Dynamic Metric Cycle, and Live BUILD Console */}
        <Hero onOpenDemo={() => handleOpenDemo()} />

        {/* 4. Continuous Grayscale Logo Ribbon */}
        <LogoBar />

        {/* 5. Support That Speaks Every Vertical (Industries Carousel) */}
        <IndustriesBento />

        {/* 6. Build -> Observe -> Improve 3-Stage Prototype Stage */}
        <HowItWorksStages />

        {/* 7. Any Language, Anywhere (12+ Indic Vernacular Speech Engine) */}
        <LanguagesSection />

        {/* 8. Enterprise Customer Spotlight Case Study */}
        <CustomerSpotlight />

        {/* 9. Personalized Demo Form Pill Banner */}
        <PreFooterCta onOpenDemo={() => handleOpenDemo()} />
      </main>

      {/* 10. Deep Black Compliance & Regulatory Footer */}
      <Footer />

      {/* Interactive Sandbox & Architecture Walkthrough Modal */}
      <DemoModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        initialCategory={prefilledProduct}
      />
    </div>
  );
}
