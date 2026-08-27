"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/navbar";
import { HeroOctolane } from "@/components/hero-octolane";
import { ManifestoOctolane } from "@/components/manifesto-octolane";
import { FeaturePillarsOctolane } from "@/components/feature-pillars-octolane";
import { SpecialistEnginesOctolane } from "@/components/specialist-engines-octolane";
import { ClosingOctolane } from "@/components/closing-octolane";
import { FooterOctolane } from "@/components/footer-octolane";
import { DemoModal } from "@/components/demo-modal";

export default function OctolaneFullReplicationPage() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [prefilledProduct, setPrefilledProduct] = useState("");

  const handleOpenDemo = (productName?: string) => {
    setPrefilledProduct(productName || "");
    setDemoModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-ink-900 font-sans antialiased selection:bg-[#F76B15] selection:text-white">
      {/* 1. Octolane Minimal Top Header */}
      <Navbar onOpenDemo={() => handleOpenDemo()} />

      <main>
        {/* 2. Octolane 1:1 Full Hero Canvas (Emblem + Large Serif + Dual Corner Telemetry Notes + Actions + Scroll Indicator) */}
        <HeroOctolane onOpenDemo={() => handleOpenDemo()} />

        {/* 3. Octolane 1:1 Philosophical Manifesto Section */}
        <ManifestoOctolane />

        {/* 4. Octolane 1:1 "In Practice: Measured Performance & Built-in Security" with Multi-Bar Waveform */}
        <FeaturePillarsOctolane onOpenDemo={() => handleOpenDemo()} />

        {/* 5. Octolane Specialist Engines 3-Column Bento Suite */}
        <SpecialistEnginesOctolane onOpenDemo={handleOpenDemo} />

        {/* 6. Octolane 1:1 Closing Action Section */}
        <ClosingOctolane onOpenDemo={() => handleOpenDemo()} />
      </main>

      {/* 7. Octolane Minimalist Clean Footer */}
      <FooterOctolane />

      {/* Interactive Sandbox & Architecture Walkthrough Modal */}
      <DemoModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        initialCategory={prefilledProduct}
      />
    </div>
  );
}
