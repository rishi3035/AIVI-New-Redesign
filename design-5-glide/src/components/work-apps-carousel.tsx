"use client";

import React, { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ShieldCheck, Terminal, Users, Sparkles, Zap, Lock, RefreshCw } from "lucide-react";

interface CardItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  bgGradient: string;
  visualContent: React.ReactNode;
}

export function WorkAppsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 20);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 20);
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const offset = direction === "left" ? -420 : 420;
      scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  const cards: CardItem[] = [
    {
      id: "views",
      badge: "Role-Based Governance",
      title: "Everyone gets the right view.",
      subtitle: "Give security engineers, university placement deans, legal teams, and hospital administrators tailored interfaces without exposing sensitive core infrastructure.",
      bgGradient: "from-stone-900 via-stone-950 to-black",
      visualContent: (
        <div className="h-full flex flex-col justify-between p-6 text-white font-mono text-xs">
          <div className="flex items-center justify-between pb-3 border-b border-stone-800">
            <span className="text-emerald-400 font-bold flex items-center gap-1.5">
              <Lock className="size-3.5" />
              Role: Dean of Placements
            </span>
            <span className="text-[10px] bg-stone-800 px-2 py-0.5 rounded text-stone-300">Air-Gapped</span>
          </div>
          <div className="space-y-2 py-4">
            <div className="p-2.5 rounded-xl bg-stone-900 border border-stone-800 flex justify-between">
              <span className="text-stone-300">Cohort 2026 Resumes Analyzed</span>
              <span className="text-orange-400 font-bold">1,240 Verified</span>
            </div>
            <div className="p-2.5 rounded-xl bg-stone-900 border border-stone-800 flex justify-between">
              <span className="text-stone-300">Sarvam Hindi Mock Completion</span>
              <span className="text-cyan-400 font-bold">89.4%</span>
            </div>
            <div className="p-2.5 rounded-xl bg-stone-900 border border-stone-800 flex justify-between">
              <span className="text-stone-300">Tier-1 Corporate Shortlist</span>
              <span className="text-emerald-400 font-bold">412 Offers</span>
            </div>
          </div>
          <div className="text-[10px] text-stone-500 flex justify-between">
            <span>Granular RBAC Enforced</span>
            <span className="text-emerald-400">Zero Data Leakage</span>
          </div>
        </div>
      ),
    },
    {
      id: "tools",
      badge: "Cursor & Claude Native",
      title: "Your tools work together.",
      subtitle: "Instantly export structured security fixes directly into Cursor, Claude Code, or Windsurf. Zero manual context switching.",
      bgGradient: "from-stone-900 via-stone-950 to-black",
      visualContent: (
        <div className="h-full flex flex-col justify-between p-6 text-white font-mono text-xs">
          <div className="flex items-center justify-between pb-3 border-b border-stone-800">
            <span className="text-cyan-400 font-bold flex items-center gap-1.5">
              <Terminal className="size-3.5" />
              1-Click IDE Fix Dispatch
            </span>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded">Ready</span>
          </div>
          <div className="p-3.5 rounded-xl bg-black border border-stone-800 space-y-2 my-auto">
            <div className="text-[10px] text-stone-400">// Cursor Rules Prompt for Next.js 15</div>
            <code className="text-xs text-emerald-300 block overflow-hidden text-ellipsis whitespace-nowrap">
              addSecurityHeaders({`"Strict-Transport-Security": "max-age=63072000"`})
            </code>
            <div className="text-[10px] text-cyan-300">➔ Automated Test Passing: 200/200 CVEs Cleared</div>
          </div>
          <div className="text-[10px] text-stone-500 flex justify-between">
            <span>Supported: Cursor · Claude Code · Windsurf</span>
            <span className="text-cyan-400">CLI Sync</span>
          </div>
        </div>
      ),
    },
    {
      id: "ask",
      badge: "Sovereign Copilot",
      title: "Ask your enterprise anything.",
      subtitle: "AIVI understands the underlying telemetry of your applications. Query security posture, student readiness, or search citations in natural language.",
      bgGradient: "from-stone-900 via-stone-950 to-black",
      visualContent: (
        <div className="h-full flex flex-col justify-between p-6 text-white font-mono text-xs">
          <div className="flex items-center gap-2 pb-3 border-b border-stone-800">
            <Sparkles className="size-3.5 text-accent-400" />
            <span className="text-stone-200 font-bold">Ask AIVI Intelligence</span>
          </div>
          <div className="space-y-2 py-3 my-auto">
            <div className="p-2.5 rounded-xl bg-stone-900 text-stone-300 border border-stone-800 text-left">
              &quot;Which domains have pending SSL/TLS downgrade risks?&quot;
            </div>
            <div className="p-2.5 rounded-xl bg-accent-950/50 border border-accent-800/60 text-accent-200 text-left">
              ➔ 0 critical risks. 3 staging subdomains patched with HSTS preload.
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5 text-[10px]">
            <span className="px-2 py-1 rounded bg-stone-800 text-stone-300">Audit GEO Citations</span>
            <span className="px-2 py-1 rounded bg-stone-800 text-stone-300">Analyze ATS Batch</span>
          </div>
        </div>
      ),
    },
    {
      id: "sync",
      badge: "Real-time Telemetry",
      title: "Updates happen everywhere.",
      subtitle: "Patch a vulnerability or update a candidate portfolio once, and every dashboard, report, and audit certificate updates automatically in real-time.",
      bgGradient: "from-stone-900 via-stone-950 to-black",
      visualContent: (
        <div className="h-full flex flex-col justify-between p-6 text-white font-mono text-xs">
          <div className="flex items-center justify-between pb-3 border-b border-stone-800">
            <span className="text-emerald-400 font-bold flex items-center gap-1.5">
              <RefreshCw className="size-3.5 animate-spin" />
              Live Sync Stream
            </span>
            <span className="text-stone-400 text-[10px]">0.04s latency</span>
          </div>
          <div className="space-y-2 my-auto">
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-stone-900 border border-stone-800">
              <span className="text-stone-300">HackMyWebsite Score</span>
              <span className="text-emerald-400 font-bold">92/100 (Re-verified)</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-stone-900 border border-stone-800">
              <span className="text-stone-300">RankMind AI SOV</span>
              <span className="text-cyan-400 font-bold">#1 Citation in ChatGPT</span>
            </div>
          </div>
          <div className="text-[10px] text-stone-500 flex justify-between">
            <span>Automated Webhook Callbacks</span>
            <span className="text-emerald-400">100% Uptime</span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-[#FAFAFA] border-b border-stone-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-xl text-left">
            <div className="text-xs font-semibold uppercase tracking-wider text-stone-500 font-mono">
              UNIFIED ENTERPRISE FABRIC
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-stone-950 tracking-tight leading-tight">
              All your AI platforms <br />
              <span className="text-stone-500 font-medium">working together.</span>
            </h2>
            <p className="text-sm sm:text-base text-stone-600 font-normal leading-relaxed">
              A security auditor for your CTO. A career engine for your campus. A search optimizer for your CMO. Every platform is connected to the same sovereign data foundation.
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-3 self-start md:self-end">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className="size-10 rounded-full border border-stone-300 bg-white hover:bg-stone-100 disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center text-stone-800 shadow-2xs transition-colors"
              aria-label="Previous Slide"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className="size-10 rounded-full border border-stone-300 bg-white hover:bg-stone-100 disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center text-stone-800 shadow-2xs transition-colors"
              aria-label="Next Slide"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        {/* Glide Horizontal Scroll Snap Container */}
        <div
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 pt-2 scrollbar-none"
        >
          {cards.map((card) => (
            <div
              key={card.id}
              className="w-[88vw] sm:w-[420px] lg:w-[440px] shrink-0 snap-start rounded-3xl bg-white border border-stone-200/90 shadow-[0_10px_30px_rgba(0,0,0,0.04)] overflow-hidden flex flex-col justify-between hover:border-stone-300 hover:shadow-lg transition-all text-left"
            >
              {/* Visual Presentation Area */}
              <div className={`h-64 sm:h-72 bg-gradient-to-b ${card.bgGradient} relative overflow-hidden border-b border-stone-200/60`}>
                {card.visualContent}
              </div>

              {/* Text Description Area */}
              <div className="p-6 sm:p-7 space-y-2">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-stone-100 text-stone-700">
                  {card.badge}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-stone-950 pt-1">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                  {card.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
