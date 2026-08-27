"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Calendar, LogIn, ChevronDown } from "lucide-react";

interface HeroOctolaneProps {
  onOpenDemo: () => void;
}

export function HeroOctolane({ onOpenDemo }: HeroOctolaneProps) {
  const [metricCount, setMetricCount] = useState(218);

  useEffect(() => {
    const interval = setInterval(() => {
      setMetricCount((prev) => prev + 1);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[100svh] w-full bg-[#ECEBE7] text-[#141414] flex flex-col justify-between items-center px-6 sm:px-12 pt-8 pb-10 overflow-hidden select-none">
      
      {/* ============================================================ */}
      {/* 1. Chromatic Spectral Prism Wave Beam (Horizontal Light Streak) */}
      {/* ============================================================ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[40%] -translate-y-1/2 h-[340px] w-full overflow-hidden opacity-90 mix-blend-multiply"
      >
        {/* Soft chromatic background glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#4A90E2]/30 via-[#F76B15]/40 to-[#F5A623]/35 blur-[90px]" />

        {/* Sharp spectral dispersion wave line */}
        <div
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-36 w-full blur-[24px] transform -rotate-1 scale-y-75"
          style={{
            background:
              "linear-gradient(90deg, rgba(37,99,235,0.85) 0%, rgba(59,130,246,0.9) 20%, rgba(249,115,22,0.95) 45%, rgba(234,179,8,0.9) 65%, rgba(147,51,234,0.7) 85%, rgba(59,130,246,0.5) 100%)",
            maskImage:
              "radial-gradient(ellipse 95% 55% at 50% 50%, black 30%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 95% 55% at 50% 50%, black 30%, transparent 80%)",
          }}
        />

        {/* Crisp laser core beam */}
        <div
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-10 w-full blur-[8px] transform -rotate-1"
          style={{
            background:
              "linear-gradient(90deg, rgba(96,165,250,0.9) 5%, rgba(251,146,60,1) 40%, rgba(253,224,71,1) 60%, rgba(192,132,252,0.9) 85%, rgba(255,255,255,0.9) 100%)",
            maskImage:
              "radial-gradient(ellipse 90% 70% at 50% 50%, black 20%, transparent 85%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 70% at 50% 50%, black 20%, transparent 85%)",
          }}
        />

        {/* Ultra-white intense center light filament */}
        <div
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-2 w-full blur-[2px] bg-gradient-to-r from-transparent via-white to-transparent opacity-80"
          style={{
            maskImage:
              "radial-gradient(ellipse 80% 100% at 50% 50%, black 40%, transparent 90%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 100% at 50% 50%, black 40%, transparent 90%)",
          }}
        />
      </div>

      {/* ============================================================ */}
      {/* 2. Concentric Wireframe Octagon Rings (Geometric Background Halo) */}
      {/* ============================================================ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[680px] sm:size-[820px] opacity-25"
      >
        <svg viewBox="0 0 400 400" className="size-full fill-none stroke-current text-black">
          <polygon
            points="140,20 260,20 380,140 380,260 260,380 140,380 20,260 20,140"
            strokeWidth="0.75"
            strokeDasharray="4 4"
          />
          <polygon
            points="155,55 245,55 345,155 345,245 245,345 155,345 55,245 55,155"
            strokeWidth="0.75"
          />
          <polygon
            points="170,90 230,90 310,170 310,230 230,310 170,310 90,230 90,170"
            strokeWidth="0.75"
            strokeDasharray="2 2"
          />
        </svg>
      </div>

      {/* ============================================================ */}
      {/* 3. Top Left: 4-Dot Grid Icon + Agent Memory Typewriter Block */}
      {/* ============================================================ */}
      <div className="absolute top-8 left-8 sm:top-10 sm:left-12 z-20 flex flex-col items-start text-left">
        {/* 4-Dot Icon */}
        <div className="grid grid-cols-2 gap-1 mb-4 opacity-70">
          <span className="size-1 bg-black rounded-[0.5px]" />
          <span className="size-1 bg-black rounded-[0.5px]" />
          <span className="size-1 bg-black rounded-[0.5px]" />
          <span className="size-1 bg-black rounded-[0.5px]" />
        </div>

        {/* Monospace Typewriter Memory Notes */}
        <div className="font-code text-[10.5px] sm:text-[11.5px] uppercase leading-[2.1] tracking-[0.09em] text-[#787570]">
          <div className="text-[#141414] font-semibold">// AGENT · MEMORY</div>
          <div>READ 5 YRS OF AUDITS</div>
          <div>EVALUATED 200+ DAST CHECKS</div>
          <div>50 SOVEREIGN COHORTS · FULL CONTEXT</div>
          <div>0 KNOWLEDGE LOST</div>
          <div className="text-[#141414]">DOESN&apos;T QUIT</div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 4. Bottom Right: Agent Live Run Typewriter Block */}
      {/* ============================================================ */}
      <div className="absolute bottom-8 right-8 sm:bottom-10 sm:right-12 z-20 flex flex-col items-end text-right">
        <div className="font-code text-[10.5px] sm:text-[11.5px] uppercase leading-[2.1] tracking-[0.09em] text-[#787570]">
          <div className="text-[#141414] font-semibold">// AGENT · LIVE RUN</div>
          <div>PROPOSED 240 ACTIONS</div>
          <div>
            APPROVED <span className="text-[#141414] font-bold">{metricCount}</span> · REJECTED 12
          </div>
          <div>EVERY DECISION = 1 TRAINING SIGNAL</div>
          <div>MODEL UPDATED {metricCount} TIMES</div>
          <div className="text-[#F76B15] font-semibold">LEARNING NEVER FORGETS</div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 5. Center Core Hero Content */}
      {/* ============================================================ */}
      <div className="relative z-10 mx-auto flex w-full max-w-[920px] flex-1 flex-col items-center justify-center text-center my-auto space-y-7 sm:space-y-9 pt-12 sm:pt-0">
        
        {/* Top Octagon Hollow Loop Emblem (Exact 1:1) */}
        <div className="size-11 sm:size-12 flex items-center justify-center text-black">
          <svg viewBox="0 0 100 100" className="size-full fill-none stroke-current" strokeWidth="8">
            <polygon points="30,10 70,10 90,30 90,70 70,90 30,90 10,70 10,30" />
          </svg>
        </div>

        {/* Big Editorial Display Headline (Exact 1:1 Kerning & Layout) */}
        <h1 className="font-sans text-[clamp(42px,6.8vw,80px)] font-normal tracking-[-0.03em] leading-[1.04] text-[#141414]">
          <span className="block">Superintelligence</span>
          <span className="block">for human judgment</span>
        </h1>

        {/* Buttons Row (Exact 1:1 Octolane Shape & Styling) */}
        <div className="flex flex-col items-center space-y-3 pt-1">
          <div className="flex items-center justify-center gap-2.5">
            {/* Schedule demo button (solid dark pill) */}
            <button
              onClick={onOpenDemo}
              className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-[#141414] hover:bg-black text-[#F4F4F2] text-[14.5px] font-medium shadow-md transition-all active:scale-[0.98] cursor-pointer"
            >
              <Calendar className="size-4 shrink-0 text-[#E0DFDC]" />
              <span>Schedule demo</span>
            </button>

            {/* Login button (white frosted pill with subtle border) */}
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-white hover:bg-stone-50 text-[#141414] text-[14.5px] font-medium transition-all border border-black/15 shadow-[0_2px_8px_rgba(0,0,0,0.06)] active:scale-[0.98]"
            >
              <LogIn className="size-4 shrink-0 text-[#686560]" />
              <span>Login</span>
            </Link>
          </div>

          {/* Muted Email link */}
          <Link
            href="/contact"
            className="text-[13.5px] text-[#6E6A63] hover:text-[#141414] font-normal transition-colors pt-1"
          >
            Contact via email &gt;
          </Link>
        </div>

        {/* Subtitle Lines (Exact 1:1) */}
        <div className="space-y-1 font-sans text-center max-w-lg mx-auto pt-2">
          <p className="text-[15.5px] sm:text-[16.5px] font-normal leading-relaxed text-[#141414]">
            Systems that compound human judgment and deploy it at scale.
          </p>
          <p className="text-[15px] sm:text-[16px] font-normal leading-relaxed text-[#736F68]">
            Every decision, action, and outcome informs the next.
          </p>
        </div>

      </div>

      {/* ============================================================ */}
      {/* 6. Bottom Center: LEARN MORE with Vertical Dotted Guide */}
      {/* ============================================================ */}
      <a
        href="#manifesto"
        className="relative z-10 flex flex-col items-center gap-2.5 font-code text-[11px] uppercase tracking-[0.14em] text-[#7A766F] hover:text-[#141414] transition-colors mt-auto"
      >
        <span>LEARN MORE</span>
        <span className="rule-dots-v h-9 opacity-80" />
      </a>

    </section>
  );
}
