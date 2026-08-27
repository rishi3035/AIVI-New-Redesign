"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Cpu,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Lock,
  Search,
  ExternalLink,
  Layers,
  FileText
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { DemoModal } from "@/components/demo-modal";
import { PRODUCTS_CATALOG } from "@/lib/data";

export default function ProductsPage() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const handleOpenDemo = (prodName?: string) => {
    setSelectedProduct(prodName || "");
    setDemoModalOpen(true);
  };

  const categories = ["All", "Cybersecurity SaaS", "Career Tech AI", "AI Search / GEO", "Legal AI", "Healthcare HMS"];

  const filteredProducts = activeCategory === "All"
    ? PRODUCTS_CATALOG
    : PRODUCTS_CATALOG.filter((p) => p.category.toLowerCase().includes(activeCategory.toLowerCase()));

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#1A1918] font-sans antialiased selection:bg-[#1A1918] selection:text-white">
      {/* 1. Navbar */}
      <Navbar onOpenDemo={() => handleOpenDemo()} />

      <main className="py-16 sm:py-24 space-y-16">
        
        {/* Header Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E2DDD5] text-xs font-mono text-[#57534E] shadow-2xs">
            <span className="size-2 rounded-full bg-accent-500" />
            <span className="font-bold text-[#141312]">PRODUCT CATALOG</span>
            <span className="text-[#807B72]">· 7 SOVEREIGN PLATFORMS</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-normal text-[#141312] tracking-tight leading-[1.08]">
            Sovereign platforms engineered <br />
            <span className="italic font-serif text-accent-600">for Indian high-stakes domains.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-3xl font-normal">
            Explore our complete suite of autonomous software platforms built for automated cybersecurity penetration testing, Indic career intelligence, generative search monitoring, and statutory legal compliance.
          </p>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all ${
                  activeCategory === cat
                    ? "bg-[#141312] text-white font-bold shadow-xs"
                    : "bg-white text-[#57534E] border border-[#E5E2D8] hover:border-[#CFC9BC]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Product Cards Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                id={p.id}
                className="editorial-card rounded-3xl p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#FAF9F5] border border-[#E2DDD5] text-xs font-mono font-bold text-[#45423D]">
                      {p.stageLabel}
                    </span>
                    <span className="text-xs font-mono text-[#807B72]">
                      {p.category}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#141312]">
                      {p.name}
                    </h2>
                    <p className="text-xs font-mono text-accent-600 font-semibold">
                      {p.headline}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                    {p.description}
                  </p>

                  {/* Feature Bullets */}
                  <div className="space-y-2 pt-2 border-t border-[#EFECE4]">
                    <span className="text-[11px] font-mono font-bold uppercase text-[#807B72] block">
                      ARCHITECTURAL CAPABILITIES:
                    </span>
                    <ul className="space-y-2 text-xs font-mono text-[#45423D]">
                      {p.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Metrics Row */}
                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#EFECE4] text-center">
                    {p.metrics.map((m, idx) => (
                      <div key={idx} className="p-2.5 rounded-xl bg-[#FAF9F5] border border-[#E5E2D8]">
                        <div className="text-sm font-bold text-[#141312]">{m.value}</div>
                        <div className="text-[10px] font-mono text-[#807B72] truncate">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions & Tags */}
                <div className="pt-4 border-t border-[#EFECE4] flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
                    {p.tags.slice(0, 3).map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#FAF9F5] border border-[#E5E2D8] text-[#57534E]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                    {p.url.startsWith("http") ? (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-mono font-bold text-[#141312] hover:text-accent-600 flex items-center gap-1"
                      >
                        <span>Launch App</span>
                        <ExternalLink className="size-3.5" />
                      </a>
                    ) : null}

                    <button
                      onClick={() => handleOpenDemo(p.name)}
                      className="px-5 py-2 rounded-full bg-[#141312] hover:bg-[#2B2926] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
                    >
                      <span>Request Sandbox</span>
                      <ArrowRight className="size-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer />

      {/* Modal */}
      <DemoModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        initialCategory={selectedProduct}
      />
    </div>
  );
}
