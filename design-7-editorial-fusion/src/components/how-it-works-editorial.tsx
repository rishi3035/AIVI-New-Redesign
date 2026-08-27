"use client";

import React from "react";
import { ArrowRight, Database, Cpu, Terminal, CheckCircle2 } from "lucide-react";

export function HowItWorksEditorial() {
  const steps = [
    {
      num: "01",
      title: "Ingest Your Domain or Datasets",
      desc: "Connect your web domain, university roster, or healthcare EMR. Zero re-architecture or intrusive network agents required.",
      icon: Database,
    },
    {
      num: "02",
      title: "Sovereign Inference Execution",
      desc: "Our automated DAST engines audit 200+ benchmarks while Sarvam Indic speech models conduct vernacular mock interview simulations.",
      icon: Cpu,
    },
    {
      num: "03",
      title: "Deterministic 1-Click Action",
      desc: "Receive verified Launch Score certificates, 1-click Cursor IDE prompts, and automated ABHA health card synchronizations.",
      icon: Terminal,
    },
  ];

  return (
    <section id="pipeline" className="py-20 sm:py-28 bg-[#FAFAF7] border-b border-[#E7E5DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="max-w-3xl text-left space-y-3">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#807B72]">
            AUTONOMOUS THREE-STAGE PIPELINE
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-normal text-[#141312] tracking-tight">
            From raw ingress to <br />
            <span className="italic font-serif">verified enterprise outcome.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.num}
                className="editorial-card rounded-3xl p-8 flex flex-col justify-between space-y-8"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#807B72]">
                      STAGE {s.num}
                    </span>
                    <div className="size-10 rounded-2xl bg-[#F7F5EE] border border-[#E2DDD5] flex items-center justify-center text-[#1A1918]">
                      <Icon className="size-5" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-[#141312]">
                    {s.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                    {s.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#EFECE4] flex items-center gap-2 text-xs font-mono text-emerald-700">
                  <CheckCircle2 className="size-3.5" />
                  <span>Sovereign &amp; Zero Cloud Egress</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
