"use client";

import React from "react";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";

interface ClosingOctolaneProps {
  onOpenDemo: () => void;
}

export function ClosingOctolane({ onOpenDemo }: ClosingOctolaneProps) {
  return (
    <section className="py-24 sm:py-36 bg-white text-ink-900 text-center border-b border-black/[0.06] flex flex-col items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 space-y-8">
        
        <h2 className="font-editorial text-4xl sm:text-7xl font-normal leading-[1.08] tracking-tight text-ink-900">
          Ready to see it for yourself?
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={onOpenDemo}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-ink-900 hover:bg-black text-white text-sm font-medium transition-all shadow-md active:scale-98"
          >
            <Calendar className="size-4" />
            <span>Schedule demo</span>
          </button>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-stone-50 text-ink-900 text-sm font-medium transition-all border border-black/[0.12] shadow-octo-pill"
          >
            <span>Contact founders</span>
            <ArrowRight className="size-3.5 text-ink-500" />
          </Link>
        </div>

      </div>
    </section>
  );
}
