"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Sparkles, ChevronRight, ExternalLink } from "lucide-react";
import { CATEGORY_CHIPS } from "@/lib/data";
import { MarqueeTicker } from "./marquee-ticker";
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
    <section className="relative pt-10 sm:pt-16 pb-20 sm:pb-32 bg-[#05070B] text-white overflow-hidden">
      
      {/* Background Subtle Radial Gradient Mesh */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[1200px] h-[500px] sm:h-[750px] bg-gradient-to-tr from-cyan-500/15 via-orange-500/15 to-purple-500/15 rounded-full blur-[140px] pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6 sm:space-y-8">
        
        {/* 1. Agenta Style Eyebrow with Side Line Dividers */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="flex items-center justify-center gap-3"
        >
          <div className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-white/20" />
          <div className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-xl transition-all duration-200 hover:border-white/20 hover:bg-white/10 shadow-xs">
            <span className="size-2 rounded-full bg-[#A8F1F7] animate-pulse" />
            <span className="font-mono text-xs text-slate-300 transition-colors group-hover:text-white">
              DPIIT Recognized Startup · HQ Gorakhpur, UP
            </span>
          </div>
          <div className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-white/20" />
        </motion.div>

        {/* 2. Agenta Signature Typography (Display Sans + Editorial Italic Accent) */}
        <div className="max-w-4xl mx-auto space-y-3 sm:space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.08]"
          >
            Built for Bharat.
            <br />
            <span className="font-serif italic font-normal text-[#A8F1F7] drop-shadow-[0_0_25px_rgba(168,241,247,0.3)]">
              Proven before it&apos;s promised.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            className="mx-auto max-w-[640px] text-slate-400 text-sm sm:text-base leading-relaxed"
          >
            HackMyWebsite audits your site&apos;s security in 3 minutes. RankMind tracks your AI search visibility. Campus &amp; Career OS turns students into corporate hires.
          </motion.p>
        </div>

        {/* 3. Agenta Exact Button Cluster (Aqua Primary Pill + Dashed Secondary Capsule) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
          className="flex flex-col min-[420px]:flex-row items-center justify-center gap-3 pt-2"
        >
          <button
            onClick={() => scrollToSection("platforms")}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-[#A8F1F7] hover:bg-[#A8F1F7]/85 text-neutral-950 font-bold text-sm shadow-[0_0_20px_rgba(168,241,247,0.35)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Begin Now</span>
            <ArrowRight className="size-4 text-neutral-950" />
          </button>

          <button
            onClick={onOpenDemo}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg border border-[#A8F1F2]/60 border-dashed bg-[#A8F1F7]/10 text-white text-sm font-semibold transition-all duration-200 hover:scale-[1.02] hover:border-[#A8F1F7] hover:bg-[#A8F1F7]/20"
          >
            <span>Book Founder Demo</span>
          </button>
        </motion.div>

        {/* 4. Agenta Double Animated Infinite Marquee Ticker Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="pt-4"
        >
          <MarqueeTicker />
        </motion.div>

        {/* 5. Curved Showcase Window Display */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
          className="pt-4 sm:pt-8 max-w-5xl mx-auto"
        >
          <HeroWorkflowWindow />
        </motion.div>

      </div>
    </section>
  );
}
