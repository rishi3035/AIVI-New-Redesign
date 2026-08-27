"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, ArrowRight, Sparkles } from "lucide-react";

export function AnnouncementBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 top-0 z-50 flex h-8 items-center justify-center px-4 bg-black/80 text-white/90 backdrop-blur-xl border-b border-white/10 text-xs font-mono">
      <div className="flex items-center gap-2 max-w-4xl truncate">
        <span className="inline-flex items-center gap-1.5 text-accent-400 font-semibold">
          <Sparkles className="size-3 text-emerald-400 animate-pulse" />
          <span className="hidden sm:inline">New:</span>
        </span>
        <span className="truncate text-stone-300">
          Sovereign Indic Voice Mock AI with Sarvam AI integration is now live on Campus OS.
        </span>
        <a
          href="#howItWorks"
          className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 underline underline-offset-2 ml-1"
        >
          <span>Explore flow</span>
          <ArrowRight className="size-3" />
        </a>
      </div>

      <button
        onClick={() => setVisible(false)}
        aria-label="Dismiss banner"
        className="absolute right-3 text-stone-400 hover:text-white transition-colors"
      >
        <X className="size-3.5" />
      </button>
    </div>
  );
}
