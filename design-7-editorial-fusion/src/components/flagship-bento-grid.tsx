"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CORE_PLATFORMS, SPECIALIZED_VERTICALS } from "@/lib/data";

interface FlagshipBentoGridProps {
  onOpenDemo: (productName?: string) => void;
}

export function FlagshipBentoGrid({ onOpenDemo }: FlagshipBentoGridProps) {
  return (
    <section id="platforms" className="py-20 sm:py-28 bg-[#FAFAF7] border-b border-[#E7E5DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="max-w-3xl text-left space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2DDD5] text-xs font-mono font-semibold text-[#635F58]">
            <span className="size-2 rounded-full bg-accent-500" />
            <span>SOVEREIGN PRODUCT SUITE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-normal text-[#141312] tracking-tight">
            Engineered for high-stakes <br />
            <span className="italic font-serif">Indian enterprise domains.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
            Every platform operates autonomously, complies with Indian statutory regulations, and integrates into existing engineering and administrative stacks.
          </p>
        </div>

        {/* 3-Column Bento Grid with Editorial Styling */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {CORE_PLATFORMS.map((prod) => (
            <div
              key={prod.id}
              className="editorial-card rounded-3xl p-7 flex flex-col justify-between space-y-6 transition-all group"
            >
              <div className="space-y-4">
                
                {/* Header Badge */}
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#F7F5EE] border border-[#E2DDD5] text-[10px] font-mono font-bold text-[#45423D]">
                    {prod.stageLabel}
                  </span>
                  <span className="text-xs font-mono text-[#807B72]">
                    {prod.category}
                  </span>
                </div>

                {/* Product Name & Tagline */}
                <div className="space-y-1.5">
                  <h3 className="text-xl font-bold text-[#141312] group-hover:text-accent-600 transition-colors">
                    {prod.name}
                  </h3>
                  <p className="text-xs font-mono text-[#635F58]">
                    {prod.tagline}
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed line-clamp-3">
                  {prod.impact}
                </p>

                {/* Features List */}
                <ul className="space-y-2 pt-2 border-t border-[#EFECE4] text-xs font-mono text-[#45423D]">
                  {prod.tags.slice(0, 3).map((tag, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                      <span className="truncate">{tag}</span>
                    </li>
                  ))}
                </ul>

              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-[#EFECE4] flex items-center justify-between">
                <button
                  onClick={() => onOpenDemo(prod.name)}
                  className="text-xs font-mono font-bold text-[#1A1918] group-hover:text-accent-600 flex items-center gap-1 transition-colors"
                >
                  <span>Request Sandbox</span>
                  <ArrowUpRight className="size-3.5" />
                </button>

                <span className="text-[11px] font-mono text-[#807B72]">
                  {prod.stats[0]?.value} {prod.stats[0]?.label}
                </span>
              </div>

            </div>
          ))}

          {/* Specialized Verticals (NYAYA-DRAFT & CareOS) */}
          {SPECIALIZED_VERTICALS.map((vert) => (
            <div
              key={vert.id}
              className="editorial-card rounded-3xl p-7 flex flex-col justify-between space-y-6 transition-all group"
            >
              <div className="space-y-4">
                
                {/* Header Badge */}
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[10px] font-mono font-bold text-amber-900">
                    {vert.badge}
                  </span>
                  <span className="text-xs font-mono text-[#807B72]">
                    High Court / Health
                  </span>
                </div>

                {/* Name & Headline */}
                <div className="space-y-1.5">
                  <h3 className="text-xl font-bold text-[#141312] group-hover:text-accent-600 transition-colors">
                    {vert.name}
                  </h3>
                  <p className="text-xs font-mono text-[#635F58]">
                    {vert.headline}
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed line-clamp-3">
                  {vert.description}
                </p>

                {/* Features List */}
                <ul className="space-y-2 pt-2 border-t border-[#EFECE4] text-xs font-mono text-[#45423D]">
                  {vert.features.slice(0, 3).map((f, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                      <span className="truncate">{f}</span>
                    </li>
                  ))}
                </ul>

              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-[#EFECE4] flex items-center justify-between">
                <button
                  onClick={() => onOpenDemo(vert.name)}
                  className="text-xs font-mono font-bold text-[#1A1918] group-hover:text-accent-600 flex items-center gap-1 transition-colors"
                >
                  <span>Request Pilot</span>
                  <ArrowUpRight className="size-3.5" />
                </button>

                <span className="text-[11px] font-mono text-[#807B72]">
                  {vert.locationNote ? "UP Network" : "Sovereign"}
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
