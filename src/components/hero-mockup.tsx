"use client";

import React, { useState } from "react";
import { 
  Bot, 
  ArrowRight, 
  Sparkles, 
  Search, 
  ShieldCheck, 
  CheckCircle2, 
  FileText, 
  ExternalLink,
  ChevronDown,
  Layers,
  Plus,
  MessageSquare,
  Globe,
  Sliders
} from "lucide-react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { cn } from "@/lib/utils";

interface HeroMockupProps {
  onOpenDemo?: () => void;
}

export function HeroMockup({ onOpenDemo }: HeroMockupProps) {
  const [promptInput, setPromptInput] = useState(
    "Audit citation authority for our enterprise domain across ChatGPT, Perplexity Pro & Claude..."
  );
  const [selectedEngine, setSelectedEngine] = useState<"chatgpt" | "claude" | "perplexity">("chatgpt");

  const suggestionChips = [
    "Audit ChatGPT citation footprint",
    "Inspect Perplexity Pro displacement",
    "Calculate Bharat Visibility Index™",
    "Deploy autonomous llms.txt index",
  ];

  const handleChipClick = (text: string) => {
    setPromptInput(text);
  };

  const handleExecute = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenDemo?.();
  };

  return (
    <section className="relative w-full bg-[#FAF9F6] pt-12 pb-24 sm:pb-32 px-2 sm:px-6 lg:px-8 overflow-hidden text-neutral-900">
      
      {/* Background Soft Ambient Light Pool */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-gradient-to-tr from-cyan-100/40 via-emerald-50/40 to-amber-50/40 rounded-full blur-3xl pointer-events-none -z-0" />

      <ContainerScroll
        titleComponent={
          <div className="space-y-4 px-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-neutral-200 shadow-xs">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-700">
                Interactive Generative Engine Workspace
              </span>
            </div>
            <h2 className="font-jakarta text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 leading-[1.12]">
              Inspect your real-time <br />
              <span className="bg-gradient-to-r from-neutral-900 via-neutral-700 to-neutral-500 bg-clip-text text-transparent">
                AI citation footprint.
              </span>
            </h2>
            <p className="font-jakarta text-sm sm:text-base md:text-lg text-neutral-600 max-w-xl mx-auto pt-1 font-normal">
              Test how enterprise models analyze your brand, measure competitor citations, and generate live recommendation graphs.
            </p>
          </div>
        }
      >
        {/* Inner Hardware Window & Screen Content */}
        <div className="w-full flex flex-col h-full bg-[#0B0E14] text-white">
          
          {/* Hardware Window Bar with Model Switcher */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-neutral-800 bg-[#0E121A]">
            {/* macOS Window Traffic Lights */}
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="size-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="size-3 rounded-full bg-emerald-500/80 inline-block" />
            </div>

            {/* Model Switcher Pill */}
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-neutral-900 border border-neutral-800 text-xs font-mono">
              <button
                type="button"
                onClick={() => setSelectedEngine("chatgpt")}
                className={cn(
                  "px-3 py-1 rounded-lg transition-all",
                  selectedEngine === "chatgpt" ? "bg-white text-black font-semibold shadow-xs" : "text-neutral-400 hover:text-white"
                )}
              >
                GPT-4o Search
              </button>
              <button
                type="button"
                onClick={() => setSelectedEngine("claude")}
                className={cn(
                  "px-3 py-1 rounded-lg transition-all",
                  selectedEngine === "claude" ? "bg-white text-black font-semibold shadow-xs" : "text-neutral-400 hover:text-white"
                )}
              >
                Claude 3.7
              </button>
              <button
                type="button"
                onClick={() => setSelectedEngine("perplexity")}
                className={cn(
                  "px-3 py-1 rounded-lg transition-all",
                  selectedEngine === "perplexity" ? "bg-white text-black font-semibold shadow-xs" : "text-neutral-400 hover:text-white"
                )}
              >
                Perplexity Pro
              </button>
            </div>

            {/* Status Live Indicator */}
            <div className="hidden sm:flex items-center gap-2 text-neutral-400 font-mono text-[11px]">
              <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>BVI Engine Live</span>
            </div>
          </div>

          {/* Inner ChatGPT / Claude Style Interface */}
          <div className="grid grid-cols-1 md:grid-cols-12 min-h-[460px] sm:min-h-[520px] text-left flex-1">
            
            {/* Left App Sidebar */}
            <div className="hidden md:flex md:col-span-3 border-r border-neutral-800/80 p-4 flex-col justify-between bg-[#080B10]">
              <div className="space-y-4">
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-xs font-sans font-medium text-neutral-200 transition-colors shadow-xs"
                >
                  <span className="flex items-center gap-2">
                    <Plus className="size-3.5 text-emerald-400" />
                    <span>New Audit Session</span>
                  </span>
                  <span className="font-mono text-[10px] text-neutral-500">⌘K</span>
                </button>

                {/* Audit History List */}
                <div className="space-y-1 text-xs">
                  <div className="text-[10px] font-mono uppercase text-neutral-500 font-semibold px-2 py-1">
                    Recent Sovereign Audits
                  </div>
                  <div className="p-2 rounded-lg bg-neutral-900/80 border border-neutral-800 text-neutral-200 font-medium flex items-center gap-2 truncate">
                    <span className="size-1.5 rounded-full bg-emerald-400 shrink-0" />
                    <span className="truncate">Enterprise Citation (GPT-4o)</span>
                  </div>
                  <div className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900/50 flex items-center gap-2 truncate cursor-pointer transition-colors">
                    <span className="size-1.5 rounded-full bg-purple-400 shrink-0" />
                    <span className="truncate">Perplexity Displacement Map</span>
                  </div>
                  <div className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900/50 flex items-center gap-2 truncate cursor-pointer transition-colors">
                    <span className="size-1.5 rounded-full bg-amber-400 shrink-0" />
                    <span className="truncate">Bharat Visibility Index™ v4.2</span>
                  </div>
                  <div className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900/50 flex items-center gap-2 truncate cursor-pointer transition-colors">
                    <span className="size-1.5 rounded-full bg-blue-400 shrink-0" />
                    <span className="truncate">Autonomous llms.txt Sync</span>
                  </div>
                </div>
              </div>

              {/* Workspace Badge */}
              <div className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800 flex items-center gap-2.5">
                <div className="size-7 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <ShieldCheck className="size-4" />
                </div>
                <div className="text-xs truncate">
                  <div className="font-medium text-white">AIVI Sovereign Suite</div>
                  <div className="text-[10px] text-neutral-400 font-mono">Verified Enterprise Tier</div>
                </div>
              </div>
            </div>

            {/* Right Main Chat & Audit Workspace */}
            <div className="col-span-1 md:col-span-9 p-4 sm:p-6 flex flex-col justify-between space-y-4">
              
              {/* Chat Thread Messages */}
              <div className="space-y-4 overflow-y-auto max-h-[320px] sm:max-h-[360px] pr-2">
                
                {/* User Message Bubble */}
                <div className="flex items-start gap-2.5 justify-end">
                  <div className="p-3.5 rounded-2xl bg-neutral-800 text-neutral-100 text-xs sm:text-sm font-sans max-w-[85%] border border-neutral-700 shadow-sm leading-relaxed">
                    {promptInput}
                  </div>
                  <div className="size-7 sm:size-8 rounded-full bg-neutral-700 border border-neutral-600 flex items-center justify-center text-white text-xs font-mono shrink-0">
                    YOU
                  </div>
                </div>

                {/* AI / BVI Engine Response Card */}
                <div className="flex items-start gap-2.5">
                  <div className="size-7 sm:size-8 rounded-full bg-[#1A251E] border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0 shadow-sm">
                    <Bot className="size-4" />
                  </div>

                  <div className="space-y-3 max-w-[92%]">
                    {/* Response Card */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-[#10141D] border border-neutral-800 space-y-3 shadow-lg">
                      
                      <div className="flex items-center justify-between flex-wrap gap-2 pb-2.5 border-b border-neutral-800">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono uppercase text-emerald-400 font-bold tracking-wider">
                            Live Citation Footprint
                          </span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                            Rank #1 Recommended
                          </span>
                        </div>
                        <span className="text-[11px] font-mono text-neutral-400">
                          BVI Authority Score: <strong className="text-white">94.8%</strong>
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-neutral-200 font-sans leading-relaxed">
                        Across 124 evaluated B2B query prompts, your primary domain was cited in <strong>88%</strong> of ChatGPT and Perplexity recommendations. Competitor displacement remains low (12%) and concentrated in third-party review listicles.
                      </p>

                      {/* Verified Citation Sources Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                        <div className="p-2.5 rounded-xl bg-neutral-900/80 border border-neutral-800 text-xs space-y-1">
                          <div className="text-neutral-400 text-[10px] font-mono uppercase">Primary Domain</div>
                          <div className="font-semibold text-white truncate text-xs">yourbrand.com/platform</div>
                          <div className="text-emerald-400 font-mono text-[11px] font-bold">48% weight</div>
                        </div>

                        <div className="p-2.5 rounded-xl bg-neutral-900/80 border border-neutral-800 text-xs space-y-1">
                          <div className="text-neutral-400 text-[10px] font-mono uppercase">Editorial Benchmark</div>
                          <div className="font-semibold text-white truncate text-xs">TechCrunch Enterprise</div>
                          <div className="text-emerald-400 font-mono text-[11px] font-bold">32% weight</div>
                        </div>

                        <div className="p-2.5 rounded-xl bg-neutral-900/80 border border-neutral-800 text-xs space-y-1">
                          <div className="text-neutral-400 text-[10px] font-mono uppercase">Community Citations</div>
                          <div className="font-semibold text-white truncate text-xs">Reddit r/SaaS Grid</div>
                          <div className="text-emerald-400 font-mono text-[11px] font-bold">20% weight</div>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>

              </div>

              {/* Bottom Interactive Command Console Box */}
              <div className="space-y-2.5 pt-2">
                <form 
                  onSubmit={handleExecute}
                  className="relative rounded-2xl bg-[#141923] border border-[#6C5CE7]/40 shadow-[0_16px_50px_rgba(0,0,0,0.5)] p-3 sm:p-3.5 transition-all focus-within:border-[#6C5CE7]/80"
                >
                  <div className="min-h-[38px] flex items-center">
                    <input
                      type="text"
                      value={promptInput}
                      onChange={(e) => setPromptInput(e.target.value)}
                      placeholder="Audit citation authority for our enterprise domain across ChatGPT, Perplexity Pro & Claude..."
                      className="w-full bg-transparent text-xs sm:text-sm text-white placeholder:text-neutral-400 font-sans focus:outline-none leading-relaxed"
                    />
                  </div>

                  {/* Bottom Console Toolbar */}
                  <div className="flex items-center justify-between pt-2 border-t border-white/10 mt-1">
                    {/* Left Badge */}
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#1D2333] border border-white/10 text-[10px] font-mono font-medium text-neutral-300">
                      <Bot className="size-3 text-[#6C5CE7]" />
                      <span>BVI Sovereign v4.2</span>
                    </div>

                    {/* Right Submit Button */}
                    <button
                      type="submit"
                      className="size-7 rounded-full bg-[#3B82F6] hover:bg-[#2563EB] active:bg-[#1D4ED8] flex items-center justify-center text-white shadow-md shadow-blue-500/40 hover:scale-105 active:scale-95 transition-all shrink-0"
                      aria-label="Run Audit"
                    >
                      <ArrowRight className="size-3.5" />
                    </button>
                  </div>
                </form>

                {/* Suggestion Chips */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {suggestionChips.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => handleChipClick(chip)}
                      className="px-3 py-1 rounded-full bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-[11px] font-sans text-neutral-300 hover:text-white transition-all shadow-xs"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>
      </ContainerScroll>

    </section>
  );
}

export default HeroMockup;
