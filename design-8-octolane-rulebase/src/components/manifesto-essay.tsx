"use client";

import React from "react";
import { Sparkles, ShieldCheck } from "lucide-react";

export function ManifestoEssay() {
  return (
    <section id="manifesto" className="py-24 sm:py-32 bg-[#0E0E0E] text-white border-b border-white/10 relative overflow-hidden">
      
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] bg-[#F76B15]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10 text-left">
        
        {/* Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-stone-300">
            <span className="size-1.5 rounded-full bg-[#F76B15]" />
            <span>THE SOVEREIGN BHARAT MANIFESTO</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-editorial font-normal text-white tracking-tight leading-tight">
            Superintelligence for sovereign judgment.
          </h2>
        </div>

        {/* Essay Body (Octolane Style) */}
        <div className="space-y-6 text-sm sm:text-base text-stone-300 font-sans leading-relaxed">
          <p className="text-lg sm:text-xl font-editorial text-white leading-relaxed">
            Throughout history, humanity has learned how to preserve knowledge, accumulate capital, and scale computation. One form of intelligence has remained remarkably difficult to accumulate: domain-specific human judgment.
          </p>

          <p>
            Every organization records what happened. Security scans finish. Resumes are parsed. Prescriptions are written. Court petitions are filed. What rarely survives is the deep reasoning behind those decisions — why one vulnerability was prioritized over another, why an Indic speech prompt unlocked a candidate&apos;s potential, or why an exception was granted. Those moments of judgment are usually discussed, then lost.
          </p>

          <blockquote className="p-6 rounded-2xl bg-white/[0.03] border-l-2 border-[#F76B15] font-editorial text-lg sm:text-xl text-stone-200 italic my-6">
            &ldquo;Knowledge can be indexed. Sovereign judgment must be accumulated and verified.&rdquo;
          </blockquote>

          <p>
            AIVI builds deterministic AI operating systems that continuously learn from decisions, actions, and regulatory outcomes across Bharat. Every decision gives the system another opportunity to improve — accumulating domain intelligence that stays strictly within sovereign Indian datacenters.
          </p>

          <p className="text-stone-400 font-mono text-xs">
            // AIVI Intelligence Private Limited · DPIIT Recognized Startup DIPP162791 · Gorakhpur &amp; Kanpur, UP
          </p>
        </div>

      </div>
    </section>
  );
}
