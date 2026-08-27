"use client";

import React from "react";

export function TrustStrip() {
  const partners = [
    { name: "NVIDIA Inception", sub: "Compute Foundation" },
    { name: "Sarvam AI", sub: "Indic Voice Models" },
    { name: "DPIIT Certified", sub: "DIPP162791" },
    { name: "Ayushman Bharat", sub: "ABDM M1-M3" },
    { name: "Kanpur Health Network", sub: "Hospital OS" },
    { name: "Regional Campuses", sub: "10,000+ Students" },
  ];

  return (
    <section className="py-8 bg-[#F5F4EF] text-[#1A1918] border-b border-stone-300/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
        <p className="text-xs font-mono font-bold uppercase tracking-wider text-stone-500 shrink-0">
          Trusted by India&apos;s leading tech &amp; institutional networks:
        </p>

        <div className="flex items-center flex-wrap gap-8 justify-around flex-1 opacity-80 hover:opacity-100 transition-opacity">
          {partners.map((p) => (
            <div key={p.name} className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-[#EA580C]" />
              <span className="text-xs sm:text-sm font-bold text-[#141312]">{p.name}</span>
              <span className="text-[10px] font-mono text-stone-500">({p.sub})</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
