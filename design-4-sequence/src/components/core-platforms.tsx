"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Zap,
  Bot,
  CircleCheck,
  Copy,
  Check,
  Lock,
  Sparkles,
  Search,
  ExternalLink,
  Mic,
  TrendingUp,
  FileText,
  Users,
  Award,
  ArrowRight,
  Radio,
  Star,
  Quote,
  Scale,
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Terminal,
  Cpu,
  Hospital,
} from "lucide-react";
import { CORE_PLATFORMS } from "@/lib/data";

interface CorePlatformsProps {
  onOpenDemoCategory: (categoryName: string) => void;
}

export function CorePlatforms({ onOpenDemoCategory }: CorePlatformsProps) {
  const [activePlatformId, setActivePlatformId] = useState<string>("hackmywebsite");
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="platforms" className="py-20 sm:py-28 bg-[#FCFCFB] border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Sequence Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-stone-500 font-sans">
            Sovereign Product Portfolio
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-stone-900 font-normal tracking-tight leading-tight">
            Built for enterprise reliability <br />
            <span className="italic font-serif">proven on live production systems</span>
          </h2>
          <p className="text-base sm:text-lg text-stone-600 font-normal leading-relaxed">
            From automated vulnerability audits to Indic career intelligence and Generative Engine Optimization, each platform is engineered for sovereign compliance.
          </p>
        </div>

        {/* 3 Large Sequence-Style White B2B Cards */}
        <div className="space-y-12 sm:space-y-16">
          {CORE_PLATFORMS.map((platform, index) => {
            const isReversed = index % 2 === 1;

            return (
              <div
                key={platform.id}
                id={platform.id}
                className="rounded-3xl bg-white border border-stone-200/90 shadow-[0_10px_40px_rgba(0,0,0,0.04)] p-6 sm:p-10 lg:p-12 overflow-hidden"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                    isReversed ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Left Column: Product Information & Value Proof */}
                  <div
                    className={`space-y-6 ${
                      isReversed ? "lg:col-span-6 lg:order-2" : "lg:col-span-6"
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-stone-100 text-stone-700 text-xs font-mono font-bold uppercase">
                          {platform.category}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
                          {platform.stageLabel}
                        </span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-serif font-normal text-stone-900 leading-tight">
                        {platform.name}
                      </h3>
                      <p className="text-sm sm:text-base text-stone-600 font-medium leading-relaxed">
                        {platform.tagline}
                      </p>
                    </div>

                    {/* Challenge / Execution / Impact Pills */}
                    <div className="space-y-3 pt-1">
                      <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/70 text-xs space-y-1">
                        <span className="font-bold text-stone-900 uppercase font-mono text-[10px]">
                          The Problem:
                        </span>
                        <p className="text-stone-600 leading-relaxed">{platform.challenge}</p>
                      </div>

                      <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/70 text-xs space-y-1">
                        <span className="font-bold text-stone-900 uppercase font-mono text-[10px]">
                          Engineering Execution:
                        </span>
                        <p className="text-stone-600 leading-relaxed">{platform.execution}</p>
                      </div>
                    </div>

                    {/* Key Metric Chips */}
                    <div className="grid grid-cols-3 gap-2.5 pt-1">
                      {platform.stats.map((stat, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-2xl bg-stone-100/70 text-center border border-stone-200/60"
                        >
                          <div className="text-sm sm:text-base font-black font-mono text-stone-900">
                            {stat.value}
                          </div>
                          <div className="text-[10px] text-stone-500 font-medium truncate">
                            {stat.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Action CTAs */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      {platform.isExternal ? (
                        <a
                          href={platform.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-stone-950 hover:bg-stone-800 text-white text-xs font-bold transition-all shadow-sm hover:scale-[1.02] active:scale-[0.98]"
                        >
                          <span>Launch Platform</span>
                          <ArrowUpRight className="size-3.5" />
                        </a>
                      ) : (
                        <a
                          href={platform.url}
                          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-stone-950 hover:bg-stone-800 text-white text-xs font-bold transition-all shadow-sm hover:scale-[1.02] active:scale-[0.98]"
                        >
                          <span>Explore Overview</span>
                          <ArrowRight className="size-3.5" />
                        </a>
                      )}

                      <button
                        onClick={() => onOpenDemoCategory(platform.name)}
                        className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold transition-colors"
                      >
                        <span>Request Architecture Walkthrough</span>
                      </button>
                    </div>
                  </div>

                  {/* Right Column: High-Fidelity Sequence Visual Preview */}
                  <div
                    className={`${
                      isReversed ? "lg:col-span-6 lg:order-1" : "lg:col-span-6"
                    }`}
                  >
                    <div className="rounded-2xl bg-stone-950 text-white border border-stone-800 shadow-2xl p-5 sm:p-7 space-y-4">
                      
                      {/* Browser / Console Bar */}
                      <div className="flex items-center justify-between pb-3 border-b border-stone-800 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="size-2.5 rounded-full bg-rose-500/80" />
                          <span className="size-2.5 rounded-full bg-amber-500/80" />
                          <span className="size-2.5 rounded-full bg-emerald-500/80" />
                        </div>
                        <span className="font-mono text-stone-400 text-[11px] truncate max-w-[200px]">
                          {platform.url}
                        </span>
                        <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                      </div>

                      {/* Content specific to platform */}
                      {platform.id === "hackmywebsite" && (
                        <div className="space-y-3 text-left">
                          <div className="p-3 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-between text-xs font-mono">
                            <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                              <ShieldCheck className="size-3.5" />
                              DAST + SAST Scan
                            </span>
                            <span className="text-stone-300">Launch Score: 92/100</span>
                          </div>

                          <div className="p-3 rounded-xl bg-black border border-stone-800 space-y-2">
                            <div className="flex items-center justify-between text-[10px] font-mono text-stone-400">
                              <span>Cursor / Claude Code Prompt</span>
                              <button
                                onClick={() =>
                                  handleCopy(
                                    "Add Strict-Transport-Security in security headers."
                                  )
                                }
                                className="text-stone-300 hover:text-white"
                              >
                                {copied ? "Copied" : "Copy"}
                              </button>
                            </div>
                            <code className="block text-xs font-mono text-emerald-300 truncate">
                              // Remediation: Set max-age=63072000; includeSubDomains; preload
                            </code>
                          </div>
                        </div>
                      )}

                      {platform.id === "campus-career-os" && (
                        <div className="space-y-3 text-left">
                          <div className="p-3 rounded-xl bg-stone-900 border border-stone-800 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                            <div>
                              <div className="text-orange-400 font-bold">92/100</div>
                              <div className="text-[9px] text-stone-400">ATS Score</div>
                            </div>
                            <div>
                              <div className="text-cyan-400 font-bold">Sarvam AI</div>
                              <div className="text-[9px] text-stone-400">Indic Voice</div>
                            </div>
                            <div>
                              <div className="text-emerald-400 font-bold">94%</div>
                              <div className="text-[9px] text-stone-400">Fit Rate</div>
                            </div>
                          </div>

                          <div className="p-3 rounded-xl bg-black border border-stone-800 text-xs font-mono text-orange-300">
                            Hindi, Hinglish &amp; English real-time voice interview simulation active.
                          </div>
                        </div>
                      )}

                      {platform.id === "rankmind" && (
                        <div className="space-y-3 text-left">
                          <div className="p-3 rounded-xl bg-stone-900 border border-stone-800 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs font-mono">
                            <div>
                              <div className="text-stone-400 text-[9px]">ChatGPT</div>
                              <div className="text-white font-bold">84%</div>
                            </div>
                            <div>
                              <div className="text-stone-400 text-[9px]">Perplexity</div>
                              <div className="text-white font-bold">91%</div>
                            </div>
                            <div>
                              <div className="text-stone-400 text-[9px]">Claude</div>
                              <div className="text-white font-bold">78%</div>
                            </div>
                            <div>
                              <div className="text-stone-400 text-[9px]">Gemini</div>
                              <div className="text-white font-bold">82%</div>
                            </div>
                          </div>

                          <div className="p-3 rounded-xl bg-black border border-stone-800 text-xs font-mono text-cyan-300">
                            GEO Optimization: +42% Brand Share of Voice growth in AI answers.
                          </div>
                        </div>
                      )}

                      <div className="pt-2 text-[10px] font-mono text-stone-400 flex items-center justify-between border-t border-stone-800">
                        <span>Production Telemetry Verified</span>
                        <span className="text-emerald-400">100% Retested</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
