"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Cpu,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Lock,
  Clock,
  Building2,
  Layers,
  ChevronRight
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { DemoModal } from "@/components/demo-modal";
import { SERVICES_LIST } from "@/lib/data";

export default function ServicesPage() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState("");

  const handleOpenDemo = (serviceName?: string) => {
    setPrefilledService(serviceName || "");
    setDemoModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#1A1918] font-sans antialiased selection:bg-[#1A1918] selection:text-white">
      {/* 1. Navbar */}
      <Navbar onOpenDemo={() => handleOpenDemo()} />

      <main className="py-16 sm:py-24 space-y-20">
        
        {/* Header Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E2DDD5] text-xs font-mono text-[#57534E] shadow-2xs">
            <span className="size-2 rounded-full bg-accent-500" />
            <span className="font-bold text-[#141312]">ENTERPRISE SERVICES</span>
            <span className="text-[#807B72]">· TAILORED PILOTS &amp; INTEGRATIONS</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-normal text-[#141312] tracking-tight leading-[1.08]">
            Sovereign AI engineering &amp; <br />
            <span className="italic font-serif text-accent-600">enterprise-grade deployments.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-3xl font-normal">
            Beyond our self-service SaaS engines, AIVI Intelligence delivers turnkey AI engineering, VAPT cybersecurity auditing, ABDM hospital onboarding, and custom Indic agent development for Indian institutions.
          </p>
        </section>

        {/* Services List Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-8">
            {SERVICES_LIST.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className="editorial-card rounded-3xl p-8 sm:p-10 flex flex-col lg:flex-row justify-between gap-8 text-left"
              >
                {/* Left Col: Info & Description */}
                <div className="lg:w-7/12 space-y-5">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-[#FAF9F5] border border-[#E2DDD5] text-xs font-mono font-bold text-accent-700">
                      {service.badge}
                    </span>
                    <span className="text-xs font-mono text-[#807B72] flex items-center gap-1">
                      <Clock className="size-3.5" />
                      <span>Timeline: {service.timeline}</span>
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold text-[#141312]">
                    {service.name}
                  </h2>

                  <p className="text-sm sm:text-base text-[#57534E] font-medium leading-relaxed">
                    {service.tagline}
                  </p>

                  <p className="text-xs sm:text-sm text-[#78716C] leading-relaxed">
                    {service.description}
                  </p>

                  <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E5E2D8] text-xs font-mono text-[#44403C]">
                    <strong>Ideal For:</strong> {service.idealFor}
                  </div>
                </div>

                {/* Right Col: Deliverables & CTA */}
                <div className="lg:w-4/12 bg-[#FAF9F5] rounded-2xl p-6 border border-[#E5E2D8] flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#807B72]">
                      KEY DELIVERABLES &amp; SCOPE
                    </h3>
                    <ul className="space-y-2.5 text-xs font-mono text-[#45423D]">
                      {service.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => handleOpenDemo(service.name)}
                    className="w-full py-3 rounded-full bg-[#141312] hover:bg-[#2B2926] text-white text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2"
                  >
                    <span>Request Service Proposal</span>
                    <ArrowRight className="size-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Engagement Model Strip */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#FAF9F5] border border-[#E5E2D8] p-8 sm:p-12 space-y-8 text-left">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#807B72]">
                ENGAGEMENT PHILOSOPHY
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-[#141312]">
                How we partner with institutions
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm font-sans text-[#57534E]">
              <div className="p-6 rounded-2xl bg-white border border-[#E5E2D8] space-y-3">
                <div className="font-mono text-xs font-bold text-[#141312]">01. DISCOVERY &amp; AUDIT</div>
                <p>We review your existing tech stack, security posture, and compliance boundaries in a 48-hour assessment.</p>
              </div>
              <div className="p-6 rounded-2xl bg-white border border-[#E5E2D8] space-y-3">
                <div className="font-mono text-xs font-bold text-[#141312]">02. PILOT INTEGRATION</div>
                <p>We deploy isolated sandbox instances on sovereign Indian servers with custom fine-tuned pipelines.</p>
              </div>
              <div className="p-6 rounded-2xl bg-white border border-[#E5E2D8] space-y-3">
                <div className="font-mono text-xs font-bold text-[#141312]">03. PRODUCTION ROLLOUT</div>
                <p>We train your internal team, provide continuous monitoring, and enforce 99.9% uptime SLA commitments.</p>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer />

      {/* Modal */}
      <DemoModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        initialCategory={prefilledService}
      />
    </div>
  );
}
