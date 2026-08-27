"use client";

import React from "react";
import Link from "next/link";
import { FileText, Download, ArrowUpRight, BookOpen, Clock, Tag, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { RESOURCES_LIST } from "@/lib/data";

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#1A1918] font-sans antialiased selection:bg-[#1A1918] selection:text-white">
      <Navbar />

      <main className="py-16 sm:py-24 space-y-16">
        
        {/* Header Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E2DDD5] text-xs font-mono text-[#57534E] shadow-2xs">
            <span className="size-2 rounded-full bg-accent-500" />
            <span className="font-bold text-[#141312]">TECHNICAL RESOURCES</span>
            <span className="text-[#807B72]">· WHITEPAPERS &amp; BENCHMARKS</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-normal text-[#141312] tracking-tight leading-[1.08]">
            Engineering research &amp; <br />
            <span className="italic font-serif text-accent-600">sovereign AI publications.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-3xl font-normal">
            Explore our open research whitepapers, automated DAST vulnerability checklists, Indic voice latency benchmarks, and ABDM hospital integration blueprints.
          </p>
        </section>

        {/* Resources Cards Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {RESOURCES_LIST.map((r) => (
              <div
                key={r.id}
                className="editorial-card rounded-3xl p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#FAF9F5] border border-[#E2DDD5] text-xs font-mono font-bold text-accent-700">
                      {r.category}
                    </span>
                    <span className="text-xs font-mono text-[#807B72] flex items-center gap-1">
                      <Clock className="size-3.5" />
                      <span>{r.readTime}</span>
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold text-[#141312]">
                    {r.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                    {r.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#EFECE4]">
                    {r.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#FAF9F5] border border-[#E5E2D8] text-[#57534E]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#EFECE4] flex items-center justify-between">
                  <span className="text-xs font-mono text-[#807B72]">
                    Open PDF Document
                  </span>

                  <a
                    href={`/contact?resource=${encodeURIComponent(r.id)}`}
                    className="px-5 py-2 rounded-full bg-[#141312] hover:bg-[#2B2926] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
                  >
                    <span>Download Whitepaper</span>
                    <Download className="size-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

