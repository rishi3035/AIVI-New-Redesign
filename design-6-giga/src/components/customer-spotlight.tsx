"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Star, Award, TrendingUp } from "lucide-react";

export function CustomerSpotlight() {
  return (
    <section id="spotlight" className="py-24 bg-[#060606] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="space-y-3 text-left">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-accent-400 font-bold uppercase">
            <span className="size-1.5 rounded-full bg-accent-400 animate-pulse" />
            <span>ENTERPRISE CASE STUDY SPOTLIGHT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            See how enterprises scale with sovereign AIVI agents
          </h2>
        </div>

        {/* Featured Case Study Card (Giga Spotlight Style) */}
        <div className="rounded-3xl bg-[#0A0A0A] border border-white/10 p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
          
          {/* Left: High-Impact Visual Metric Block */}
          <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-emerald-950/80 via-black to-[#0C0C0C] border border-emerald-800/40 p-8 flex flex-col justify-between min-h-[320px] relative overflow-hidden">
            
            <div className="space-y-2 relative z-10">
              <div className="px-3 py-1 rounded-full bg-emerald-900/60 border border-emerald-700/60 text-emerald-300 font-mono text-[11px] font-bold w-fit">
                VERIFIED PRODUCTION DEPLOYMENT
              </div>
              <div className="text-xs font-mono text-stone-400">
                FinScale Labs &amp; Regional Campuses
              </div>
            </div>

            <div className="space-y-1 relative z-10">
              <div className="text-xs font-mono text-stone-400 uppercase">
                First-Audit Resolution Rate
              </div>
              <div className="text-5xl sm:text-6xl font-mono font-bold text-emerald-400">
                92%+
              </div>
              <div className="text-[11px] font-mono text-stone-400">
                1-Click Cursor / Claude Prompt Remediation
              </div>
            </div>

          </div>

          {/* Right: Testimonial & Quote Details */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="size-4 fill-amber-400" />
              ))}
            </div>

            <blockquote className="text-base sm:text-xl font-serif text-stone-100 leading-relaxed italic">
              &ldquo;At FinScale Labs, we audit mission-critical fintech infrastructure across multiple cloud environments. Hack My Website caught two critical missing security headers and an unauthenticated staging API endpoint right before our regulatory audit. The automated 1-click Cursor prompt resolved in 15 minutes what normally demands half a day of manual engineering.&rdquo;
            </blockquote>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-base font-bold text-white">
                  Rajeshwar Verma
                </div>
                <div className="text-xs font-mono text-stone-400">
                  Principal Security Architect · FinScale Labs
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-emerald-500/40 text-emerald-400 hover:bg-emerald-950/40 text-xs font-mono font-bold transition-all"
              >
                <span>Read Full Audit Story</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
