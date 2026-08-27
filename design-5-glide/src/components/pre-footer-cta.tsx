"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles, ArrowUpRight } from "lucide-react";

interface PreFooterCtaProps {
  onOpenDemo: () => void;
}

export function PreFooterCta({ onOpenDemo }: PreFooterCtaProps) {
  return (
    <section className="py-20 sm:py-28 bg-[#FAFAFA] text-center border-b border-stone-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Glide Quote Pullout */}
        <div className="space-y-4 max-w-2xl mx-auto">
          <p className="text-xl sm:text-2xl font-serif text-stone-800 leading-relaxed italic">
            &ldquo;The future of Indian enterprise software isn&apos;t just AI generating text. It&apos;s sovereign AI that understands regulatory compliance and vernacular language from day one.&rdquo;
          </p>
          <div className="text-xs font-mono font-bold text-stone-500 uppercase">
            AIVI Intelligence · Sovereign Architecture Manifesto
          </div>
        </div>

        {/* Large Action Banner */}
        <div className="rounded-3xl bg-stone-950 text-white p-8 sm:p-14 border border-stone-800 shadow-2xl space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
              Drop your first workflow <br />
              <span className="text-accent-400">today.</span>
            </h2>
            <p className="text-sm sm:text-base text-stone-400 max-w-lg mx-auto font-normal">
              Audit your web security score in 3.8 minutes or test an Indic vernacular voice mock interview on live student cohorts.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={onOpenDemo}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white hover:bg-stone-100 text-stone-950 text-xs sm:text-sm font-bold transition-all shadow-md hover:scale-105"
            >
              <span>Request Enterprise Sandbox</span>
              <ArrowRight className="size-4" />
            </button>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-xs sm:text-sm font-semibold transition-colors border border-stone-800"
            >
              <span>Speak to Founding Engineers</span>
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
