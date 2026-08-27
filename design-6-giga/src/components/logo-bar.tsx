"use client";

import React from "react";
import { ShieldCheck, Cpu, Database, CheckCircle2, Sparkles } from "lucide-react";

export function LogoBar() {
  const partners = [
    { name: "NVIDIA Inception", badge: "Compute Partner" },
    { name: "Sarvam AI", badge: "Indic Speech Foundation" },
    { name: "DPIIT Certified", badge: "DIPP162791" },
    { name: "National Health Authority", badge: "ABDM M1-M3" },
    { name: "Kanpur Health Network", badge: "CareOS Pilot" },
    { name: "Regional University System", badge: "Campus AI OS" },
  ];

  return (
    <section className="py-12 bg-black border-y border-white/10 overflow-hidden relative">
      {/* Left/Right Fade Masks */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 text-center space-y-6">
        <p className="text-xs font-mono uppercase tracking-widest text-stone-500">
          PROVEN ON MISSION-CRITICAL SOVEREIGN BHARAT DATA INFRASTRUCTURE
        </p>

        {/* Continuous Logo Ribbon */}
        <div className="flex items-center justify-around flex-wrap gap-8 opacity-70 hover:opacity-100 transition-opacity">
          {partners.map((p) => (
            <div key={p.name} className="flex items-center gap-2.5 font-mono text-xs text-stone-300">
              <span className="size-2 rounded-full bg-emerald-400" />
              <span className="font-bold text-white text-sm">{p.name}</span>
              <span className="text-stone-500 font-normal">({p.badge})</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
