"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, ChevronDown, ChevronRight, HelpCircle, ArrowRight, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FAQS_LIST } from "@/lib/data";

export default function FaqPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const categories = ["All", "General", "Security", "Compliance", "Pilots"];

  const filteredFaqs = FAQS_LIST.filter((faq) => {
    const matchesCategory = selectedCategory === "All" || faq.category === selectedCategory;
    const matchesQuery =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#1A1918] font-sans antialiased selection:bg-[#1A1918] selection:text-white">
      <Navbar />

      <main className="py-16 sm:py-24 space-y-16">
        
        {/* Header Hero */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E2DDD5] text-xs font-mono text-[#57534E] shadow-2xs">
            <span className="size-2 rounded-full bg-accent-500" />
            <span className="font-bold text-[#141312]">KNOWLEDGE BASE</span>
            <span className="text-[#807B72]">· COMPLIANCE &amp; ARCHITECTURE</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-normal text-[#141312] tracking-tight leading-[1.08]">
            Frequently asked questions
          </h1>

          <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-2xl mx-auto font-normal">
            Everything you need to know about our sovereign AI architecture, DPDP Act compliance, ABDM hospital integrations, and commercial enterprise pilot agreements.
          </p>

          {/* Search Input Bar */}
          <div className="max-w-xl mx-auto pt-2">
            <div className="relative">
              <Search className="size-4 text-[#807B72] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by keyword (e.g. DPDP, ABDM, ZAP, Hindi voice, Gorakhpur)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 rounded-full bg-white border border-[#E5E2D8] text-xs sm:text-sm text-[#141312] placeholder-[#807B72] focus:outline-none focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 shadow-xs"
              />
            </div>
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all ${
                  selectedCategory === cat
                    ? "bg-[#141312] text-white font-bold shadow-xs"
                    : "bg-white text-[#57534E] border border-[#E5E2D8] hover:border-[#CFC9BC]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* FAQs Accordion List */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 text-left">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 text-[#807B72] font-mono text-xs">
              No matching questions found for &ldquo;{searchQuery}&rdquo;. Try another search term.
            </div>
          ) : (
            filteredFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="editorial-card rounded-2xl overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-bold text-[#141312] text-sm sm:text-base hover:text-accent-600 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#FAF9F5] border border-[#E5E2D8] text-[#57534E] shrink-0">
                        {faq.category}
                      </span>
                      <span>{faq.question}</span>
                    </div>

                    <ChevronRight
                      className={`size-4 text-[#807B72] shrink-0 transition-transform ${
                        isOpen ? "rotate-90" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-xs sm:text-sm text-[#57534E] leading-relaxed border-t border-[#EFECE4] pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </section>

        {/* Still Have Questions Callout */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#FAF9F5] border border-[#E5E2D8] p-8 text-center space-y-4">
            <h3 className="text-xl font-bold text-[#141312]">Still have questions?</h3>
            <p className="text-xs sm:text-sm text-[#57534E] max-w-md mx-auto">
              Our engineering leadership is available to discuss custom security architectures, NDAs, and pilot integration timelines.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#141312] hover:bg-[#2B2926] text-white text-xs font-bold transition-all"
            >
              <span>Contact Founding Team</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

