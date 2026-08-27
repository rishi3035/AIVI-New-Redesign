"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Hammer, Eye, TrendingUp, Sparkles, CheckCircle2, ShieldCheck, Terminal, Cpu, Database } from "lucide-react";

export function HowItWorksStages() {
  const [activeStage, setActiveStage] = useState<number>(0);

  const stages = [
    {
      id: "build",
      title: "Build",
      headline: "Build your first sovereign AI agent in less than five minutes",
      desc: "Design your agent your way. AIVI agents automatically ingest your company’s compliance policies, codebase endpoints, or university curriculum to build an agent that works like a veteran engineer.",
      steps: [
        { title: "Design your agent with Scout", body: "Tell Scout your goal and it drafts an agent from your policies and API endpoints." },
        { title: "Customize your agent to your brand", body: "Learns your tone from brand guidelines and past transcripts." },
        { title: "Manage how your agent responds", body: "Set when the agent auto-patches code, asks a question, or hands off to senior staff." },
      ],
    },
    {
      id: "observe",
      title: "Observe",
      headline: "Understand what’s happening at a glance. It’s like x-ray vision.",
      desc: "Life’s too short to comb through thousands of student logs or security tickets by hand. AIVI surfaces the right insights at the right time.",
      steps: [
        { title: "Powerful segmentation", body: "Ask in plain English — 'show me unauthenticated API calls or failed student interviews' — and get back an instant slice." },
        { title: "Audit customer conversations", body: "Inspect what was said, the vernacular speech tone, and how it was resolved." },
        { title: "Know what’s working", body: "Watch Launch Score, placement readiness, and CSAT move for the exact cohort you’re watching." },
      ],
    },
    {
      id: "improve",
      title: "Improve",
      headline: "AIVI improves your metrics for you automatically. Even while you sleep.",
      desc: "It runs the whole autonomous loop for you — detecting the vulnerability or skill gap, proving the fix in sandbox traffic, and rolling out verified improvements.",
      steps: [
        { title: "Choose an objective", body: "Select a metric like Launch Security Score, Resolution Rate, or ATS Placement Yield." },
        { title: "Ranked opportunities", body: "AIVI turns gaps into prioritized cards with expected score lift." },
        { title: "Validate at scale", body: "Run each patch on a slice of traffic and scale winners to 100% when data is clear." },
      ],
    },
  ];

  const current = stages[activeStage];

  return (
    <section id="howItWorks" className="py-24 bg-[#060606] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Stage Selector Pills */}
        <div className="flex justify-center">
          <div className="inline-flex p-1.5 rounded-full bg-[#0C0C0C] border border-white/10 shadow-lg">
            {stages.map((stage, idx) => (
              <button
                key={stage.id}
                onClick={() => setActiveStage(idx)}
                className={`px-6 py-2 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                  activeStage === idx
                    ? "bg-white text-black shadow-md"
                    : "text-stone-400 hover:text-white"
                }`}
              >
                {idx === 0 && <Hammer className="size-3.5" />}
                {idx === 1 && <Eye className="size-3.5" />}
                {idx === 2 && <TrendingUp className="size-3.5" />}
                <span>{stage.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Split: Description + Live Prototype Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
          
          {/* Left Column: Stage Copy & Steps */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-accent-400 font-mono">
                STAGE 0{activeStage + 1} // {current.title.toUpperCase()}
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                {current.headline}
              </h2>
              <p className="text-xs sm:text-sm text-stone-400 font-normal leading-relaxed">
                {current.desc}
              </p>
            </div>

            <div className="space-y-4">
              {current.steps.map((s, sIdx) => (
                <div
                  key={sIdx}
                  className="p-4 rounded-2xl bg-[#0C0C0C] border border-white/10 space-y-1"
                >
                  <div className="text-sm font-bold text-white flex items-center gap-2">
                    <span className="size-2 rounded-full bg-emerald-400" />
                    <span>{s.title}</span>
                  </div>
                  <p className="text-xs text-stone-400 font-normal leading-relaxed pl-4">
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Dynamic Stage Console Canvas */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-black border border-white/15 p-6 sm:p-8 shadow-2xl space-y-6">
              
              {/* Top Prototype Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10 text-xs font-mono">
                <span className="text-stone-400 font-bold flex items-center gap-2">
                  <Terminal className="size-4 text-emerald-400" />
                  AIVI Interactive Prototype Stage
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 text-[10px]">
                  Mode: {current.title}
                </span>
              </div>

              {/* Dynamic Interactive Stage Content */}
              <AnimatePresence mode="wait">
                {activeStage === 0 && (
                  <motion.div
                    key="stage-0"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4 text-left"
                  >
                    <div className="p-4 rounded-2xl bg-[#0C0C0C] border border-white/10 space-y-3">
                      <div className="text-xs font-mono text-stone-400">// Prompt Scout Agent Builder</div>
                      <div className="p-3 rounded-xl bg-black border border-white/10 text-xs font-mono text-emerald-400">
                        &gt; &quot;Set up an automated DAST security agent for hackmywebsite.io with 1-click Cursor prompt exports.&quot;
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#0A0A0A] border border-white/10 space-y-2 text-xs font-mono text-stone-300">
                      <div className="text-emerald-400">✓ Read: OWASP Top 10 + API routes (14 discovered)</div>
                      <div className="text-emerald-400">✓ Generated: 200+ continuous security test vectors</div>
                      <div className="text-white font-bold">➔ Status: Agent Active &amp; Dispatching Alerts</div>
                    </div>
                  </motion.div>
                )}

                {activeStage === 1 && (
                  <motion.div
                    key="stage-1"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4 text-left"
                  >
                    <div className="p-4 rounded-2xl bg-[#0C0C0C] border border-white/10 space-y-2">
                      <div className="text-xs font-mono text-stone-400">Cohort Sentiment Analysis (Sarvam Voice)</div>
                      <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                        <div className="p-3 rounded-xl bg-black border border-white/10">
                          <div className="text-emerald-400 font-bold text-base">94.2%</div>
                          <div className="text-stone-400 text-[10px]">Indic Voice Fluency</div>
                        </div>
                        <div className="p-3 rounded-xl bg-black border border-white/10">
                          <div className="text-white font-bold text-base">1,240 / 1,280</div>
                          <div className="text-stone-400 text-[10px]">Students Screened</div>
                        </div>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-800/60 text-xs font-mono text-emerald-300 flex items-center justify-between">
                      <span>✓ 0 Coaching Misses Detected</span>
                      <span className="bg-emerald-500/20 px-2 py-0.5 rounded text-[10px]">Verified</span>
                    </div>
                  </motion.div>
                )}

                {activeStage === 2 && (
                  <motion.div
                    key="stage-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4 text-left"
                  >
                    <div className="p-4 rounded-2xl bg-[#0C0C0C] border border-white/10 space-y-2">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-white font-bold">5-Week A/B Traffic Lift</span>
                        <span className="text-emerald-400 font-bold">+18.4 pts Lift</span>
                      </div>
                      {/* Interactive Mini Sparkline */}
                      <div className="h-16 w-full flex items-end gap-2 pt-2">
                        {[40, 52, 65, 78, 92].map((height, i) => (
                          <div key={i} className="flex-1 flex flex-col items-center gap-1">
                            <div
                              style={{ height: `${height}%` }}
                              className="w-full rounded bg-emerald-500/80 hover:bg-emerald-400 transition-all"
                            />
                            <span className="text-[9px] font-mono text-stone-500">W{i + 1}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-black border border-white/10 text-xs font-mono text-stone-300 flex items-center justify-between">
                      <span>Rolled out to 100% of production traffic</span>
                      <span className="text-emerald-400 font-bold">Zero Regressions</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
