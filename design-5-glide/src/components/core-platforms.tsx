"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Zap,
  Bot,
  CircleCheck,
  Copy,
  Check,
  Lock,
  Sparkles,
  Search,
  ExternalLink,
  Mic,
  TrendingUp,
  FileText,
  Users,
  Award,
  ArrowRight,
  Radio,
  Star,
  Quote,
  Scale,
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Terminal,
  Cpu,
  Hospital,
} from "lucide-react";
import { CORE_PLATFORMS } from "@/lib/data";

interface CorePlatformsProps {
  onOpenDemoCategory: (categoryName: string) => void;
}

export function CorePlatforms({ onOpenDemoCategory }: CorePlatformsProps) {
  const [selectedPlatform, setSelectedPlatform] = useState<string>("hackmywebsite");
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="platforms" className="py-20 sm:py-28 bg-white border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header (Glide Style) */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-stone-500 font-mono">
            FLAGSHIP ENTERPRISE ENGINES
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-stone-950 tracking-tight leading-tight">
            Build, audit, and automate <br />
            with sovereign AI operating systems
          </h2>
          <p className="text-base sm:text-lg text-stone-600 font-normal leading-relaxed">
            Every platform is engineered from first principles with automated DAST/SAST pipelines, Indic vernacular models, and Generative Engine Optimization.
          </p>
        </div>

        {/* Glide Bento Cards Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {CORE_PLATFORMS.map((platform) => (
            <div
              key={platform.id}
              className="rounded-3xl bg-stone-50/80 border border-stone-200/90 p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:shadow-xl hover:bg-white hover:border-stone-300 transition-all duration-300 group"
            >
              <div className="space-y-4 text-left">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white border border-stone-200 text-stone-700 text-xs font-mono font-bold">
                    {platform.category}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
                    {platform.stageLabel}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-xl sm:text-2xl font-bold text-stone-950 group-hover:text-accent-600 transition-colors">
                    {platform.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-medium">
                    {platform.tagline}
                  </p>
                </div>

                {/* Metric Summary */}
                <div className="grid grid-cols-3 gap-2 pt-2">
                  {platform.stats.map((s, i) => (
                    <div key={i} className="p-2.5 rounded-xl bg-white border border-stone-200 text-center">
                      <div className="text-xs sm:text-sm font-black font-mono text-stone-900">{s.value}</div>
                      <div className="text-[9px] text-stone-400 font-medium truncate">{s.label}</div>
                    </div>
                  ))}
                </div>

                {/* Problem & Execution */}
                <div className="p-3.5 rounded-2xl bg-white border border-stone-200/80 text-xs text-stone-600 space-y-1">
                  <span className="font-bold text-stone-900 uppercase font-mono text-[10px]">
                    Engineering Architecture:
                  </span>
                  <p className="leading-relaxed">{platform.execution}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center justify-between border-t border-stone-200/80">
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-stone-950 hover:text-accent-600 flex items-center gap-1 group-hover:underline"
                >
                  <span>Launch Platform</span>
                  <ArrowUpRight className="size-3.5" />
                </a>

                <button
                  onClick={() => onOpenDemoCategory(platform.name)}
                  className="text-xs font-semibold text-stone-500 hover:text-stone-900"
                >
                  Request Demo
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
