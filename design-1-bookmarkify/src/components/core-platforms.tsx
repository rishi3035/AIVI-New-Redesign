"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, CheckCircle2, ShieldCheck, Sparkles, Zap, ArrowUpRight } from "lucide-react";
import { CORE_PLATFORMS } from "@/lib/data";
import { ProductMockup } from "./product-mockup";

interface CorePlatformsProps {
  onOpenDemoCategory: (categoryName: string) => void;
}

export function CorePlatforms({ onOpenDemoCategory }: CorePlatformsProps) {
  return (
    <section id="platforms" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 sm:space-y-32">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200/80 text-accent-700 text-xs font-semibold uppercase tracking-wider">
            <span>Flagship Production Platforms</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-950">
            Engineered for Impact. Deployed for Scale.
          </h2>
          <p className="text-base sm:text-lg text-stone-600 leading-relaxed font-normal">
            Three independent, high-velocity AI platforms solving core bottlenecks across security, hiring, and generative search visibility.
          </p>
        </motion.div>

        {/* Alternating Feature Rows */}
        <div className="space-y-24 sm:space-y-32">
          {CORE_PLATFORMS.map((platform, index) => {
            const isReversed = index % 2 !== 0;

            return (
              <motion.div
                key={platform.id}
                id={platform.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${
                  isReversed ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Visual Mockup Column (Stacks on mobile, alternating on desktop) */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <ProductMockup type={platform.mockupType} url={platform.url} />
                </div>

                {/* Content Column */}
                <div
                  className={`lg:col-span-5 space-y-6 text-left ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  {/* Category & Status */}
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-semibold text-accent-600 uppercase tracking-wider font-mono">
                      {platform.category}
                    </span>
                    <span className="text-stone-300">•</span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      {platform.stageLabel}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <div className="space-y-2">
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 leading-tight">
                      {platform.name}
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-stone-600">
                      {platform.tagline}
                    </p>
                  </div>

                  {/* Structured Challenge / Execution / Impact Breakdown */}
                  <div className="space-y-3.5 pt-1 text-xs sm:text-sm">
                    <div className="p-3.5 rounded-2xl bg-white border border-stone-200/80 shadow-2xs space-y-1">
                      <div className="font-semibold text-stone-900 flex items-center gap-1.5">
                        <span className="text-accent-500 font-mono">01.</span> Challenge
                      </div>
                      <p className="text-stone-600 leading-relaxed font-normal">
                        {platform.challenge}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-white border border-stone-200/80 shadow-2xs space-y-1">
                      <div className="font-semibold text-stone-900 flex items-center gap-1.5">
                        <span className="text-accent-500 font-mono">02.</span> Execution
                      </div>
                      <p className="text-stone-600 leading-relaxed font-normal">
                        {platform.execution}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-white border border-stone-200/80 shadow-2xs space-y-1">
                      <div className="font-semibold text-stone-900 flex items-center gap-1.5">
                        <span className="text-accent-500 font-mono">03.</span> Impact
                      </div>
                      <p className="text-stone-600 leading-relaxed font-normal">
                        {platform.impact}
                      </p>
                    </div>
                  </div>

                  {/* Key Metric Highlights */}
                  <div className="grid grid-cols-3 gap-2.5 pt-1">
                    {platform.stats.map((stat, i) => (
                      <div
                        key={i}
                        className="p-2.5 rounded-xl bg-stone-50 border border-stone-200/60 text-center"
                      >
                        <div className="text-xs sm:text-sm font-bold font-mono text-stone-900">
                          {stat.value}
                        </div>
                        <div className="text-[10px] text-stone-500 font-medium truncate mt-0.5">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* CTA Buttons */}
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold transition-all shadow-sm hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <span>{platform.ctaText}</span>
                      <ArrowUpRight className="size-3.5" />
                    </a>

                    <button
                      onClick={() => onOpenDemoCategory(platform.name)}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-stone-100 hover:bg-stone-200/80 text-stone-700 text-xs font-medium transition-colors"
                    >
                      <span>Request Walkthrough</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
