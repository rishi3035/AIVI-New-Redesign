"use client";

import React from "react";
import { Zap, ShieldCheck, TrendingUp, CheckCircle2, Lock, ArrowRight } from "lucide-react";

export function PerformancePillars() {
  return (
    <section id="performance" className="py-20 sm:py-28 bg-[#0E0E0E] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header (Octolane Style) */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-stone-300">
            <span className="size-2 rounded-full bg-[#F76B15]" />
            <span>MEASURED PERFORMANCE</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-editorial font-normal text-white tracking-tight leading-tight">
            Autonomous performance. <br />
            <span className="text-stone-400 font-sans font-bold">Built-in sovereign security.</span>
          </h2>

          <p className="text-sm sm:text-base text-stone-400 leading-relaxed font-normal">
            See how AIVI autonomous specialist agents perform across cybersecurity audits and Indic career training, with every action secured and fully auditable.
          </p>
        </div>

        {/* 2-Column Performance Cards (Octolane Style) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-left">
          
          {/* Card 1: Performance Metrics & Agent vs Human Split */}
          <div className="rounded-3xl bg-[#141312] border border-white/10 p-8 flex flex-col justify-between space-y-8 shadow-rulebase-card">
            <div className="space-y-6">
              <div className="size-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#F76B15]">
                <Zap className="size-5" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F76B15]">
                  PERFORMANCE SCALE
                </span>
                <h3 className="text-2xl font-bold text-white">
                  Agents now handle more than 85% of high-friction operations.
                </h3>
              </div>

              {/* Stats List */}
              <ul className="space-y-3 pt-2 text-xs sm:text-sm font-mono text-stone-300">
                <li className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/5">
                  <span className="text-stone-400">Total Actions Completed</span>
                  <span className="font-bold text-white">4.4M Actions</span>
                </li>
                <li className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/5">
                  <span className="text-stone-400">Continuous DAST Security Checks</span>
                  <span className="font-bold text-emerald-400">200+ Checks Evaluated</span>
                </li>
                <li className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/5">
                  <span className="text-stone-400">Autonomous Remediation Rate</span>
                  <span className="font-bold text-[#F76B15]">85% Deterministic Fixes</span>
                </li>
              </ul>
            </div>

            {/* Visual Workload Distribution Bar (Octolane Style) */}
            <div className="p-5 rounded-2xl bg-black border border-white/10 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between text-stone-400">
                <span className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-[#F76B15]" />
                  <span className="text-white font-bold">Autonomous Agent Work (85%)</span>
                </span>
                <span className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-stone-600" />
                  <span>Human Supervised (15%)</span>
                </span>
              </div>

              {/* Split Bar */}
              <div className="h-3 w-full rounded-full bg-stone-800 overflow-hidden flex">
                <div style={{ width: "85%" }} className="bg-[#F76B15] h-full" />
                <div style={{ width: "15%" }} className="bg-stone-600 h-full" />
              </div>
            </div>
          </div>

          {/* Card 2: Built-in Sovereign Security */}
          <div className="rounded-3xl bg-[#141312] border border-white/10 p-8 flex flex-col justify-between space-y-8 shadow-rulebase-card">
            <div className="space-y-6">
              <div className="size-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-emerald-400">
                <ShieldCheck className="size-5" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
                  SOVEREIGN BHARAT SECURITY
                </span>
                <h3 className="text-2xl font-bold text-white">
                  Zero foreign cloud data egress. 100% deterministic compliance.
                </h3>
              </div>

              {/* Security Badges Breakdown */}
              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                  <div className="text-emerald-400 font-bold">DPIIT Recognized</div>
                  <div className="text-stone-400 text-[11px]">DIPP162791 Certified</div>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                  <div className="text-emerald-400 font-bold">ABDM M1 / M2 / M3</div>
                  <div className="text-stone-400 text-[11px]">National Health Authority</div>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                  <div className="text-emerald-400 font-bold">AES-256 GCM</div>
                  <div className="text-stone-400 text-[11px]">End-to-End Cryptography</div>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                  <div className="text-emerald-400 font-bold">Sarvam AI Powered</div>
                  <div className="text-stone-400 text-[11px]">12+ Indic Vernaculars</div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 text-xs font-mono text-emerald-300 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Lock className="size-4 text-emerald-400" />
                <span>Auditable Action Log With Cryptographic Signatures</span>
              </span>
              <span className="text-[10px] bg-emerald-500/20 px-2 py-0.5 rounded text-emerald-200">Verified</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
