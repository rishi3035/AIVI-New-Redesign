"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { TrustStrip } from "@/components/trust-strip";
import { CorePlatforms } from "@/components/core-platforms";
import { SpecializedVerticals } from "@/components/specialized-verticals";
import { WhyAivi } from "@/components/why-aivi";
import { Testimonials } from "@/components/testimonials";
import { SecondaryProducts } from "@/components/secondary-products";
import { FaqAccordion } from "@/components/faq-accordion";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { DemoModal } from "@/components/demo-modal";

export default function HomePage() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [selectedDemoCategory, setSelectedDemoCategory] = useState<string | undefined>(undefined);

  const handleOpenDemo = (category?: string) => {
    setSelectedDemoCategory(category);
    setIsDemoOpen(true);
  };

  return (
    <div className="flex-1 flex flex-col w-full overflow-x-hidden">
      {/* Top Navigation */}
      <Navbar onOpenDemo={() => handleOpenDemo()} />

      {/* Hero Section */}
      <main className="flex-1">
        <Hero onOpenDemo={() => handleOpenDemo()} />

        {/* Trust Badges & Tech Stack */}
        <TrustStrip />

        {/* Flagship Production Platforms (S2) */}
        <CorePlatforms onOpenDemoCategory={(cat) => handleOpenDemo(cat)} />

        {/* Specialized Verticals (Pilot Stage) */}
        <SpecializedVerticals />

        {/* Why AIVI Standard */}
        <WhyAivi />

        {/* Testimonials */}
        <Testimonials />

        {/* Secondary Products & Archives */}
        <SecondaryProducts />

        {/* FAQ Accordion */}
        <FaqAccordion />

        {/* Side-by-Side Contact Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Founder Demo Interactive Booking Modal */}
      <DemoModal
        isOpen={isDemoOpen}
        onClose={() => setIsDemoOpen(false)}
        initialCategory={selectedDemoCategory}
      />
    </div>
  );
}
