"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Lock, CheckCircle2, Server, ArrowUpRight } from "lucide-react";

export function SecurityBanner() {
  const badges = [
    { label: "DPIIT Certified", sub: "DIPP162791 Recognized" },
    { label: "ABDM M1 / M2 / M3", sub: "National Health Authority" },
    { label: "AES-256 GCM", sub: "Zero-Knowledge Encryption" },
    { label: "Air-Gapped Sovereign", sub: "Indian Datacenter Hosting" },
  ];

  return (
    <section className="bg-[#0D0D0D] py-16 sm:py-24 text-white border-b border-stone-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Security Value Proposition */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-900 border border-stone-800 text-emerald-400 font-mono text-xs font-bold">
              <ShieldCheck className="size-3.5" />
              <span>SOVEREIGN BHARAT DATA COMPLIANCE</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
              Your enterprise data <br />
              <span className="text-stone-400 font-normal">stays in your enterprise.</span>
            </h2>

            <p className="text-sm sm:text-base text-stone-400 leading-relaxed font-normal">
              AIVI keeps your datasets private by default, protects your intellectual property with end-to-end cryptographic encryption, and guarantees zero data egress to unauthorized foreign clouds.
            </p>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors border border-white/15"
              >
                <span>Explore Sovereign Security Architecture</span>
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: 4 Circular Glide-Style Security Seal Medallions */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6">
            {badges.map((badge, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.15)] flex flex-col justify-between space-y-4 text-left hover:bg-white/[0.06] hover:border-white/20 transition-all group"
              >
                <div className="size-11 rounded-2xl bg-stone-900 border border-stone-800 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                  {idx === 0 && <ShieldCheck className="size-5" />}
                  {idx === 1 && <Server className="size-5" />}
                  {idx === 2 && <Lock className="size-5" />}
                  {idx === 3 && <CheckCircle2 className="size-5" />}
                </div>
                <div>
                  <div className="text-sm sm:text-base font-bold text-white leading-tight">
                    {badge.label}
                  </div>
                  <div className="text-xs text-stone-400 font-mono mt-1">
                    {badge.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
