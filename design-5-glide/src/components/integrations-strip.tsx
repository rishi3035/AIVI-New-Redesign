"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

export function IntegrationsStrip() {
  const integrations = [
    { name: "Cursor IDE", category: "Developer Tools" },
    { name: "Claude Code", category: "AI Workflows" },
    { name: "Windsurf", category: "Developer Tools" },
    { name: "GitHub Actions", category: "CI/CD" },
    { name: "Sarvam AI", category: "Indic Speech" },
    { name: "NVIDIA NIM", category: "Inference Acceleration" },
    { name: "Zoho CRM", category: "Enterprise Apps" },
    { name: "Razorpay", category: "Payments" },
    { name: "PostgreSQL", category: "Database" },
    { name: "Slack", category: "Alerts" },
    { name: "ABDM Gateway", category: "Healthcare Standards" },
    { name: "Next.js 15", category: "Web Framework" },
  ];

  return (
    <section className="py-20 md:py-28 bg-[#FAFAFA] border-b border-stone-200/80 text-center">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-stone-500 font-mono">
            ECOSYSTEM COMPATIBILITY
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-950 tracking-tight leading-tight">
            Connect the tools you already use every day
          </h2>
          <p className="text-sm sm:text-base text-stone-600 font-normal leading-relaxed max-w-2xl mx-auto">
            Plug AIVI into your existing developer environments, Indic speech APIs, and enterprise data warehouses with zero vendor lock-in.
          </p>
        </div>

        {/* Glide Integration Chips Cloud */}
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          {integrations.map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white border border-stone-200/80 text-xs sm:text-sm font-semibold text-stone-800 shadow-2xs hover:shadow-xs hover:border-stone-300 transition-all hover:scale-105 cursor-default"
            >
              <span className="size-2 rounded-full bg-accent-500" />
              <span>{item.name}</span>
              <span className="text-[10px] text-stone-400 font-mono font-normal">({item.category})</span>
            </div>
          ))}
        </div>

        <div className="pt-2">
          <a
            href="#platforms"
            className="inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-full bg-white border border-stone-300 hover:border-stone-400 text-stone-900 text-xs font-bold transition-all shadow-2xs"
          >
            <span>Explore Developer Integrations</span>
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
}
