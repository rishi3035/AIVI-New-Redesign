"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { TrustStrip } from "@/components/trust-strip";
import { WorkAppsCarousel } from "@/components/work-apps-carousel";
import { HowItWorksFlow } from "@/components/how-it-works-flow";
import { CorePlatforms } from "@/components/core-platforms";
import { IntegrationsStrip } from "@/components/integrations-strip";
import { SecurityBanner } from "@/components/security-banner";
import { TestimonialsSlider } from "@/components/testimonials-slider";
import { PreFooterCta } from "@/components/pre-footer-cta";
import { Footer } from "@/components/footer";
import { DemoModal } from "@/components/demo-modal";

export default function HomePage() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [prefilledProduct, setPrefilledProduct] = useState("");

  const handleOpenDemo = (productName?: string) => {
    setPrefilledProduct(productName || "");
    setDemoModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-stone-900 font-sans selection:bg-stone-900 selection:text-white antialiased">
      {/* 1. Glide Sticky Navigation Header */}
      <Navbar onOpenDemo={() => handleOpenDemo()} />

      {/* 2. Glide Hero with Interactive Prompt Box + 3D Datacenter Display */}
      <main>
        <Hero onOpenDemo={() => handleOpenDemo()} />

        {/* 3. Glide Logo Ticker with Fade Edge Gradients */}
        <TrustStrip />

        {/* 4. "All your AI platforms working together" Horizontal Snap Cards */}
        <WorkAppsCarousel />

        {/* 5. "From raw data to systems you can trust" 3-Step Flow */}
        <HowItWorksFlow />

        {/* 6. Sovereign Flagship Platforms Bento Grid */}
        <CorePlatforms onOpenDemoCategory={handleOpenDemo} />

        {/* 7. Developer & Tool Integrations Cloud */}
        <IntegrationsStrip />

        {/* 8. Sovereign Dark Security Section with Seals */}
        <SecurityBanner />

        {/* 9. Testimonials Photo Quote Slider */}
        <TestimonialsSlider />

        {/* 10. Pullout Quote & Pre-Footer Action Banner */}
        <PreFooterCta onOpenDemo={() => handleOpenDemo()} />
      </main>

      {/* 11. Multi-Column Regulatory Footer */}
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
