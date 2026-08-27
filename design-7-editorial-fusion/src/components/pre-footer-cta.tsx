"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

interface PreFooterCtaProps {
  onOpenDemo: () => void;
}

export function PreFooterCta({ onOpenDemo }: PreFooterCtaProps) {
  return (
    <section className="py-20 sm:py-28 bg-[#FAFAF7] text-center border-b border-[#E7E5DC]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="rounded-3xl bg-[#141312] text-white p-8 sm:p-14 border border-[#2D2B28] shadow-2xl space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-400 text-xs font-mono font-bold">
              <ShieldCheck className="size-3.5" />
              <span>START YOUR ENTERPRISE AUDIT</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-serif font-normal text-white tracking-tight leading-tight">
              Bring sovereign AI intelligence <br />
              <span className="italic font-serif text-accent-400">to your stack today.</span>
            </h2>

            <p className="text-xs sm:text-sm text-stone-400 max-w-lg mx-auto font-normal leading-relaxed">
              Verify your web launch security score in 3.8 minutes or evaluate Indic voice mock interview simulations with zero disruption.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={onOpenDemo}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white hover:bg-stone-200 text-[#141312] text-xs sm:text-sm font-bold transition-all shadow-md hover:scale-105"
            >
              <span>Request Sandbox Access</span>
              <ArrowRight className="size-4" />
            </button>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1A1918] hover:bg-[#2D2B28] text-white text-xs sm:text-sm font-semibold transition-colors border border-[#2D2B28]"
            >
              <span>Speak to Founding Team</span>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
