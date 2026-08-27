"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, GraduationCap, Search, Scale, Stethoscope, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CORE_PLATFORMS, SPECIALIZED_VERTICALS } from "@/lib/data";

interface SpecialistAgentsBentoProps {
  onOpenDemo: (productName?: string) => void;
}

export function SpecialistAgentsBento({ onOpenDemo }: SpecialistAgentsBentoProps) {
  return (
    <section id="agents" className="py-20 sm:py-28 bg-[#0B0B0B] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="max-w-3xl text-left space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-stone-300">
            <span className="size-2 rounded-full bg-[#F76B15]" />
            <span>RULEBASE MCP AGENT ARCHITECTURE</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
            Specialist agents deployed on every high-friction domain.
          </h2>

          <p className="text-sm sm:text-base text-stone-400 font-normal leading-relaxed">
            Rulebase connects autonomous AIVI specialist agents into your development repos, campus placement databases, and clinical workflows.
          </p>
        </div>

        {/* 3-Column Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {CORE_PLATFORMS.map((prod) => (
            <div
              key={prod.id}
              className="rounded-3xl bg-[#141312] border border-white/10 p-7 flex flex-col justify-between space-y-6 hover:border-white/25 transition-all shadow-rulebase-card group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono font-bold text-stone-300">
                    {prod.stageLabel}
                  </span>
                  <span className="text-xs font-mono text-emerald-400">
                    Active Agent
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#F76B15] transition-colors">
                    {prod.name}
                  </h3>
                  <p className="text-xs font-mono text-stone-400">
                    {prod.tagline}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-stone-400 font-normal leading-relaxed line-clamp-3">
                  {prod.challenge}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                  {prod.tags.slice(0, 3).map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-white/[0.03] border border-white/5 text-stone-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <button
                  onClick={() => onOpenDemo(prod.name)}
                  className="text-xs font-mono font-bold text-white group-hover:text-[#F76B15] flex items-center gap-1 transition-colors"
                >
                  <span>Deploy Specialist Agent</span>
                  <ArrowUpRight className="size-3.5" />
                </button>

                <span className="text-[11px] font-mono text-stone-500">
                  {prod.stats[0]?.value}
                </span>
              </div>
            </div>
          ))}

          {/* Specialized Verticals (NYAYA-DRAFT & CareOS) */}
          {SPECIALIZED_VERTICALS.map((vert) => (
            <div
              key={vert.id}
              className="rounded-3xl bg-[#141312] border border-white/10 p-7 flex flex-col justify-between space-y-6 hover:border-white/25 transition-all shadow-rulebase-card group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-accent-950/60 border border-accent-800/60 text-[10px] font-mono font-bold text-accent-400">
                    {vert.badge}
                  </span>
                  <span className="text-xs font-mono text-stone-400">
                    High Court / ABDM
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#F76B15] transition-colors">
                    {vert.name}
                  </h3>
                  <p className="text-xs font-mono text-stone-400">
                    {vert.headline}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-stone-400 font-normal leading-relaxed line-clamp-3">
                  {vert.description}
                </p>

                <div className="space-y-1.5 pt-2 border-t border-white/10 text-xs font-mono text-stone-300">
                  {vert.features.slice(0, 2).map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="size-3 text-emerald-400" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <button
                  onClick={() => onOpenDemo(vert.name)}
                  className="text-xs font-mono font-bold text-white group-hover:text-[#F76B15] flex items-center gap-1 transition-colors"
                >
                  <span>Request Domain Pilot</span>
                  <ArrowUpRight className="size-3.5" />
                </button>

                <span className="text-[11px] font-mono text-stone-500">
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
