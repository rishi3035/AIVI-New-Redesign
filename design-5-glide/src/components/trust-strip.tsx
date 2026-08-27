"use client";

import React from "react";
import { ShieldCheck, Cpu, Sparkles, Layers, Zap } from "lucide-react";
import { TRUST_BADGES, TECH_STACK } from "@/lib/data";

export function TrustStrip() {
  return (
    <section className="py-14 bg-stone-50 border-y border-stone-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-center">
        
        <p className="text-xs font-semibold uppercase tracking-wider text-stone-400 font-mono">
          Trusted by Indian Enterprises, Universities &amp; Sovereign Regulators
        </p>

        {/* Glide Continuous Logo Ribbon with Side Fade Gradients */}
        <div className="relative w-full overflow-hidden">
          {/* Left / Right Fade Gradients */}
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-stone-50 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-stone-50 to-transparent z-10 pointer-events-none" />

          <div className="flex items-center justify-start sm:justify-center gap-4 sm:gap-6 overflow-x-auto pb-2 scrollbar-none">
            {TRUST_BADGES.map((badge, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white border border-stone-200/80 shadow-2xs shrink-0"
              >
                <div className="size-8 rounded-xl bg-stone-100 flex items-center justify-center text-stone-900">
                  {idx === 0 && <ShieldCheck className="size-4" />}
                  {idx === 1 && <Cpu className="size-4" />}
                  {idx === 2 && <Sparkles className="size-4" />}
                  {idx === 3 && <Layers className="size-4" />}
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-stone-900 leading-tight">
                    {badge.title}
                  </div>
                  <div className="text-[10px] text-stone-500 font-medium">
                    {badge.subtitle}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono text-stone-500">
          <span className="font-semibold text-stone-400 uppercase text-[10px]">Stack:</span>
          {TECH_STACK.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full bg-white border border-stone-200 text-stone-700 shadow-2xs"
            >
              {tech}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}
