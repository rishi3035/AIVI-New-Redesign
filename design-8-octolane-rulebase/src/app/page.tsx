"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/navbar";
import { HeroDualTone } from "@/components/hero-dual-tone";
import { TrustStrip } from "@/components/trust-strip";
import { PerformancePillars } from "@/components/performance-pillars";
import { SpecialistAgentsBento } from "@/components/specialist-agents-bento";
import { ManifestoEssay } from "@/components/manifesto-essay";
import { PreFooterClosing } from "@/components/pre-footer-closing";
import { Footer } from "@/components/footer";
import { DemoModal } from "@/components/demo-modal";

export default function OctolaneRulebaseHomePage() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [prefilledProduct, setPrefilledProduct] = useState("");

  const handleOpenDemo = (productName?: string) => {
    setPrefilledProduct(productName || "");
    setDemoModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0E0E0E] text-white font-sans antialiased selection:bg-[#F76B15] selection:text-white">
      {/* 1. Rulebase Sleek Dark Header */}
      <Navbar onOpenDemo={() => handleOpenDemo()} />

      <main>
        {/* 2. Hero: Split-Screen Obsidian Dark + Bas-Relief Sculptural Stone Art + Floating Live Cards + Octolane Notes */}
        <HeroDualTone onOpenDemo={() => handleOpenDemo()} />

        {/* 3. Off-White Trust Partner Ribbon */}
        <TrustStrip />

        {/* 4. Octolane "Measured Performance & Built-in Security" with Split Workload Bar */}
        <PerformancePillars />

        {/* 5. Rulebase Specialist Agents & MCP Bento Grid */}
        <SpecialistAgentsBento onOpenDemo={handleOpenDemo} />

        {/* 6. The Sovereign Bharat Manifesto Essay */}
        <ManifestoEssay />

        {/* 7. Pre-Footer "Ready to see it for yourself?" Closing Action */}
        <PreFooterClosing onOpenDemo={() => handleOpenDemo()} />
      </main>

      {/* 8. Deep Dark Regulatory & Compliance Footer */}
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
