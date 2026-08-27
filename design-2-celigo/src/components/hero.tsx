"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Sparkles, ChevronRight, ExternalLink } from "lucide-react";
import { CATEGORY_CHIPS } from "@/lib/data";
import { HeroWorkflowWindow } from "./hero-workflow-window";

interface HeroProps {
  onOpenDemo: () => void;
}

export function Hero({ onOpenDemo }: HeroProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative pt-12 sm:pt-20 pb-20 sm:pb-32 bg-[#05070E] text-white overflow-hidden">
      
      {/* 1. Celigo-inspired Cosmic Radial Glowing Aura */}
      <div className="absolute top-[32%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[1100px] h-[550px] sm:h-[800px] pointer-events-none -z-0">
        <div className="w-full h-full rounded-full bg-gradient-to-tr from-cyan-500/25 via-fuchsia-500/20 to-orange-500/30 blur-[120px] opacity-75 animate-pulse-slow" />
      </div>

      {/* 2. Secondary ambient center light */}
      <div className="absolute top-[28%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] h-[300px] sm:h-[450px] bg-radial from-orange-400/20 via-purple-600/10 to-transparent blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8 sm:space-y-10">
        
        {/* Eyebrow Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 shadow-[0_0_20px_rgba(255,255,255,0.05)] text-slate-200 text-xs font-medium backdrop-blur-xl"
        >
          <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>DPIIT Recognized Startup</span>
          <span className="text-white/30">•</span>
          <span className="text-slate-300 font-mono">HQ Gorakhpur, UP</span>
        </motion.div>

        {/* Hero Title & Subtitle with Confident Typography */}
        <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08] drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]"
          >
            Built for Bharat.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500 block sm:inline">
              Proven Before It&apos;s Promised.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed drop-shadow-sm"
          >
            HackMyWebsite audits your site&apos;s security. RankMind tracks your visibility in AI search. Campus &amp; Career OS turns students into hires.
          </motion.p>
        </div>

        {/* Action Buttons (Celigo / Learn More Pill Pattern) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-1"
        >
          <button
            onClick={() => scrollToSection("platforms")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white hover:bg-slate-100 text-slate-950 font-bold text-sm transition-all shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:scale-[1.03] active:scale-[0.98]"
          >
            <span>Explore the Platforms</span>
            <ArrowRight className="size-4 text-slate-900" />
          </button>
          
          <button
            onClick={onOpenDemo}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold text-sm transition-all backdrop-blur-md hover:border-white/40 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Book a Founder Demo</span>
          </button>
        </motion.div>

        {/* Clickable Quick Navigation Chip Row */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
          className="pt-2 pb-2 flex flex-col items-center justify-center gap-3"
        >
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider font-mono">
            Explore by category:
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 max-w-3xl">
            {CATEGORY_CHIPS.map((chip) => (
              <button
                key={chip.label}
                onClick={() => scrollToSection(chip.targetId)}
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 text-xs font-medium backdrop-blur-md hover:border-orange-500/50 hover:text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>{chip.label}</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[9px] font-mono uppercase font-bold ${
                    chip.badge === "Live"
                      ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                      : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                  }`}
                >
                  {chip.badge}
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* 3. The Iconic Floating Hero Window Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
          className="pt-8 sm:pt-14 max-w-5xl mx-auto"
        >
          <HeroWorkflowWindow />
        </motion.div>

      </div>
    </section>
  );
}
