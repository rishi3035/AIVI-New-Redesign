"use client";

import React, { useState } from "react";
import { Volume2, VolumeX, Globe, Sparkles } from "lucide-react";

export function LanguagesSection() {
  const [soundOn, setSoundOn] = useState(false);

  const languages = [
    "Hindi",
    "Hinglish",
    "Tamil",
    "Telugu",
    "Bengali",
    "Marathi",
    "Gujarati",
    "Kannada",
    "Malayalam",
    "Punjabi",
    "Odia",
    "English (Indian Accent)",
  ];

  return (
    <section className="py-24 bg-[#060606] text-white border-b border-white/10 relative overflow-hidden">
      
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] bg-accent-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start justify-between">
          
          <div className="lg:col-span-8 space-y-4 text-left">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-accent-400 font-bold uppercase">
              <span className="size-1.5 rounded-full bg-accent-400 animate-pulse" />
              <span>ANY DIALECT, ANYWHERE</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              Speaks natively <br />
              <span className="text-stone-400">across 12+ Indic vernaculars.</span>
            </h2>

            <p className="text-sm sm:text-base text-stone-400 max-w-2xl font-normal leading-relaxed">
              AIVI answers each student, patient, and litigant in their native mother tongue — not translated through clumsy literal models, but spoken with natural regional cadences powered by Sarvam AI.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:items-end text-left sm:text-right space-y-2">
            <div className="text-6xl sm:text-8xl font-mono font-bold text-white tracking-tighter">
              12+
            </div>
            <div className="text-sm font-mono text-stone-400">
              Sovereign Indic Languages (99 Global)
            </div>
          </div>

        </div>

        {/* Vernacular Language Badges Cloud */}
        <div className="p-8 rounded-3xl bg-[#0A0A0A] border border-white/10 space-y-6 text-left">
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono text-stone-400">
              <Globe className="size-4 text-emerald-400" />
              <span>SARVAM INDIC SPEECH ENGINE · REAL-TIME 180MS SYNTHESIS</span>
            </div>

            <button
              onClick={() => setSoundOn(!soundOn)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-mono text-stone-300 transition-colors"
            >
              {soundOn ? (
                <>
                  <Volume2 className="size-3.5 text-emerald-400" />
                  <span>Sound Demo On</span>
                </>
              ) : (
                <>
                  <VolumeX className="size-3.5 text-stone-500" />
                  <span>Sound Muted</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            {languages.map((lang) => (
              <span
                key={lang}
                className="px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 hover:border-emerald-500/40 text-xs sm:text-sm font-mono text-stone-200 transition-all hover:scale-105 cursor-default"
              >
                {lang}
              </span>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
