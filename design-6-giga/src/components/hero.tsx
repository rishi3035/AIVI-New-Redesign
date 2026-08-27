"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Play, CheckCircle2, ShieldAlert, Sparkles, Terminal, Activity, TrendingUp, Cpu, Server } from "lucide-react";

interface HeroProps {
  onOpenDemo: () => void;
}

export function Hero({ onOpenDemo }: HeroProps) {
  const metrics = [
    "Launch Security Score",
    "Resolution Rate",
    "AI Search Share-of-Voice",
    "ATS Placement Yield",
  ];

  const [metricIndex, setMetricIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("KPIs");

  useEffect(() => {
    const timer = setInterval(() => {
      setMetricIndex((prev) => (prev + 1) % metrics.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-[#060606] text-white overflow-hidden flex flex-col items-center justify-center">
      
      {/* 1. Giga Ambient Warm Flare & Glow Mesh */}
      <div className="absolute inset-x-0 bottom-0 h-[600px] pointer-events-none giga-glow-beam opacity-80" />

      {/* Background Subtle Grid Pattern */}
      <div className="absolute inset-0 pointer-events-none giga-grid-pattern opacity-40" />

      {/* 2. Hero Copy & Decrypt Title */}
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
        
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono text-stone-300 backdrop-blur-md">
          <span className="size-2 rounded-full bg-emerald-400 animate-ping" />
          <span>AUTONOMOUS AGENTIC ENTERPRISE SYSTEMS</span>
        </div>

        {/* H1 Headline with Dynamic Metric Cycle */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.15]">
          Class-leading sovereign AI agents that autonomously improve{" "}
          <span className="block mt-2 text-emerald-400 font-mono underline decoration-emerald-500/40 underline-offset-8">
            <AnimatePresence mode="wait">
              <motion.span
                key={metrics[metricIndex]}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="inline-block"
              >
                {metrics[metricIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base lg:text-lg text-stone-400 max-w-2xl mx-auto font-normal leading-relaxed">
          Whatever metric matters to you, improve it automatically with AIVI. Set your security, campus placement, or GEO visibility goals and watch iterative experiments drive verified improvement.
        </p>

        {/* Action Button */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={onOpenDemo}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white hover:bg-stone-200 text-black text-xs sm:text-sm font-bold transition-all shadow-xl hover:scale-105"
          >
            <span>See a demo</span>
            <ArrowRight className="size-4" />
          </button>
        </div>

      </div>

      {/* 3. Ambient Graph Spline Curve */}
      <div className="w-full max-w-6xl mx-auto my-8 relative h-28 hidden md:block">
        <svg className="w-full h-full overflow-visible" viewBox="0 0 1000 100" fill="none">
          <defs>
            <linearGradient id="gigaAreaGrad" x1="0" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00CC99" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#0D9B8A" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path
            d="M0,80 Q250,75 500,50 T1000,15 L1000,100 L0,100 Z"
            fill="url(#gigaAreaGrad)"
          />
          <path
            d="M0,80 Q250,75 500,50 T1000,15"
            stroke="#0D9B8A"
            strokeWidth="3"
            fill="none"
          />
          {/* Glowing pulse tip */}
          <circle cx="1000" cy="15" r="8" fill="#00C8A0" className="animate-ping opacity-75" />
          <circle cx="1000" cy="15" r="4.5" fill="#0D9B8A" />
        </svg>
      </div>

      {/* 4. Live BUILD Console Window (Giga #consoleWrap Replication) */}
      <div
        id="consoleWrap"
        className="w-full max-w-5xl mx-auto rounded-2xl bg-black border border-white/15 shadow-[0_40px_120px_rgba(0,0,0,0.8)] overflow-hidden text-left relative z-20"
      >
        {/* Top Window Bar */}
        <div className="h-11 bg-[#0A0A0A] border-b border-white/10 px-4 flex items-center justify-between text-xs font-mono text-stone-400">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-rose-500/80" />
              <span className="size-2.5 rounded-full bg-amber-500/80" />
              <span className="size-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-white font-bold ml-2">AIVI Sovereign Console</span>
            <span className="text-stone-600">/</span>
            <span className="text-stone-400">Operations</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-800/60 text-emerald-400 text-[10px] font-bold flex items-center gap-1">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              Production
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-stone-500">Autonomous Runner v2.6</span>
          </div>
        </div>

        {/* Console Body: Sidebar + Main Stage */}
        <div className="grid grid-cols-1 md:grid-cols-12 min-h-[380px]">
          
          {/* Left Console Sidebar */}
          <div className="md:col-span-3 bg-[#080808] border-r border-white/10 p-3 space-y-4 text-xs font-mono">
            <div className="space-y-1">
              {["Dashboard", "Audits & Tickets", "Review", "KPIs", "Metrics", "Knowledge Base", "Policies"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${
                    activeTab === tab
                      ? "bg-white/10 text-white font-bold"
                      : "text-stone-400 hover:bg-white/5 hover:text-stone-200"
                  }`}
                >
                  <span>{tab}</span>
                  {activeTab === tab && <span className="size-1.5 rounded-full bg-emerald-400" />}
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10 text-[11px] text-stone-500">
              <div>Telemetry Stream: Active</div>
              <div className="text-emerald-400 font-bold">200+ Audits Passing</div>
            </div>
          </div>

          {/* Right Console KPI & Opportunity Display */}
          <div className="md:col-span-9 p-6 bg-[#040404] space-y-6">
            
            {/* KPI Title & Benchmark Stats */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-white font-sans">
                    Launch Security Score (HackMyWebsite)
                  </h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950 text-emerald-300 border border-emerald-800">
                    Trending to Goal
                  </span>
                </div>
                <div className="text-xs text-stone-400 font-mono mt-1">
                  Last verified: Today, 17:00 IST · Sample Size: 240 endpoints
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-right">
                  <div className="text-[10px] font-mono text-stone-400 uppercase">Current</div>
                  <div className="text-lg font-bold text-white">92 / 100 <span className="text-emerald-400 text-xs">+15.8%</span></div>
                </div>
                <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-right">
                  <div className="text-[10px] font-mono text-stone-400 uppercase">Target</div>
                  <div className="text-lg font-bold text-emerald-400">98 / 100 <span className="text-stone-400 text-xs">+6 pts</span></div>
                </div>
              </div>
            </div>

            {/* Opportunities Section */}
            <div className="space-y-3 text-left">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-stone-300">
                <Sparkles className="size-3.5 text-accent-400" />
                <span>TOP RANKED OPTIMIZATION OPPORTUNITIES</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2 hover:border-white/20 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">1. Missing HSTS Preload</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950 text-emerald-400">+2.4 pts</span>
                  </div>
                  <p className="text-xs text-stone-400 font-normal">
                    Cursor 1-click prompt generated. Enforce strict transport security on subdomains.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2 hover:border-white/20 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">2. Sarvam Speech Latency</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950 text-emerald-400">+1.8 pts</span>
                  </div>
                  <p className="text-xs text-stone-400 font-normal">
                    Audio stream buffering optimized down to 180ms for Hindi &amp; Hinglish prompts.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* 5. Floating Giga CLI Launch Preview Capsule */}
      <div className="fixed bottom-6 right-6 z-30 hidden lg:block">
        <div className="p-3 rounded-2xl bg-black/80 border border-white/15 backdrop-blur-2xl shadow-2xl space-y-2 w-64 text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
              <Terminal className="size-3.5 text-emerald-400" />
              Introducing AIVI CLI
            </span>
            <span className="text-[10px] font-mono text-stone-400">1:08</span>
          </div>

          <div className="h-20 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-center relative overflow-hidden group cursor-pointer">
            <div className="size-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform">
              <Play className="size-3.5 fill-white text-white ml-0.5" />
            </div>
            <div className="absolute bottom-1 right-2 text-[9px] font-mono text-stone-400">
              Terminal Watch
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
