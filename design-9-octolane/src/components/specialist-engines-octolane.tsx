"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ShieldCheck, GraduationCap, Search, Scale, Stethoscope } from "lucide-react";
import { CORE_PLATFORMS, SPECIALIZED_VERTICALS } from "@/lib/data";

interface SpecialistEnginesOctolaneProps {
  onOpenDemo: (productName?: string) => void;
}

export function SpecialistEnginesOctolane({ onOpenDemo }: SpecialistEnginesOctolaneProps) {
  return (
    <section id="engines" className="py-24 sm:py-32 bg-white text-ink-900 border-b border-black/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="max-w-3xl text-left space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/[0.04] text-ink-900 font-code text-[11px] uppercase tracking-wider">
            <span className="size-1.5 rounded-full bg-[#F76B15]" />
            <span>Autonomous Product Suite</span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-6xl font-normal leading-[1.08] tracking-tight text-ink-900">
            Specialist engines for <br />
            <span className="italic font-editorial">high-stakes Indian enterprise.</span>
          </h2>

          <p className="text-sm sm:text-base text-ink-500 font-normal leading-relaxed">
            Every engine is purpose-trained for a specific enterprise vertical, executing autonomous judgment with zero cloud egress.
          </p>
        </div>

        {/* 3-Column Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {CORE_PLATFORMS.map((prod) => (
            <div
              key={prod.id}
              className="rounded-3xl p-7 bg-[#F7F8FA] border border-black/[0.06] hover:border-black/[0.15] transition-all flex flex-col justify-between space-y-6 group shadow-octo-card"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white border border-black/[0.08] text-[10px] font-mono font-bold text-ink-900">
                    {prod.stageLabel}
                  </span>
                  <span className="text-xs font-mono text-ink-500">
                    {prod.category}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-ink-900 group-hover:text-[#F76B15] transition-colors">
                    {prod.name}
                  </h3>
                  <p className="text-xs font-mono text-ink-500">
                    {prod.tagline}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-ink-700 font-normal leading-relaxed line-clamp-3">
                  {prod.impact}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-black/[0.06]">
                  {prod.tags.slice(0, 3).map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-white border border-black/[0.06] text-ink-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between">
                <button
                  onClick={() => onOpenDemo(prod.name)}
                  className="text-xs font-mono font-bold text-ink-900 group-hover:text-[#F76B15] flex items-center gap-1 transition-colors"
                >
                  <span>Request Sandbox</span>
                  <ArrowUpRight className="size-3.5" />
                </button>

                <span className="text-[11px] font-mono text-ink-400">
                  {prod.stats[0]?.value}
                </span>
              </div>
            </div>
          ))}

          {/* Specialized Verticals (NYAYA-DRAFT & CareOS) */}
          {SPECIALIZED_VERTICALS.map((vert) => (
            <div
              key={vert.id}
              className="rounded-3xl p-7 bg-[#F7F8FA] border border-black/[0.06] hover:border-black/[0.15] transition-all flex flex-col justify-between space-y-6 group shadow-octo-card"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#FFF3EA] border border-[#FFDCC4] text-[10px] font-mono font-bold text-[#BA4000]">
                    {vert.badge}
                  </span>
                  <span className="text-xs font-mono text-ink-500">
                    High Court / Health
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-ink-900 group-hover:text-[#F76B15] transition-colors">
                    {vert.name}
                  </h3>
                  <p className="text-xs font-mono text-ink-500">
                    {vert.headline}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-ink-700 font-normal leading-relaxed line-clamp-3">
                  {vert.description}
                </p>

                <div className="space-y-1.5 pt-2 border-t border-black/[0.06] text-xs font-mono text-ink-700">
                  {vert.features.slice(0, 2).map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="size-3 text-emerald-600 shrink-0" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between">
                <button
                  onClick={() => onOpenDemo(vert.name)}
                  className="text-xs font-mono font-bold text-ink-900 group-hover:text-[#F76B15] flex items-center gap-1 transition-colors"
                >
                  <span>Request Pilot</span>
                  <ArrowUpRight className="size-3.5" />
                </button>

                <span className="text-[11px] font-mono text-ink-400">
                  Sovereign
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
