"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/navbar";
import { HeroEditorialStudio } from "@/components/hero-editorial-studio";
import { TrustRibbon } from "@/components/trust-ribbon";
import { FlagshipBentoGrid } from "@/components/flagship-bento-grid";
import { HowItWorksEditorial } from "@/components/how-it-works-editorial";
import { WhyAiviMatrix } from "@/components/why-aivi-matrix";
import { TestimonialsEditorial } from "@/components/testimonials-editorial";
import { FaqEditorial } from "@/components/faq-editorial";
import { PreFooterCta } from "@/components/pre-footer-cta";
import { Footer } from "@/components/footer";
import { DemoModal } from "@/components/demo-modal";

export default function EditorialFusionHomePage() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [prefilledProduct, setPrefilledProduct] = useState("");

  const handleOpenDemo = (productName?: string) => {
    setPrefilledProduct(productName || "");
    setDemoModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#1A1918] font-sans antialiased selection:bg-[#1A1918] selection:text-white">
      {/* 1. Sequence Sticky Minimal Navbar */}
      <Navbar onOpenDemo={() => handleOpenDemo()} />

      <main>
        {/* 2. Fusion Hero: Sequence Editorial Serif + Bookmarkify Diagnostic Studio + Interactive Multi-Agent Cockpit */}
        <HeroEditorialStudio onOpenDemo={() => handleOpenDemo()} />

        {/* 3. Sequence Warm Paper Trust Ribbon */}
        <TrustRibbon />

        {/* 4. Flagship Bento Feature Grid (Bookmarkify 5 Flagships in Sequence Card Aesthetic) */}
        <FlagshipBentoGrid onOpenDemo={handleOpenDemo} />

        {/* 5. Autonomous 3-Stage Pipeline Flow */}
        <HowItWorksEditorial />

        {/* 6. Why Sovereign Architecture Matters Benchmark Matrix */}
        <WhyAiviMatrix />

        {/* 7. Editorial Testimonials Pullouts */}
        <TestimonialsEditorial />

        {/* 8. Compliance & Architecture FAQ Accordion */}
        <FaqEditorial />

        {/* 9. High-Impact Call-To-Action Banner */}
        <PreFooterCta onOpenDemo={() => handleOpenDemo()} />
      </main>

      {/* 10. Deep Contrast Dark Regulatory Footer */}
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
