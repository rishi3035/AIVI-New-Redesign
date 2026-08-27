"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck, GraduationCap, Search, Scale, Stethoscope, Cpu, ArrowUpRight } from "lucide-react";

export function IndustriesBento() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const offset = direction === "left" ? -clientWidth / 2 : clientWidth / 2;
      scrollRef.current.scrollTo({ left: scrollLeft + offset, behavior: "smooth" });
    }
  };

  const verticals = [
    {
      id: "cybersecurity",
      label: "Cybersecurity & DAST",
      icon: ShieldCheck,
      headline: "The vulnerability scanner developers trust before pushing to prod.",
      sub: "200+ DAST/SAST security checks, 0-100 Launch Score, and 1-click Cursor prompts.",
      link: "#consoleWrap",
    },
    {
      id: "education",
      label: "Higher Education & Placements",
      icon: GraduationCap,
      headline: "Tier-2/3 student placement rates transformed with Indic AI speech.",
      sub: "Sarvam Voice mock interviews in Hindi, Hinglish & English + ATS Resume Studio.",
      link: "#consoleWrap",
    },
    {
      id: "generative-search",
      label: "Generative Search & GEO",
      icon: Search,
      headline: "Track your enterprise share-of-voice across ChatGPT and Perplexity.",
      sub: "Multi-LLM Citation tracking and AI search engine optimization roadmaps.",
      link: "#consoleWrap",
    },
    {
      id: "legal-tech",
      label: "Judiciary & Legal Tech",
      icon: Scale,
      headline: "BNS & BNSS statutory legal drafting in verified High Court formats.",
      sub: "Nyaya-Draft accelerates petition drafting and citation verification by 10x.",
      link: "#consoleWrap",
    },
    {
      id: "healthcare",
      label: "Healthcare & ABDM",
      icon: Stethoscope,
      headline: "Clinical operating system built for Ayushman Bharat compliance.",
      sub: "CareOS bridges doctor vernacular voice prescriptions and ABHA lockers.",
      link: "#consoleWrap",
    },
    {
      id: "finops",
      label: "Enterprise FinOps & Compliance",
      icon: Cpu,
      headline: "Air-gapped sovereign execution with zero foreign cloud egress.",
      sub: "AES-256 cryptographic security and DPIIT-certified architecture.",
      link: "#consoleWrap",
    },
  ];

  return (
    <section id="industriesBento" className="py-24 bg-[#060606] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header with Navigation Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-2 text-left">
            <div className="text-xs font-semibold uppercase tracking-wider text-accent-400 font-mono">
              INDUSTRIES &amp; PLATFORMS
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Support that speaks every vertical
            </h2>
            <p className="text-sm text-stone-400 font-normal">
              AIVI adapts to your regulatory compliance standards and unique enterprise workflows.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              className="size-10 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-colors"
              aria-label="Previous industry"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="size-10 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-colors"
              aria-label="Next industry"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Snap Track */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 pt-2 snap-x snap-mandatory scrollbar-none"
        >
          {verticals.map((v) => {
            const Icon = v.icon;
            return (
              <div
                key={v.id}
                className="w-[320px] sm:w-[380px] shrink-0 snap-start p-6 rounded-3xl bg-[#0C0C0C] border border-white/10 hover:border-white/25 transition-all giga-card-sheen flex flex-col justify-between space-y-6 text-left group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="size-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                      <Icon className="size-5" />
                    </div>
                    <span className="text-[11px] font-mono text-stone-400">
                      {v.label}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                    {v.headline}
                  </h3>

                  <p className="text-xs sm:text-sm text-stone-400 font-normal leading-relaxed">
                    {v.sub}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs font-mono text-stone-400 group-hover:text-emerald-400 transition-colors">
                  <span>Explore Platform</span>
                  <ArrowUpRight className="size-4" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
