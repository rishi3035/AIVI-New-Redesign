"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/lib/data";

export function FaqEditorial() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#FAFAF7] border-b border-[#E7E5DC]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center space-y-3">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#807B72]">
            ARCHITECTURE &amp; COMPLIANCE QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-normal text-[#141312] tracking-tight">
            Frequently asked questions
          </h2>
        </div>

        <div className="space-y-3 text-left">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="editorial-card rounded-2xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-bold text-[#141312] text-sm sm:text-base hover:text-accent-600 transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`size-4 text-[#807B72] shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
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
          })}
        </div>

      </div>
    </section>
  );
}
