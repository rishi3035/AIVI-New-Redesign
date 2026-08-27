"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Sparkles, ChevronRight, ExternalLink } from "lucide-react";
import { CATEGORY_CHIPS } from "@/lib/data";
import { ProductMockup } from "./product-mockup";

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
    <section className="relative pt-8 sm:pt-14 pb-16 sm:pb-24 overflow-hidden">
      {/* Soft decorative background shape (Bookmarkify style: low opacity, warm ambient blur) */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] sm:w-[950px] h-[450px] sm:h-[650px] bg-gradient-to-tr from-orange-200/35 via-stone-200/35 to-orange-100/25 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 sm:space-y-10">
        
        {/* Eyebrow Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-stone-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.03)] text-stone-700 text-xs font-medium backdrop-blur-sm"
        >
          <span className="size-2 rounded-full bg-accent-500 animate-pulse" />
          <span>DPIIT Recognized Startup</span>
          <span className="text-stone-300">•</span>
          <span className="text-stone-500">HQ Gorakhpur, UP</span>
        </motion.div>

        {/* Hero Title & Subtitle with Stagger Animation */}
        <div className="max-w-4xl mx-auto space-y-4 sm:space-y-5">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-stone-950 leading-[1.08]"
          >
            Built for Bharat.{" "}
            <span className="text-stone-900 block sm:inline">
              Proven Before It&apos;s Promised.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            className="text-base sm:text-lg lg:text-xl text-stone-600 max-w-3xl mx-auto font-normal leading-relaxed"
          >
            HackMyWebsite audits your site&apos;s security. RankMind tracks your visibility in AI search. Campus &amp; Career OS turns students into hires.
          </motion.p>
        </div>

        {/* Clickable Quick Navigation Chip Row (Bookmarkify "How will you use it?" pattern) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
          className="pt-1 pb-2 flex flex-col items-center justify-center gap-3"
        >
          <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider">
            Explore by category
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 max-w-3xl">
            {CATEGORY_CHIPS.map((chip) => (
              <button
                key={chip.label}
                onClick={() => scrollToSection(chip.targetId)}
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-stone-50 border border-stone-200/90 text-stone-800 text-xs font-medium shadow-xs hover:border-accent-500/50 hover:text-accent-600 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>{chip.label}</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[9px] font-mono uppercase font-bold ${
                    chip.badge === "Live"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-amber-50 text-amber-700 border border-amber-200"
                  }`}
                >
                  {chip.badge}
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Hero CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-1"
        >
          <button
            onClick={() => scrollToSection("platforms")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-accent-500 hover:bg-accent-600 text-white font-semibold text-sm transition-all shadow-[0_4px_20px_rgba(249,115,22,0.3)] hover:shadow-[0_6px_24px_rgba(249,115,22,0.4)] hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Explore the Platforms</span>
            <ArrowRight className="size-4" />
          </button>
          
          <button
            onClick={onOpenDemo}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-stone-50 text-stone-800 border border-stone-300/80 font-semibold text-sm transition-all shadow-xs hover:border-stone-400 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Book a Founder Demo</span>
          </button>
        </motion.div>

        {/* Hero Visual Mockup with Mintlify-style Tab Bar */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
          className="pt-8 sm:pt-12 max-w-5xl mx-auto relative"
        >
          <ProductMockup
            type="hackmywebsite"
            url="https://hackmywebsite.io"
            allowTabSwitch={true}
          />
        </motion.div>

      </div>
    </section>
  );
}
