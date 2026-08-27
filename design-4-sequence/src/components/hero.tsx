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
  Play,
  Pause,
  Star,
  Layers,
  ArrowUpRight,
  Database,
  Terminal,
  Activity,
  Cpu,
  Globe,
  CheckCircle2,
} from "lucide-react";

interface HeroProps {
  onOpenDemo: () => void;
}

export function Hero({ onOpenDemo }: HeroProps) {
  const [activeTab, setActiveTab] = useState<"hackmywebsite" | "campusos" | "rankmind">(
    "hackmywebsite"
  );
  const [copied, setCopied] = useState(false);
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative pt-12 sm:pt-20 pb-20 sm:pb-28 overflow-hidden bg-gradient-to-b from-[#EBF5FC]/60 via-[#F7F4FB]/50 to-white text-stone-900 text-center">
      
      {/* Background Soft Atmospheric Blur Radiance */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] sm:w-[1200px] h-[400px] sm:h-[600px] bg-gradient-to-b from-[#D4EEFF]/40 via-[#F3EEFA]/30 to-transparent blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-7 sm:space-y-9">
        
        {/* 1. Sequence Eyebrow (Clean Sans-Serif, Muted Gray) */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-xs sm:text-sm font-medium text-stone-500 tracking-normal uppercase font-sans"
        >
          Automated Security, Generative AI Search &amp; Indic Career OS for modern India
        </motion.div>

        {/* 2. Sequence Editorial Serif Display Headline */}
        <div className="max-w-4xl mx-auto space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-serif font-normal text-stone-900 tracking-tight leading-[1.12]"
          >
            AI Security and Operating Systems <br className="hidden sm:inline" />
            <span className="italic font-serif">for custom enterprise workflows</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-stone-600 max-w-2xl mx-auto font-normal leading-relaxed"
          >
            AIVI unifies automated security audits, generative search visibility, and vernacular career intelligence in one sovereign AI platform.
            Unlock error-free operations and run workflows on autopilot.
          </motion.p>
        </div>

        {/* 3. Sequence Centered Black Pill Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="pt-1 flex items-center justify-center gap-3"
        >
          <button
            onClick={onOpenDemo}
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-stone-950 hover:bg-stone-800 text-white font-semibold text-sm transition-all duration-200 shadow-md hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Book a demo</span>
          </button>
        </motion.div>

        {/* 4. Sequence Agent 3-Card Grid Showcase with Hairline Dotted Grid Lines */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="pt-6 sm:pt-10 max-w-6xl mx-auto"
        >
          {/* Outer Showcase Box with Dotted Border Guidelines */}
          <div className="relative rounded-3xl border border-dashed border-stone-300/80 bg-white/70 backdrop-blur-xl p-4 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)] text-left">
            
            {/* Top Switcher Tabs */}
            <div className="flex flex-wrap items-center justify-between pb-6 border-b border-stone-200/80 gap-3">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-stone-900 animate-pulse" />
                <span className="font-mono text-xs font-bold text-stone-800 uppercase">
                  ✦ AIVI Enterprise Agent Pipeline
                </span>
              </div>

              {/* Product Pills inside Showcase Header */}
              <div className="flex items-center gap-1 p-1 bg-stone-100/80 rounded-full border border-stone-200/70">
                <button
                  onClick={() => setActiveTab("hackmywebsite")}
                  className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all ${
                    activeTab === "hackmywebsite"
                      ? "bg-white text-stone-950 shadow-2xs"
                      : "text-stone-600 hover:text-stone-950"
                  }`}
                >
                  Hack My Website
                </button>
                <button
                  onClick={() => setActiveTab("campusos")}
                  className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all ${
                    activeTab === "campusos"
                      ? "bg-white text-stone-950 shadow-2xs"
                      : "text-stone-600 hover:text-stone-950"
                  }`}
                >
                  Campus &amp; Career OS
                </button>
                <button
                  onClick={() => setActiveTab("rankmind")}
                  className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all ${
                    activeTab === "rankmind"
                      ? "bg-white text-stone-950 shadow-2xs"
                      : "text-stone-600 hover:text-stone-950"
                  }`}
                >
                  RankMind AI (GEO)
                </button>
              </div>

              <a
                href={
                  activeTab === "hackmywebsite"
                    ? "https://hackmywebsite.io"
                    : activeTab === "campusos"
                    ? "https://campus.aivilabs.com"
                    : "https://aivisibilityinsights.com"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-1 text-xs font-semibold text-stone-600 hover:text-accent-600 transition-colors"
              >
                <span>Launch Live Platform</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>

            {/* 3-Column Sequence Paper Card Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 items-stretch">
              
              {/* Card 1: Domain / Ingestion Stage */}
              <div className="lg:col-span-3 rounded-2xl bg-white border border-stone-200/90 p-5 shadow-2xs flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-stone-400 font-semibold text-[11px]">
                      STAGE 01
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-mono font-bold">
                      VERIFIED
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs font-bold text-stone-900">
                      {activeTab === "hackmywebsite"
                        ? "Domain Ingestion"
                        : activeTab === "campusos"
                        ? "Student PDF Resume"
                        : "Brand Prompt Scrape"}
                    </div>
                    <p className="text-[11px] text-stone-500 leading-relaxed">
                      {activeTab === "hackmywebsite"
                        ? "Instant DNS TXT record cryptographic ownership verification in 30 seconds."
                        : activeTab === "campusos"
                        ? "2.5-second deep ATS parsing across 40+ engineering job archetypes."
                        : "10,000+ brand queries analyzed across ChatGPT, Perplexity & Claude."}
                    </p>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200/60 font-mono text-[10px] text-stone-600 space-y-1">
                  <div className="flex items-center justify-between text-stone-700 font-bold">
                    <span>Protocol</span>
                    <span>Status</span>
                  </div>
                  <div className="flex items-center justify-between text-emerald-600">
                    <span>DNS TXT</span>
                    <span>Active 100%</span>
                  </div>
                </div>
              </div>

              {/* Card 2: Central AIVI Agent Engine (Interactive Diagnostic Sandbox) */}
              <div className="lg:col-span-6 rounded-2xl bg-stone-950 text-white p-5 sm:p-6 shadow-xl border border-stone-800 flex flex-col justify-between space-y-4">
                <div className="space-y-4">
                  
                  {/* Console Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-stone-800 text-xs">
                    <span className="flex items-center gap-2 font-mono text-stone-300">
                      <Terminal className="size-3.5 text-accent-400" />
                      <span>AIVI Diagnostic Engine</span>
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-[10px] font-mono text-emerald-400 font-bold">
                        {activeTab === "hackmywebsite"
                          ? "LAUNCH SCORE: 92/100"
                          : activeTab === "campusos"
                          ? "SARVAM INDIC VOICE: READY"
                          : "GEO RANK: #1 SLOT"}
                      </span>
                    </div>
                  </div>

                  {/* Active Tab Diagnostic Content */}
                  <AnimatePresence mode="wait">
                    {activeTab === "hackmywebsite" && (
                      <motion.div
                        key="hackmywebsite-console"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-3"
                      >
                        <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                          <div className="p-2 rounded-lg bg-stone-900 border border-stone-800">
                            <div className="text-emerald-400 font-bold">200+</div>
                            <div className="text-[9px] text-stone-400">DAST / SAST Checks</div>
                          </div>
                          <div className="p-2 rounded-lg bg-stone-900 border border-stone-800">
                            <div className="text-amber-400 font-bold">3.8 Min</div>
                            <div className="text-[9px] text-stone-400">Pipeline Duration</div>
                          </div>
                          <div className="p-2 rounded-lg bg-stone-900 border border-stone-800">
                            <div className="text-cyan-400 font-bold">0 CVEs</div>
                            <div className="text-[9px] text-stone-400">Critical Risk</div>
                          </div>
                        </div>

                        {/* 1-Click Cursor Fix Box */}
                        <div className="p-3 rounded-xl bg-black border border-stone-800 space-y-1.5">
                          <div className="flex items-center justify-between text-[10px] font-mono text-stone-400">
                            <span>1-Click Cursor / Claude Remediation Prompt</span>
                            <button
                              onClick={() =>
                                handleCopy(
                                  "Add Strict-Transport-Security: max-age=63072000; includeSubDomains; preload in next.config.js security headers."
                                )
                              }
                              className="text-stone-300 hover:text-white flex items-center gap-1 font-bold"
                            >
                              {copied ? <Check className="size-2.5 text-emerald-400" /> : <Copy className="size-2.5" />}
                              <span>{copied ? "Copied" : "Copy"}</span>
                            </button>
                          </div>
                          <code className="block text-xs font-mono text-emerald-300 truncate">
                            // Fix HSTS: Add max-age=63072000; preload to Next.js headers()
                          </code>
                        </div>
                      </motion.div>
                    )}

                    {activeTab === "campusos" && (
                      <motion.div
                        key="campusos-console"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-3"
                      >
                        <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                          <div className="p-2 rounded-lg bg-stone-900 border border-stone-800">
                            <div className="text-orange-400 font-bold">92/100</div>
                            <div className="text-[9px] text-stone-400">ATS Resume Score</div>
                          </div>
                          <div className="p-2 rounded-lg bg-stone-900 border border-stone-800">
                            <div className="text-cyan-400 font-bold">Sarvam AI</div>
                            <div className="text-[9px] text-stone-400">Indic Speech</div>
                          </div>
                          <div className="p-2 rounded-lg bg-stone-900 border border-stone-800">
                            <div className="text-emerald-400 font-bold">94%</div>
                            <div className="text-[9px] text-stone-400">Job Fit Match</div>
                          </div>
                        </div>

                        <div className="p-3 rounded-xl bg-black border border-stone-800 flex items-center justify-between text-xs font-mono">
                          <span className="text-stone-300 truncate">
                            Sarvam Vernacular Voice Mock: Hindi / English Technical Round
                          </span>
                          <button
                            onClick={() => setIsPlayingVoice(!isPlayingVoice)}
                            className="px-2.5 py-1 rounded bg-orange-500/20 text-orange-400 border border-orange-500/30 text-[11px] font-bold shrink-0 ml-2"
                          >
                            {isPlayingVoice ? "Pause" : "Play Live"}
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {activeTab === "rankmind" && (
                      <motion.div
                        key="rankmind-console"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-3"
                      >
                        <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                          <div className="p-2 rounded-lg bg-stone-900 border border-stone-800">
                            <div className="text-cyan-400 font-bold">84%</div>
                            <div className="text-[9px] text-stone-400">ChatGPT Cited</div>
                          </div>
                          <div className="p-2 rounded-lg bg-stone-900 border border-stone-800">
                            <div className="text-purple-400 font-bold">91%</div>
                            <div className="text-[9px] text-stone-400">Perplexity Cited</div>
                          </div>
                          <div className="p-2 rounded-lg bg-stone-900 border border-stone-800">
                            <div className="text-emerald-400 font-bold">+42%</div>
                            <div className="text-[9px] text-stone-400">Share of Voice</div>
                          </div>
                        </div>

                        <div className="p-3 rounded-xl bg-black border border-stone-800 text-xs font-mono text-cyan-300">
                          Primary AI Recommendation slot secured across all 4 evaluated LLMs.
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="pt-2 text-[10px] font-mono text-stone-400 flex items-center justify-between border-t border-stone-800/80">
                  <span>Sovereign India Datacenter (Gorakhpur, UP)</span>
                  <span className="text-emerald-400">● 100% Operational</span>
                </div>
              </div>

              {/* Card 3: Executive Output / Delivery Dispatch */}
              <div className="lg:col-span-3 rounded-2xl bg-white border border-stone-200/90 p-5 shadow-2xs flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-stone-400 font-semibold text-[11px]">
                      STAGE 03
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[10px] font-mono font-bold">
                      DISPATCHED
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs font-bold text-stone-900">
                      {activeTab === "hackmywebsite"
                        ? "Hardened Deployment"
                        : activeTab === "campusos"
                        ? "Corporate Offer Clearance"
                        : "GEO Knowledge Graph"}
                    </div>
                    <p className="text-[11px] text-stone-500 leading-relaxed">
                      {activeTab === "hackmywebsite"
                        ? "Security headers & CVE remediation verified with automated regression retest."
                        : activeTab === "campusos"
                        ? "Batch clearance rates jump 35% with 360° placement analytics."
                        : "Content engineering blueprints deployed for persistent citation authority."}
                    </p>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200/60 font-mono text-[10px] text-stone-600 space-y-1">
                  <div className="flex items-center justify-between text-stone-700 font-bold">
                    <span>Audit Scorecard</span>
                    <span>Ready</span>
                  </div>
                  <div className="flex items-center justify-between text-emerald-600">
                    <span>Patch Retest</span>
                    <span>Passed 100%</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
