"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Cpu,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  Terminal,
  Mic,
  Search,
  Scale,
  Play,
  RotateCcw
} from "lucide-react";

interface HeroEditorialStudioProps {
  onOpenDemo: () => void;
}

export function HeroEditorialStudio({ onOpenDemo }: HeroEditorialStudioProps) {
  const [activeAgent, setActiveAgent] = useState<number>(0);
  const [targetUrl, setTargetUrl] = useState("https://myapp-production.in");
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [copiedFix, setCopiedFix] = useState(false);

  const agents = [
    {
      id: "cybersecurity",
      label: "01. Cybersecurity DAST",
      icon: ShieldCheck,
      product: "Hack My Website",
      tagline: "Automate 200+ vulnerability checks & instant Cursor remediation",
      color: "border-amber-500/30 text-amber-900 bg-amber-50/70",
    },
    {
      id: "campus-os",
      label: "02. Indic Voice Mock AI",
      icon: Mic,
      product: "AIVI Campus OS",
      tagline: "Vernacular mock interviews in Hindi & Hinglish powered by Sarvam AI",
      color: "border-orange-500/30 text-orange-900 bg-orange-50/70",
    },
    {
      id: "rankmind",
      label: "03. GEO Search Visibility",
      icon: Search,
      product: "RankMind AI",
      tagline: "Multi-LLM citation tracking across ChatGPT, Claude & Perplexity",
      color: "border-teal-500/30 text-teal-900 bg-teal-50/70",
    },
    {
      id: "nyaya-draft",
      label: "04. Statutory Drafter",
      icon: Scale,
      product: "NYAYA-DRAFT",
      tagline: "BNS / BNSS legal pleading generator formatted for High Courts",
      color: "border-stone-500/30 text-stone-900 bg-stone-100/70",
    },
  ];

  const handleRunAudit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsScanning(true);
    setScanComplete(false);
    setTimeout(() => {
      setIsScanning(false);
      setScanComplete(true);
    }, 1200);
  };

  const handleCopyPrompt = () => {
    setCopiedFix(true);
    setTimeout(() => setCopiedFix(false), 2000);
  };

  const currentAgent = agents[activeAgent];

  return (
    <section id="studio" className="relative pt-16 pb-20 sm:pt-24 sm:pb-28 editorial-paper border-b border-[#E7E5DC] overflow-hidden">
      
      {/* Background Soft Glow Aura */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-amber-100/40 via-orange-50/20 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Editorial Headline Block */}
        <div className="max-w-4xl mx-auto text-center space-y-6">
          
          {/* Sequence Capsule Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DDD5] text-xs font-mono font-semibold text-[#635F58] shadow-2xs">
            <span className="size-2 rounded-full bg-accent-500 animate-pulse" />
            <span>SOVEREIGN BHARAT AI OPERATING SYSTEM</span>
          </div>

          {/* Sequence Serif Display H1 */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif text-[#141312] font-normal leading-[1.08] tracking-tight">
            The sovereign AI operating system for{" "}
            <span className="italic font-serif underline decoration-accent-500/40 underline-offset-8">
              mission-critical workflows.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-[#57534E] max-w-2xl mx-auto font-normal leading-relaxed">
            AIVI unifies 200+ automated cybersecurity checks, Sarvam Indic speech intelligence, and multi-LLM citation visibility onto a single verifiable canvas.
          </p>

          {/* Top CTA Row */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={onOpenDemo}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#1A1918] hover:bg-[#2D2B28] text-white text-xs sm:text-sm font-bold transition-all shadow-md hover:scale-105"
            >
              <span>Explore Interactive Studio</span>
              <ArrowRight className="size-4" />
            </button>
            <a
              href="#platforms"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#F7F5EE] text-[#2D2B28] text-xs sm:text-sm font-semibold transition-colors border border-[#E2DDD5] shadow-2xs"
            >
              <span>View All 5 Flagships</span>
            </a>
          </div>

        </div>

        {/* ============================================================ */}
        {/* THE FUSION STUDIO: Sequence Agent Pills + Bookmarkify Scanner */}
        {/* ============================================================ */}
        <div className="rounded-3xl bg-white border border-[#E5E2D8] shadow-editorial p-6 sm:p-10 space-y-8 max-w-6xl mx-auto text-left">
          
          {/* Top Agent Selector Tabs (Sequence Style) */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#807B72] flex items-center justify-between">
              <span>SELECT ACTIVE AGENT WORKFLOW</span>
              <span className="text-[11px] text-emerald-600 font-mono font-semibold flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-emerald-500 animate-ping" />
                Live Sandbox Environment
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              {agents.map((agent, idx) => {
                const Icon = agent.icon;
                const isActive = activeAgent === idx;
                return (
                  <button
                    key={agent.id}
                    onClick={() => {
                      setActiveAgent(idx);
                      setScanComplete(false);
                    }}
                    className={`p-3.5 rounded-2xl border text-left transition-all ${
                      isActive
                        ? "bg-[#F7F5EE] border-[#1A1918] text-[#1A1918] shadow-xs"
                        : "bg-white border-[#E7E5DC] text-[#57534E] hover:border-[#D8D4C8] hover:bg-[#FAFAF7]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold">
                        {agent.label}
                      </span>
                      <Icon className={`size-4 ${isActive ? "text-accent-500" : "text-[#A39E94]"}`} />
                    </div>
                    <div className="text-sm font-bold text-[#1A1918] mt-1 truncate">
                      {agent.product}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Split Interactive Cockpit */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4 border-t border-[#EFECE4] items-center">
            
            {/* Left Cockpit Column: Interactive Input & Trigger */}
            <div className="lg:col-span-5 space-y-5">
              
              <div className="space-y-1.5">
                <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-bold bg-[#F4F4EE] text-[#45423D] border border-[#E2DDD5]">
                  {currentAgent.product} Sandbox
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#141312]">
                  {currentAgent.tagline}
                </h3>
              </div>

              {/* Dynamic Input Simulator Form */}
              {activeAgent === 0 && (
                <form onSubmit={handleRunAudit} className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-[#635F58] font-bold">
                      Target Production Domain:
                    </label>
                    <input
                      type="url"
                      required
                      value={targetUrl}
                      onChange={(e) => setTargetUrl(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-[#D8D4C8] bg-[#FAFAF7] text-xs font-mono text-[#1A1918] focus:border-[#1A1918] focus:bg-white outline-hidden transition-all"
                      placeholder="https://yourdomain.com"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isScanning}
                    className="w-full py-3 px-4 rounded-xl bg-[#1A1918] hover:bg-[#2D2B28] text-white text-xs font-mono font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                  >
                    {isScanning ? (
                      <>
                        <Sparkles className="size-4 animate-spin text-accent-400" />
                        <span>Evaluating 200+ DAST Security Vectors...</span>
                      </>
                    ) : (
                      <>
                        <Play className="size-3.5 fill-white" />
                        <span>Run Instant Launch Score Audit</span>
                      </>
                    )}
                  </button>
                </form>
              )}

              {activeAgent === 1 && (
                <div className="p-4 rounded-2xl bg-[#FAFAF7] border border-[#E7E5DC] space-y-3 font-mono text-xs">
                  <div className="text-[#635F58] font-bold">// Campus OS Voice Simulator</div>
                  <div className="p-3 rounded-xl bg-white border border-[#E2DDD5] flex items-center gap-3">
                    <span className="size-3 rounded-full bg-emerald-500 animate-ping" />
                    <div>
                      <div className="text-[#141312] font-bold">Hindi &amp; Hinglish Mock Engine Active</div>
                      <div className="text-[10px] text-[#807B72]">Sarvam AI real-time 180ms synthesis</div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setIsScanning(true);
                      setTimeout(() => {
                        setIsScanning(false);
                        setScanComplete(true);
                      }, 1000);
                    }}
                    className="w-full py-2.5 rounded-xl bg-[#1A1918] text-white text-xs font-bold"
                  >
                    Trigger 60s Student Voice Mock Run
                  </button>
                </div>
              )}

              {activeAgent === 2 && (
                <div className="p-4 rounded-2xl bg-[#FAFAF7] border border-[#E7E5DC] space-y-3 font-mono text-xs">
                  <div className="text-[#635F58] font-bold">// RankMind GEO Search Query</div>
                  <div className="p-2.5 rounded-xl bg-white border border-[#E2DDD5] text-stone-700">
                    &quot;Best sovereign hospital management software in Uttar Pradesh&quot;
                  </div>
                  <button
                    onClick={() => {
                      setIsScanning(true);
                      setTimeout(() => {
                        setIsScanning(false);
                        setScanComplete(true);
                      }, 1000);
                    }}
                    className="w-full py-2.5 rounded-xl bg-[#1A1918] text-white text-xs font-bold"
                  >
                    Audit AI Search Share-of-Voice
                  </button>
                </div>
              )}

              {activeAgent === 3 && (
                <div className="p-4 rounded-2xl bg-[#FAFAF7] border border-[#E7E5DC] space-y-3 font-mono text-xs">
                  <div className="text-[#635F58] font-bold">// NYAYA-DRAFT Statutory Drafter</div>
                  <div className="p-2.5 rounded-xl bg-white border border-[#E2DDD5] text-stone-700">
                    Statute: Bharatiya Nyaya Sanhita (BNS) Section 106(1)
                  </div>
                  <button
                    onClick={() => {
                      setIsScanning(true);
                      setTimeout(() => {
                        setIsScanning(false);
                        setScanComplete(true);
                      }, 1000);
                    }}
                    className="w-full py-2.5 rounded-xl bg-[#1A1918] text-white text-xs font-bold"
                  >
                    Generate High Court Bail Petition
                  </button>
                </div>
              )}

              <div className="text-[11px] font-mono text-[#807B72] flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-emerald-600" />
                <span>Zero foreign cloud data egress · DPIIT &amp; ABDM Compliant</span>
              </div>

            </div>

            {/* Right Cockpit Column: Real-Time Telemetry & Remediation Output */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-[#141312] border border-[#2D2B28] p-5 sm:p-6 text-white space-y-5 shadow-xl">
                
                {/* Telemetry Status Bar */}
                <div className="flex items-center justify-between pb-3 border-b border-[#2D2B28] text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-stone-300 font-bold">AIVI DIAGNOSTIC RUNNER</span>
                  </div>
                  <span className="text-stone-400">Status: {isScanning ? "Processing..." : "Ready"}</span>
                </div>

                {/* Score & Check Results */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl bg-[#1A1918] border border-[#2D2B28]">
                    <div className="text-[10px] font-mono text-stone-400">Launch Score</div>
                    <div className="text-xl sm:text-2xl font-bold font-mono text-emerald-400">
                      {scanComplete ? "94 / 100" : "92 / 100"}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#1A1918] border border-[#2D2B28]">
                    <div className="text-[10px] font-mono text-stone-400">Checks Evaluated</div>
                    <div className="text-xl sm:text-2xl font-bold font-mono text-white">
                      200+ Audits
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#1A1918] border border-[#2D2B28] col-span-2 sm:col-span-1">
                    <div className="text-[10px] font-mono text-stone-400">Remediation Speed</div>
                    <div className="text-xl sm:text-2xl font-bold font-mono text-orange-400">
                      1-Click
                    </div>
                  </div>
                </div>

                {/* Live Diagnostic Breakdown */}
                <div className="space-y-2 text-xs font-mono">
                  <div className="flex items-center justify-between text-stone-400">
                    <span>// Verified Security &amp; Workflow Checklist</span>
                    <span className="text-emerald-400">100% Deterministic</span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="p-2.5 rounded-lg bg-[#1A1918] border border-[#2D2B28] flex items-center justify-between">
                      <span className="flex items-center gap-2 text-stone-200">
                        <CheckCircle2 className="size-3.5 text-emerald-400" />
                        <span>SSL TLSv1.3 &amp; HSTS Preload Compliance</span>
                      </span>
                      <span className="text-emerald-400 text-[10px]">Passed</span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-[#1A1918] border border-[#2D2B28] flex items-center justify-between">
                      <span className="flex items-center gap-2 text-stone-200">
                        <CheckCircle2 className="size-3.5 text-emerald-400" />
                        <span>Content-Security-Policy &amp; CORS Isolation</span>
                      </span>
                      <span className="text-emerald-400 text-[10px]">Hardened</span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-[#1A1918] border border-[#2D2B28] flex items-center justify-between">
                      <span className="flex items-center gap-2 text-stone-200">
                        <CheckCircle2 className="size-3.5 text-emerald-400" />
                        <span>Sarvam Indic Vernacular Tone &amp; Fluency</span>
                      </span>
                      <span className="text-emerald-400 text-[10px]">98.4% Match</span>
                    </div>
                  </div>
                </div>

                {/* 1-Click Remediation Code Block */}
                <div className="p-3.5 rounded-xl bg-black border border-[#2D2B28] space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono text-stone-400">
                    <span>// 1-Click Cursor &amp; Claude Code Fix Prompt</span>
                    <button
                      onClick={handleCopyPrompt}
                      className="text-white hover:text-accent-400 flex items-center gap-1 font-bold"
                    >
                      {copiedFix ? <Check className="size-3 text-emerald-400" /> : <Copy className="size-3" />}
                      <span>{copiedFix ? "Copied Fix Prompt!" : "Copy Fix Prompt"}</span>
                    </button>
                  </div>
                  <code className="block text-[11px] font-mono text-emerald-300 overflow-x-auto truncate">
                    npx @aivi/remediate --target {targetUrl} --fix=hsts,csp,cors --env=prod
                  </code>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
