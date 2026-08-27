"use client";

import React from "react";
import { ShieldCheck, Cpu, Database, CheckCircle2 } from "lucide-react";

export function TrustRibbon() {
  const partners = [
    { name: "NVIDIA Inception Program", badge: "Compute Partner" },
    { name: "Sarvam AI", badge: "Indic Voice Foundation" },
    { name: "DPIIT Certified", badge: "DIPP162791" },
    { name: "Ayushman Bharat (ABDM)", badge: "M1 / M2 / M3" },
    { name: "Kanpur Health Network", badge: "CareOS Pilot" },
    { name: "Regional University Campuses", badge: "10,000+ Students" },
  ];

  return (
    <section className="py-10 bg-[#FAFAF7] border-b border-[#E7E5DC] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
        <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#807B72]">
          BACKED BY SOVEREIGN COMPLIANCE &amp; NATIONAL RESEARCH INFRASTRUCTURE
        </p>

        <div className="flex items-center justify-around flex-wrap gap-6 opacity-80 hover:opacity-100 transition-opacity">
          {partners.map((p) => (
            <div
              key={p.name}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E2DDD5] text-xs font-mono text-[#45423D] shadow-2xs"
            >
              <span className="size-2 rounded-full bg-accent-500" />
              <span className="font-bold text-[#1A1918]">{p.name}</span>
              <span className="text-[#807B72] font-normal">({p.badge})</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
