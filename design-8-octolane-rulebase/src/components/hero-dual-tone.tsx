"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Cpu,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Play,
  Terminal,
  Activity,
  Mic,
  MessageSquare,
  Lock,
  Search
} from "lucide-react";

interface HeroDualToneProps {
  onOpenDemo: () => void;
}

export function HeroDualTone({ onOpenDemo }: HeroDualToneProps) {
  const [activeCard, setActiveCard] = useState<number>(0);

  return (
    <section className="relative min-h-[90vh] bg-[#0E0E0E] text-white border-b border-white/10 overflow-hidden flex flex-col justify-between">
      
      {/* Octolane Top Floating Typewriter Notes */}
      <div className="absolute top-6 right-8 z-20 hidden lg:flex flex-col items-end font-code text-[11px] uppercase tracking-wider text-stone-500 pointer-events-none space-y-1">
        <span className="text-emerald-400 font-bold">// AIVI SOVEREIGN AGENT · LIVE RUN</span>
        <span>researched 200+ security vectors</span>
        <span>updated 1,068 compliance rules</span>
        <span>audited 1,240 vernacular voice interviews</span>
        <span className="text-stone-400">// continuous autonomous learning</span>
      </div>

      {/* Main Split-Screen Container */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 flex-1">
        
        {/* ============================================================ */}
        {/* LEFT COLUMN: Rulebase Dark Editorial Proposition */}
        {/* ============================================================ */}
        <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-between space-y-10 text-left relative z-10">
          
          <div className="space-y-6 max-w-xl">
            
            {/* Rulebase Category Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-stone-300">
              <span className="size-2 rounded-full bg-accent-500 animate-pulse" />
              <span>SOVEREIGN ENTERPRISE OPERATIONS</span>
            </div>

            {/* Rulebase Large Display H1 Headline */}
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-[1.1]">
              AI for enterprise operations, built for sovereign standards.
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-stone-400 leading-relaxed font-normal">
              AIVI reviews every endpoint, student interview, and medical prescription across your enterprise, then deploys autonomous specialist agents on what it finds, chasing security vulnerabilities to resolution and stalled cohorts to placement.
            </p>

            {/* CTA Row */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onOpenDemo}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white hover:bg-stone-200 text-black text-xs sm:text-sm font-bold transition-all shadow-lg hover:scale-105"
              >
                <span>Schedule a Demo</span>
                <ArrowRight className="size-4" />
              </button>

              <a
                href="#manifesto"
                className="text-xs font-mono text-stone-400 hover:text-white underline underline-offset-4 transition-colors"
              >
                Read Sovereign Manifesto ➔
              </a>
            </div>

          </div>

          {/* Bottom Rulebase Video Case Study Card */}
          <div className="pt-6 border-t border-white/10 flex items-center gap-4 max-w-lg">
            <div className="size-14 rounded-xl bg-stone-800 border border-white/10 relative overflow-hidden shrink-0 flex items-center justify-center group cursor-pointer">
              <div className="size-6 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="size-2.5 fill-white text-white ml-0.5" />
              </div>
            </div>
            <div className="space-y-0.5">
              <p className="text-xs text-stone-300 font-normal leading-snug">
                Watch how FinScale Labs transformed their security posture to 100% compliance with 1-click Cursor fixes.
              </p>
              <span className="text-[11px] font-mono text-emerald-400 font-bold flex items-center gap-1 cursor-pointer hover:underline">
                <span>Watch video</span>
                <ArrowRight className="size-3" />
              </span>
            </div>
          </div>

        </div>

        {/* ============================================================ */}
        {/* RIGHT COLUMN: Bas-Relief Sculptural Stone Art + Live Cards */}
        {/* ============================================================ */}
        <div className="lg:col-span-6 stone-relief-canvas p-6 sm:p-12 flex flex-col justify-center items-center relative min-h-[450px] lg:min-h-auto">
          
          {/* Ambient Floating Live Interaction Cards (Rulebase 1:1) */}
          <div className="w-full max-w-md space-y-4 relative z-10 text-left">
            
            {/* Card 1: Live Ingestion & Endpoint Scanner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="p-5 rounded-2xl bg-white/95 backdrop-blur-xl border border-black/10 shadow-floating-pill text-[#1A1918] space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-full bg-[#1A1918] text-white flex items-center justify-center font-bold text-xs">
                    AK
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#141312]">Ashlynn Kenter</div>
                    <div className="text-[10px] text-stone-500 font-mono">FinScale Labs · Security Lead</div>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-mono font-bold flex items-center gap-1">
                  <span className="size-1.5 rounded-full bg-emerald-500 animate-ping" />
                  Live
                </span>
              </div>

              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs font-mono text-stone-700 flex items-center justify-between">
                <span>Evaluating 200+ DAST security checks</span>
                <span className="font-bold text-emerald-700">94/100 Score</span>
              </div>

              <div className="flex items-center gap-2 text-[11px] font-mono text-stone-600">
                <ShieldCheck className="size-3.5 text-accent-500" />
                <span>Watching the production endpoints in real time</span>
              </div>
            </motion.div>

            {/* Card 2: Sarvam Indic Voice Synthesis Mock AI */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="p-4 rounded-2xl bg-white/95 backdrop-blur-xl border border-black/10 shadow-floating-pill text-[#1A1918] space-y-2"
            >
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold flex items-center gap-2 text-[#141312]">
                  <Mic className="size-3.5 text-accent-500" />
                  Sarvam Indic Voice Mock AI
                </span>
                <span className="text-[10px] text-stone-500">180ms Latency</span>
              </div>
              <div className="text-xs text-stone-600 font-sans leading-snug">
                Vernacular Hindi &amp; Hinglish interview session completed for Tier-2 engineering batch.
              </div>
            </motion.div>

            {/* Card 3: 1-Click Remediation Prompt Dispatch */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="p-4 rounded-2xl bg-[#141312] border border-black/20 text-white shadow-2xl space-y-2 text-xs font-mono"
            >
              <div className="flex items-center justify-between text-[10px] text-stone-400">
                <span className="text-emerald-400 font-bold">// Cursor IDE Fix Prompt</span>
                <span>Deterministic Patch</span>
              </div>
              <code className="text-emerald-300 block truncate">
                npx @aivi/remediate --target https://finscale.in --fix=hsts,csp
              </code>
            </motion.div>

          </div>

        </div>

      </div>

      {/* Octolane Bottom Floating Notes */}
      <div className="absolute bottom-4 left-8 z-20 hidden lg:flex flex-col items-start font-code text-[11px] uppercase tracking-wider text-stone-500 pointer-events-none space-y-1">
        <span>// SOVEREIGN BHARAT ENGINE</span>
        <span>proposed 240 deterministic actions</span>
        <span>approved 228 · rejected 12</span>
        <span className="text-emerald-400">every decision = 1 training signal</span>
      </div>

    </section>
  );
}
