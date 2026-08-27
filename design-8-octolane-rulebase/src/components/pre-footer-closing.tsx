"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

interface PreFooterClosingProps {
  onOpenDemo: () => void;
}

export function PreFooterClosing({ onOpenDemo }: PreFooterClosingProps) {
  return (
    <section className="py-24 sm:py-32 bg-[#0E0E0E] text-center border-b border-white/10 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
        
        <div className="space-y-4">
          <p className="text-3xl sm:text-6xl font-editorial font-normal text-white tracking-tight">
            Ready to see it for yourself?
          </p>

          <p className="text-sm sm:text-base text-stone-400 max-w-lg mx-auto font-normal">
            Deploy an automated security audit in 3.8 minutes or trial Indic vernacular voice mock interviews with your team today.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={onOpenDemo}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-stone-200 text-black text-xs sm:text-sm font-bold transition-all shadow-xl hover:scale-105"
          >
            <span>Schedule Demo</span>
            <ArrowRight className="size-4" />
          </button>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#141312] hover:bg-[#1C1B1A] text-white text-xs sm:text-sm font-semibold transition-colors border border-white/10"
          >
            <span>Contact Founding Team</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
