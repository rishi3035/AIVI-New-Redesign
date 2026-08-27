"use client";

import React, { useState } from "react";
import { Zap, ShieldCheck, Lock, CheckCircle2, ArrowRight, Calendar } from "lucide-react";

interface FeaturePillarsOctolaneProps {
  onOpenDemo: () => void;
}

export function FeaturePillarsOctolane({ onOpenDemo }: FeaturePillarsOctolaneProps) {
  // Waveform bars data (Octolane signature visual)
  const waveformHeights = [
    25, 45, 60, 80, 50, 95, 70, 85, 40, 65, 90, 100, 75, 85, 60, 92, 55, 78, 88, 62, 95, 80, 70, 85, 90
  ];

  return (
    <section id="in-practice" className="py-24 sm:py-32 bg-[#F9F9FB] text-ink-900 border-b border-black/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header (Octolane 1:1) */}
        <header className="max-w-2xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/[0.04] text-ink-900 font-code text-[11px] uppercase tracking-wider">
            <span className="size-1.5 rounded-full bg-[#F76B15]" />
            <span>In practice</span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-6xl font-normal leading-[1.08] tracking-tight text-ink-900">
            <span className="block">Measured performance.</span>
            <span className="block">Built-in security.</span>
          </h2>

          <div className="text-sm sm:text-base font-normal leading-relaxed text-ink-500 max-w-lg mx-auto">
            <p>See how the AIVI superintelligence performs across enterprise teams, with every action secured and auditable.</p>
          </div>
        </header>

        {/* 2-Column Grid (Octolane 1:1) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-left">
          
          {/* ============================================================ */}
          {/* Column 1: Performance with Waveform and Metric Chips */}
          {/* ============================================================ */}
          <article className="rounded-3xl p-8 bg-white border border-black/[0.08] shadow-octo-card flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              
              {/* Icon Chip */}
              <div className="size-10 rounded-2xl bg-[#FFF3EA] border border-[#FFDCC4] flex items-center justify-center text-[#F76B15] shadow-2xs">
                <Zap className="size-5" />
              </div>

              {/* Title */}
              <div className="space-y-1">
                <span className="font-editorial text-xl text-[#F76B15]">Performance</span>
                <h3 className="font-sans text-2xl font-bold text-ink-900 leading-tight">
                  Agents now handle more than half of high-friction operations.
                </h3>
              </div>

              {/* Metric Items */}
              <ul className="space-y-3 pt-1">
                <li className="flex items-center gap-3 text-sm font-sans">
                  <span className="size-6 rounded-full bg-[#FFF3EA] flex items-center justify-center text-[#F76B15] shrink-0">
                    <Zap className="size-3" />
                  </span>
                  <span><strong className="text-ink-900 font-bold">4.4M</strong> <span className="text-ink-500 font-normal">actions completed</span></span>
                </li>

                <li className="flex items-center gap-3 text-sm font-sans">
                  <span className="size-6 rounded-full bg-[#FFF3EA] flex items-center justify-center text-[#F76B15] shrink-0">
                    <ShieldCheck className="size-3" />
                  </span>
                  <span><strong className="text-ink-900 font-bold">200+</strong> <span className="text-ink-500 font-normal">DAST security vectors evaluated</span></span>
                </li>

                <li className="flex items-center gap-3 text-sm font-sans">
                  <span className="size-6 rounded-full bg-[#FFF3EA] flex items-center justify-center text-[#F76B15] shrink-0">
                    <CheckCircle2 className="size-3" />
                  </span>
                  <span><strong className="text-ink-900 font-bold">51%+</strong> <span className="text-ink-500 font-normal">work handled by sovereign agents</span></span>
                </li>
              </ul>

              {/* Schedule Demo Pill Button */}
              <div>
                <button
                  onClick={onOpenDemo}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-stone-50 text-ink-900 text-xs font-medium border border-black/[0.12] shadow-octo-pill transition-all"
                >
                  <Calendar className="size-3.5 text-[#F76B15]" />
                  <span>Schedule demo</span>
                </button>
              </div>

            </div>

            {/* Waveform Visualization (Octolane Signature Bar Chart) */}
            <div className="rounded-2xl bg-[#F7F8FA] border border-black/[0.06] p-5 space-y-3">
              <div className="flex items-center justify-between font-code text-[10px] uppercase tracking-wider text-ink-500">
                <span className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-[#F76B15]" />
                  <span className="text-ink-900 font-bold">Agent autonomous work</span>
                </span>
                <span className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-[#FFE8D7]" />
                  <span>Human supervised</span>
                </span>
              </div>

              {/* Vertical Bars Container */}
              <div className="h-28 flex items-end justify-between gap-1 px-2 pt-4">
                {waveformHeights.map((h, idx) => (
                  <div key={idx} className="w-2 rounded-t-sm bg-[#FFE8D7] relative h-full flex flex-col justify-end overflow-hidden">
                    <div
                      style={{ height: `${h}%` }}
                      className="w-full bg-[#F76B15] rounded-t-sm transition-all duration-700 hover:bg-[#E05505]"
                    />
                  </div>
                ))}
              </div>
            </div>

          </article>

          {/* ============================================================ */}
          {/* Column 2: Built-in Security with Compliance Badges */}
          {/* ============================================================ */}
          <article className="rounded-3xl p-8 bg-white border border-black/[0.08] shadow-octo-card flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              
              {/* Icon Chip */}
              <div className="size-10 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shadow-2xs">
                <ShieldCheck className="size-5" />
              </div>

              {/* Title */}
              <div className="space-y-1">
                <span className="font-editorial text-xl text-emerald-700">Security</span>
                <h3 className="font-sans text-2xl font-bold text-ink-900 leading-tight">
                  Every action secured, verifiable, and auditable.
                </h3>
              </div>

              {/* Security Points */}
              <ul className="space-y-3 pt-1">
                <li className="flex items-center gap-3 text-sm font-sans">
                  <span className="size-6 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                    <Lock className="size-3" />
                  </span>
                  <span><strong className="text-ink-900 font-bold">Zero Cloud Egress:</strong> <span className="text-ink-500">Strict sovereign Indian hosting</span></span>
                </li>

                <li className="flex items-center gap-3 text-sm font-sans">
                  <span className="size-6 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                    <CheckCircle2 className="size-3" />
                  </span>
                  <span><strong className="text-ink-900 font-bold">AES-256 GCM:</strong> <span className="text-ink-500">End-to-end encrypted action telemetry</span></span>
                </li>

                <li className="flex items-center gap-3 text-sm font-sans">
                  <span className="size-6 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                    <ShieldCheck className="size-3" />
                  </span>
                  <span><strong className="text-ink-900 font-bold">Statutory Alignment:</strong> <span className="text-ink-500">BNS/BNSS &amp; ABDM M1-M3 verified</span></span>
                </li>
              </ul>

              {/* Security Review Pill */}
              <div>
                <a
                  href="#engines"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-stone-50 text-ink-900 text-xs font-medium border border-black/[0.12] shadow-octo-pill transition-all"
                >
                  <Lock className="size-3.5 text-emerald-600" />
                  <span>Explore Security Standards</span>
                </a>
              </div>

            </div>

            {/* Compliance Matrix Grid */}
            <div className="rounded-2xl bg-[#F7F8FA] border border-black/[0.06] p-5 space-y-3">
              <div className="font-code text-[10px] uppercase tracking-wider text-ink-500">
                VERIFIED REGULATORY CREDENTIALS
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="p-3 rounded-xl bg-white border border-black/[0.06]">
                  <div className="font-bold text-ink-900">DPIIT Certified</div>
                  <div className="text-[10px] text-ink-500">DIPP162791</div>
                </div>
                <div className="p-3 rounded-xl bg-white border border-black/[0.06]">
                  <div className="font-bold text-ink-900">ABDM M1 / M2 / M3</div>
                  <div className="text-[10px] text-ink-500">NHA Verified</div>
                </div>
                <div className="p-3 rounded-xl bg-white border border-black/[0.06]">
                  <div className="font-bold text-ink-900">NVIDIA Inception</div>
                  <div className="text-[10px] text-ink-500">Global Member</div>
                </div>
                <div className="p-3 rounded-xl bg-white border border-black/[0.06]">
                  <div className="font-bold text-ink-900">Sarvam AI Native</div>
                  <div className="text-[10px] text-ink-500">Indic Speech</div>
                </div>
              </div>
            </div>

          </article>

        </div>

      </div>
    </section>
  );
}
