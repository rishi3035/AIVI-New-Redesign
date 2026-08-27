"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Cpu, ArrowUpRight, CheckCircle2, Terminal, Sparkles, Database } from "lucide-react";

export function HowItWorksFlow() {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      num: "01",
      title: "Ingest your domain or cohort datasets",
      desc: "Connect your production web domain, university student roster, or legal repository. Zero re-architecture or complex manual configuration required.",
      pill: "Instant Ingestion",
    },
    {
      num: "02",
      title: "AIVI sovereign AI engines process it",
      desc: "Our automated DAST/SAST scanners evaluate 200+ vulnerability benchmarks, Sarvam Indic Voice runs real-time mock interviews, and GEO models audit brand citations across LLMs.",
      pill: "Autonomous Execution",
    },
    {
      num: "03",
      title: "Put it to work with 1-click remediation",
      desc: "Export instant copyable Cursor/Claude prompts, issue verified security badges, share candidate placement cards, and track live search recommendations.",
      pill: "Production Impact",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-white border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: 3 Step Interactive Accordion */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-stone-500 font-mono">
                THE 3-STEP PIPELINE
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-950 tracking-tight leading-tight">
                From raw data to <br />
                <span className="text-stone-500">systems you can trust</span>
              </h2>
            </div>

            <div className="space-y-4">
              {steps.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveStep(idx)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all duration-200 ${
                      isActive
                        ? "bg-stone-50 border-stone-300 shadow-xs"
                        : "bg-transparent border-transparent hover:bg-stone-50/50"
                    }`}
                  >
                    {/* Top Progress Line Indicator */}
                    <div className="h-0.5 w-full bg-stone-200 mb-4 overflow-hidden rounded-full">
                      <div
                        className={`h-full bg-stone-950 transition-all duration-300 ${
                          isActive ? "w-full" : "w-0"
                        }`}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-stone-400">
                        STEP {step.num}
                      </span>
                      {isActive && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-stone-200 text-stone-800 font-bold">
                          {step.pill}
                        </span>
                      )}
                    </div>

                    <h3 className={`text-base sm:text-lg font-bold mt-1.5 transition-colors ${
                      isActive ? "text-stone-950" : "text-stone-600 hover:text-stone-900"
                    }`}>
                      {step.title}
                    </h3>

                    {isActive && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="text-xs sm:text-sm text-stone-600 font-normal leading-relaxed mt-2"
                      >
                        {step.desc}
                      </motion.p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: High-Fidelity Interactive Transformation Canvas */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-stone-950 border border-stone-800 p-6 sm:p-8 text-white shadow-2xl text-left space-y-6">
              
              {/* Telemetry Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-stone-800 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-stone-300 font-bold">AIVI PIPELINE RUNNER</span>
                </div>
                <span className="text-stone-500">Live Stage: 0{activeStep + 1} / 03</span>
              </div>

              {/* Dynamic Content Display */}
              <AnimatePresence mode="wait">
                {activeStep === 0 && (
                  <motion.div
                    key="step-0"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4"
                  >
                    <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 flex items-center gap-3 font-mono text-xs">
                      <Database className="size-5 text-accent-400" />
                      <div>
                        <div className="text-white font-bold">Ingested: hackmywebsite.io / Batch_2026.csv</div>
                        <div className="text-stone-400 text-[11px]">DNS &amp; Cryptographic Handshake Verified</div>
                      </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-black border border-stone-800 text-xs font-mono text-stone-300 space-y-2">
                      <div className="text-stone-400">// Ingestion Log</div>
                      <div className="text-emerald-400">✓ Target endpoints discovered (14 API routes)</div>
                      <div className="text-emerald-400">✓ 1,240 candidate profiles parsed in 2.1s</div>
                      <div className="text-stone-400">➔ Ready for automated audit dispatch</div>
                    </div>
                  </motion.div>
                )}

                {activeStep === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-2 gap-3 text-center font-mono text-xs">
                      <div className="p-3.5 rounded-2xl bg-stone-900 border border-stone-800">
                        <div className="text-emerald-400 font-bold text-lg">200+ Audits</div>
                        <div className="text-stone-400 text-[10px]">DAST/SAST Pipeline</div>
                      </div>
                      <div className="p-3.5 rounded-2xl bg-stone-900 border border-stone-800">
                        <div className="text-orange-400 font-bold text-lg">Sarvam AI</div>
                        <div className="text-stone-400 text-[10px]">Indic Voice Synthesis</div>
                      </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-black border border-stone-800 text-xs font-mono text-stone-300 space-y-1">
                      <div className="text-cyan-400 font-bold">Scanning: OWASP Top 10 + SSL TLSv1.3 Compliance</div>
                      <div className="text-stone-400">Generative model simulation across ChatGPT, Claude &amp; Perplexity active.</div>
                    </div>
                  </motion.div>
                )}

                {activeStep === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4"
                  >
                    <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-800/60 font-mono text-xs text-emerald-300 flex items-center justify-between">
                      <span className="font-bold flex items-center gap-2">
                        <CheckCircle2 className="size-4 text-emerald-400" />
                        Audit Verified &amp; Remediation Dispatched
                      </span>
                      <span className="bg-emerald-500/20 px-2 py-0.5 rounded text-emerald-200">100% Passed</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-black border border-stone-800 space-y-2">
                      <div className="text-[10px] font-mono text-stone-400">// Cursor 1-Click Fix Code</div>
                      <code className="text-xs font-mono text-emerald-300 block bg-stone-950 p-2.5 rounded-xl border border-stone-800 truncate">
                        // Apply HSTS Preload &amp; Content-Security-Policy rules
                      </code>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Bottom Quick Control */}
              <div className="pt-2 flex items-center justify-between text-xs text-stone-400 border-t border-stone-800">
                <span className="font-mono text-[11px]">Sovereign Datacenter Infrastructure</span>
                <button
                  onClick={() => setActiveStep((prev) => (prev + 1) % 3)}
                  className="text-white hover:text-accent-400 font-bold flex items-center gap-1 font-mono"
                >
                  <span>Next Step ➔</span>
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
