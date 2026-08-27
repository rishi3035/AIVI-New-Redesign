"use client";

import React from "react";
import { ShieldCheck, Cpu, Sparkles, Layers, Zap } from "lucide-react";
import { TRUST_BADGES, TECH_STACK } from "@/lib/data";

export function TrustStrip() {
  return (
    <section className="py-14 bg-white border-y border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-center">
        
        <p className="text-xs font-semibold uppercase tracking-wider text-stone-400 font-mono">
          Trusted by Indian Enterprises, Higher Education Campuses &amp; Sovereign Regulators
        </p>

        {/* 4 Trust Cards in Sequence Minimalist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {TRUST_BADGES.map((badge, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-stone-50/80 border border-stone-200/70 hover:border-stone-300 hover:bg-white transition-all duration-200 text-left space-y-2 shadow-2xs hover:shadow-xs group"
            >
              <div className="size-9 rounded-xl bg-white border border-stone-200 flex items-center justify-center text-stone-900 group-hover:text-accent-600 transition-colors shadow-2xs">
                {idx === 0 && <ShieldCheck className="size-4.5" />}
                {idx === 1 && <Cpu className="size-4.5" />}
                {idx === 2 && <Sparkles className="size-4.5" />}
                {idx === 3 && <Layers className="size-4.5" />}
              </div>
              <div className="space-y-0.5">
                <div className="text-sm font-bold text-stone-900 leading-tight">
                  {badge.title}
                </div>
                <div className="text-xs text-stone-500 font-medium leading-snug">
                  {badge.subtitle}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Flat Technical Architecture Tag Strip */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-mono text-stone-500">
          <span className="font-semibold text-stone-400 uppercase text-[10px]">Built On:</span>
          {TECH_STACK.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full bg-stone-100 border border-stone-200/80 text-stone-700"
            >
              {tech}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}
