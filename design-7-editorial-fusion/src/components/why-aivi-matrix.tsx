"use client";

import React from "react";
import { Check, X, ShieldCheck } from "lucide-react";

export function WhyAiviMatrix() {
  const comparison = [
    {
      feature: "Data Residency & Sovereignty",
      generic: "Data sent to overseas foreign hyperscalers",
      aivi: "Strict Indian sovereign datacenter hosting (AES-256)",
    },
    {
      feature: "Remediation Workflow",
      generic: "Generic text advice requiring manual developer work",
      aivi: "Deterministic 1-click Cursor / Claude Code IDE fix prompts",
    },
    {
      feature: "Vernacular Speech Accuracy",
      generic: "Clumsy literal translation without regional dialect nuance",
      aivi: "Sarvam AI native Indic speech models (Hindi, Hinglish & 12 dialects)",
    },
    {
      feature: "Statutory & Regulatory Rigor",
      generic: "No alignment with Indian law or healthcare standards",
      aivi: "Pre-certified for DPIIT, BNS/BNSS statutory drafting & ABDM M1-M3",
    },
  ];

  return (
    <section id="comparison" className="py-20 sm:py-28 bg-[#FAFAF7] border-b border-[#E7E5DC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#807B72]">
            ARCHITECTURE BENCHMARK
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-normal text-[#141312] tracking-tight">
            Why sovereign architecture <br />
            <span className="italic font-serif">matters for Indian enterprise.</span>
          </h2>
        </div>

        <div className="rounded-3xl bg-white border border-[#E5E2D8] shadow-editorial overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#F7F5EE] border-b border-[#E5E2D8] font-mono text-xs uppercase text-[#635F58]">
                <tr>
                  <th className="p-4 sm:p-5 font-bold">Capability</th>
                  <th className="p-4 sm:p-5 font-semibold text-stone-500">Generic Chatbots &amp; Foreign AI</th>
                  <th className="p-4 sm:p-5 font-bold text-[#1A1918] bg-amber-50/60">AIVI Sovereign Architecture</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE4]">
                {comparison.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#FAFAF7] transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-[#141312]">
                      {row.feature}
                    </td>
                    <td className="p-4 sm:p-5 text-[#807B72] flex items-start gap-2">
                      <X className="size-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>{row.generic}</span>
                    </td>
                    <td className="p-4 sm:p-5 text-[#141312] font-medium bg-amber-50/30">
                      <div className="flex items-start gap-2">
                        <Check className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{row.aivi}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}
