"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUp,
  Paperclip,
  ShieldCheck,
  Award,
  Search,
  Scale,
  Activity,
  CheckCircle2,
  Sparkles,
  Terminal,
  Copy,
  Check,
  ArrowRight,
  Radio,
  Lock,
  Zap,
  Bot,
  Layers,
  ArrowUpRight,
} from "lucide-react";

interface HeroProps {
  onOpenDemo: () => void;
}

export function Hero({ onOpenDemo }: HeroProps) {
  const [activeCategory, setActiveCategory] = useState<
    "cybersecurity" | "campus" | "geo" | "legal" | "healthcare"
  >("cybersecurity");
  const [promptInput, setPromptInput] = useState("");
  const [isSimulating, setIsSimulating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePromptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptInput.trim()) return;
    setIsSimulating(true);
    setTimeout(() => setIsSimulating(false), 1500);
  };

  return (
    <section className="relative pt-12 sm:pt-20 pb-20 sm:pb-32 bg-white text-stone-900 text-center overflow-x-clip">
      
      {/* Background Soft Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] sm:w-[1200px] h-[500px] bg-gradient-to-b from-stone-100 via-stone-50/50 to-transparent blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8 sm:space-y-10">
        
        {/* 1. Glide Bold Display Headline (H1) */}
        <div className="max-w-4xl mx-auto space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-stone-950 leading-[1.12]"
          >
            Turn your workflows into <br className="hidden sm:inline" />
            AI systems that run your enterprise
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base sm:text-lg text-stone-600 max-w-2xl mx-auto font-normal leading-relaxed"
          >
            AIVI audits your web security, maps your visibility in generative AI search, and turns students into corporate hires with Indic voice models. Sovereign, fast, and no complex setup required.
          </motion.p>
        </div>

        {/* 2. Signature Glide Floating Interactive AI Prompt Capsule Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex w-full justify-center pt-1"
        >
          <div className="w-full max-w-xl overflow-hidden rounded-3xl ring-1 ring-stone-900/10 bg-white/95 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.08),0_4px_16px_rgba(0,0,0,0.04)] text-left">
            <form onSubmit={handlePromptSubmit} className="flex flex-col">
              
              {/* Text Input Area */}
              <div className="p-4 pb-2">
                <input
                  type="text"
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  placeholder="Describe what you want to audit or build… (e.g. audit hackmywebsite.io, run Sarvam mock interview)"
                  className="w-full text-sm sm:text-base text-stone-900 placeholder:text-stone-400 bg-transparent border-0 outline-none focus:ring-0"
                />
              </div>

              {/* Action Buttons Row inside Capsule */}
              <div className="flex items-center justify-between p-3 pt-1 border-t border-stone-100 bg-stone-50/50">
                <button
                  type="button"
                  onClick={() =>
                    setPromptInput(
                      activeCategory === "cybersecurity"
                        ? "Audit https://hackmywebsite.io for DAST CVEs and security headers"
                        : activeCategory === "campus"
                        ? "Run Sarvam AI vernacular voice interview for SDE-1 Hindi/English"
                        : "Track brand GEO citations across ChatGPT & Perplexity"
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-stone-700 bg-white hover:bg-stone-100 border border-stone-200 shadow-2xs transition-colors"
                >
                  <Paperclip className="size-3 text-stone-500" />
                  <span>Verify Domain / Ingest File</span>
                </button>

                <button
                  type="submit"
                  aria-label="Run AI Workflow"
                  className="size-8 rounded-full bg-stone-950 hover:bg-stone-800 text-white flex items-center justify-center transition-transform hover:scale-105 active:scale-95 shadow-sm"
                >
                  <ArrowUp className="size-4" />
                </button>
              </div>
            </form>
          </div>
        </motion.div>

        {/* 3. Glide Floating Category Switcher Pill Bar (Sticky style) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="pt-2 flex justify-center"
        >
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-stone-200/75 border border-stone-300/60 backdrop-blur-md overflow-x-auto max-w-full">
            <button
              onClick={() => setActiveCategory("cybersecurity")}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeCategory === "cybersecurity"
                  ? "bg-white text-stone-950 shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              <ShieldCheck className="size-3.5" />
              <span>Cybersecurity (HackMyWebsite)</span>
            </button>

            <button
              onClick={() => setActiveCategory("campus")}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeCategory === "campus"
                  ? "bg-white text-stone-950 shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              <Award className="size-3.5" />
              <span>Career OS (Campus)</span>
            </button>

            <button
              onClick={() => setActiveCategory("geo")}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeCategory === "geo"
                  ? "bg-white text-stone-950 shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              <Search className="size-3.5" />
              <span>AI Search (RankMind)</span>
            </button>

            <button
              onClick={() => setActiveCategory("legal")}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeCategory === "legal"
                  ? "bg-white text-stone-950 shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              <Scale className="size-3.5" />
              <span>Legal Tech (NYAYA-DRAFT)</span>
            </button>

            <button
              onClick={() => setActiveCategory("healthcare")}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeCategory === "healthcare"
                  ? "bg-white text-stone-950 shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              <Activity className="size-3.5" />
              <span>CareOS (ABDM HMS)</span>
            </button>
          </div>
        </motion.div>

        {/* 4. Glide Signature 3D Architecture Datacenter Visual + Interactive App Panel */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="pt-6 sm:pt-10 max-w-5xl mx-auto text-left"
        >
          {/* Outer 3D Architectural Frame with Cutaway Shadow */}
          <div className="relative rounded-3xl border border-stone-200/90 bg-gradient-to-b from-stone-900 via-stone-950 to-black p-4 sm:p-8 text-white shadow-[0_30px_90px_rgba(0,0,0,0.3)] overflow-hidden">
            
            {/* Header Telemetry Bar */}
            <div className="flex flex-wrap items-center justify-between pb-4 border-b border-stone-800 gap-3">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-xs text-stone-300 font-bold uppercase">
                  SOVEREIGN BHARAT CLOUD INFRASTRUCTURE
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs font-mono text-stone-400">
                <span>Gorakhpur Datacenter Node</span>
                <span>•</span>
                <span className="text-emerald-400 font-bold">100% Operational</span>
              </div>
            </div>

            {/* Live Interactive App Display per Category */}
            <div className="py-6">
              <AnimatePresence mode="wait">
                {activeCategory === "cybersecurity" && (
                  <motion.div
                    key="cybersecurity"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="space-y-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="text-xs font-mono text-emerald-400 font-bold uppercase">
                          Hack My Website · DAST &amp; SAST Scanner
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                          Automated 200+ Security Checks ➔ 1-Click Cursor Fix Prompts
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 bg-stone-900 border border-stone-800 px-3.5 py-2 rounded-2xl">
                        <span className="size-7 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center font-mono font-black text-emerald-400 text-xs">
                          92
                        </span>
                        <div className="text-xs font-mono text-stone-300">
                          AI Launch Score: <strong className="text-emerald-400">Launch Ready</strong>
                        </div>
                      </div>
                    </div>

                    {/* Interactive Code & Remediation Block */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-black border border-stone-800 space-y-3">
                      <div className="flex items-center justify-between text-xs font-mono text-stone-300">
                        <span className="text-cyan-400 font-bold flex items-center gap-2">
                          <Terminal className="size-3.5" />
                          Generated Remediation for Cursor / Claude Code
                        </span>
                        <button
                          onClick={() =>
                            handleCopy(
                              "Add Strict-Transport-Security: max-age=63072000; includeSubDomains; preload in next.config.js security headers."
                            )
                          }
                          className="px-3 py-1 rounded bg-stone-800 hover:bg-stone-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
                        >
                          {copied ? <Check className="size-3 text-emerald-400" /> : <Copy className="size-3" />}
                          <span>{copied ? "Prompt Copied" : "Copy Fix Prompt"}</span>
                        </button>
                      </div>
                      <code className="block text-xs font-mono text-emerald-300 bg-stone-950 p-3 rounded-xl border border-stone-800/80 truncate">
                        // Security Header Patch: Strict-Transport-Security max-age=63072000; includeSubDomains; preload
                      </code>
                    </div>

                    {/* Metric Badges */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center font-mono text-xs">
                      <div className="p-3 rounded-xl bg-stone-900/80 border border-stone-800">
                        <div className="text-emerald-400 font-bold text-base">200+</div>
                        <div className="text-[10px] text-stone-400">Audits Evaluated</div>
                      </div>
                      <div className="p-3 rounded-xl bg-stone-900/80 border border-stone-800">
                        <div className="text-amber-400 font-bold text-base">3.8 Min</div>
                        <div className="text-[10px] text-stone-400">Scan Pipeline</div>
                      </div>
                      <div className="p-3 rounded-xl bg-stone-900/80 border border-stone-800">
                        <div className="text-cyan-400 font-bold text-base">0 Critical</div>
                        <div className="text-[10px] text-stone-400">Vulnerabilities</div>
                      </div>
                      <div className="p-3 rounded-xl bg-stone-900/80 border border-stone-800">
                        <div className="text-emerald-400 font-bold text-base">100%</div>
                        <div className="text-[10px] text-stone-400">Patch Retested</div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeCategory === "campus" && (
                  <motion.div
                    key="campus"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="space-y-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="text-xs font-mono text-orange-400 font-bold uppercase">
                          AIVI Campus &amp; Career OS · Indic Career AI
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                          Resume Studio v2 ➔ Sarvam Vernacular Voice Mock Interview ➔ Offer
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 bg-stone-900 border border-stone-800 px-3.5 py-2 rounded-2xl">
                        <span className="size-7 rounded-full bg-orange-500/20 border border-orange-500/50 flex items-center justify-center font-mono font-black text-orange-400 text-xs">
                          88%
                        </span>
                        <div className="text-xs font-mono text-stone-300">
                          Job Fit Rate: <strong className="text-orange-400">SDE-1 Verified</strong>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 sm:p-5 rounded-2xl bg-black border border-stone-800 space-y-3">
                      <div className="text-xs font-mono text-orange-400 font-bold flex items-center gap-2">
                        <Sparkles className="size-3.5" />
                        <span>Sarvam AI Vernacular Voice Mock: Hindi / Hinglish Technical Round</span>
                      </div>
                      <p className="text-xs text-stone-300 leading-relaxed font-sans">
                        Students in Tier-2/3 regional campuses can practice high-stakes coding and behavioral rounds in their native language before transitioning to corporate English.
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-3 text-center font-mono text-xs">
                      <div className="p-3 rounded-xl bg-stone-900/80 border border-stone-800">
                        <div className="text-orange-400 font-bold text-base">92/100</div>
                        <div className="text-[10px] text-stone-400">ATS Resume Score</div>
                      </div>
                      <div className="p-3 rounded-xl bg-stone-900/80 border border-stone-800">
                        <div className="text-cyan-400 font-bold text-base">Sarvam AI</div>
                        <div className="text-[10px] text-stone-400">Indic Speech</div>
                      </div>
                      <div className="p-3 rounded-xl bg-stone-900/80 border border-stone-800">
                        <div className="text-emerald-400 font-bold text-base">35%</div>
                        <div className="text-[10px] text-stone-400">Higher Placement Yield</div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeCategory === "geo" && (
                  <motion.div
                    key="geo"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="space-y-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="text-xs font-mono text-cyan-400 font-bold uppercase">
                          RankMind AI · Generative Engine Optimization (GEO)
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                          Continuous Prompt Citations across ChatGPT, Perplexity &amp; Claude
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 bg-stone-900 border border-stone-800 px-3.5 py-2 rounded-2xl">
                        <span className="size-7 rounded-full bg-cyan-500/20 border border-cyan-500/50 flex items-center justify-center font-mono font-black text-cyan-400 text-xs">
                          +42%
                        </span>
                        <div className="text-xs font-mono text-stone-300">
                          AI Share of Voice: <strong className="text-cyan-400">Rank #1 Slot</strong>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center font-mono text-xs">
                      <div className="p-3 rounded-xl bg-stone-900/80 border border-stone-800">
                        <div className="text-white font-bold text-base">84%</div>
                        <div className="text-[10px] text-stone-400">ChatGPT Cited</div>
                      </div>
                      <div className="p-3 rounded-xl bg-stone-900/80 border border-stone-800">
                        <div className="text-purple-400 font-bold text-base">91%</div>
                        <div className="text-[10px] text-stone-400">Perplexity Cited</div>
                      </div>
                      <div className="p-3 rounded-xl bg-stone-900/80 border border-stone-800">
                        <div className="text-cyan-400 font-bold text-base">78%</div>
                        <div className="text-[10px] text-stone-400">Claude Cited</div>
                      </div>
                      <div className="p-3 rounded-xl bg-stone-900/80 border border-stone-800">
                        <div className="text-emerald-400 font-bold text-base">82%</div>
                        <div className="text-[10px] text-stone-400">Gemini Cited</div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeCategory === "legal" && (
                  <motion.div
                    key="legal"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="space-y-4"
                  >
                    <div className="text-xs font-mono text-purple-400 font-bold uppercase">
                      NYAYA-DRAFT · Bilingual Legal Intelligence
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      Automated BNS / BNSS Statutory Mapping &amp; High Court Pleadings Studio
                    </h3>
                    <p className="text-xs text-stone-300 leading-relaxed">
                      Instant conversion of legacy IPC provisions into new Bharatiya Nyaya Sanhita statutory codes, structured bail prayers, and air-gapped data sovereignty.
                    </p>
                  </motion.div>
                )}

                {activeCategory === "healthcare" && (
                  <motion.div
                    key="healthcare"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="space-y-4"
                  >
                    <div className="text-xs font-mono text-emerald-400 font-bold uppercase">
                      AIVI CareOS · ABDM M1/M2/M3 Hospital OS
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      Instant ABHA Health ID Creation &amp; Doctor Voice Prescriptions in Hindi
                    </h3>
                    <p className="text-xs text-stone-300 leading-relaxed">
                      Built for Tier-2/3 Indian nursing homes and polyclinics with offline-first local sync and automated WhatsApp patient alerts.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Bar inside Showcase */}
            <div className="pt-4 border-t border-stone-800 flex flex-wrap items-center justify-between text-xs text-stone-400">
              <span className="font-mono text-[11px]">
                DPIIT Recognized Startup (DIPP162791) · NVIDIA Inception Member
              </span>
              <a
                href={
                  activeCategory === "cybersecurity"
                    ? "https://hackmywebsite.io"
                    : activeCategory === "campus"
                    ? "https://campus.aivilabs.com"
                    : "https://aivisibilityinsights.com"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-400 hover:text-accent-300 font-bold flex items-center gap-1"
              >
                <span>Launch Live Platform</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
