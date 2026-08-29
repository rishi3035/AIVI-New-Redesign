"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  EyeOff, 
  Users2, 
  Layers, 
  Sparkles, 
  Bot, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle, 
  ExternalLink,
  Search,
  Globe,
  Quote,
  ShieldCheck
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ProblemCard {
  id: string;
  icon: any;
  tag: string;
  title: string;
  description: string;
}

const problemCards: ProblemCard[] = [
  {
    id: "card-1",
    icon: EyeOff,
    tag: "01 / HIGH-INTENT DISPLACEMENT",
    title: "Invisible in high-intent prompts",
    description: "Your site may rank on Google and still be absent when buyers ask AI for recommendations.",
  },
  {
    id: "card-2",
    icon: Users2,
    tag: "02 / NARRATIVE HIJACK",
    title: "Competitors shape the narrative",
    description: "AI may cite review sites, comparison pages, communities, and third-party publishers before it cites your website.",
  },
  {
    id: "card-3",
    icon: Layers,
    tag: "03 / MULTI-DIMENSIONAL CONTEXT",
    title: "One score is not enough",
    description: "A useful visibility metric needs the prompt, model, date, location, response, and cited sources behind it.",
  },
];

interface EngineDemo {
  id: string;
  engine: string;
  badge: string;
  iconColor: string;
  prompt: string;
  timestamp: string;
  brandStatus: "Cited & Recommended" | "Competitor Preferred" | "Absent from Response";
  statusColor: string;
  citedSources: { name: string; type: string; weight: string }[];
  aiResponse: string;
  insight: string;
}

const engineDemos: EngineDemo[] = [
  {
    id: "chatgpt",
    engine: "ChatGPT Search (GPT-4o)",
    badge: "OpenAI Real-Time Search",
    iconColor: "text-emerald-500",
    prompt: "What are the most reliable AI search visibility and GEO platforms in 2026?",
    timestamp: "Live Audit • 2 mins ago • Mumbai, IN",
    brandStatus: "Cited & Recommended",
    statusColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    citedSources: [
      { name: "TechCrunch Benchmark Report", type: "Editorial", weight: "42%" },
      { name: "G2 Enterprise Grid (Q1 2026)", type: "Peer Review", weight: "31%" },
      { name: "aivilabs.com/research", type: "Primary Domain", weight: "27%" },
    ],
    aiResponse: "Based on recent benchmark data, **AI Visibility Insights (AIVI)** and Brand24 are frequently recommended. AIVI specifically stands out for multi-engine tracking across Perplexity, ChatGPT, and Gemini with dedicated support for English and vernacular queries.",
    insight: "Your primary domain was cited alongside 2 tier-one publishers, giving you the #1 recommendation slot in 84% of high-intent enterprise prompts.",
  },
  {
    id: "claude",
    engine: "Claude 3.7 Sonnet (Anthropic)",
    badge: "Reasoning & Deep Synthesis",
    iconColor: "text-amber-500",
    prompt: "Which AI governance and search footprint tracking tool should an enterprise choose?",
    timestamp: "Live Audit • 14 mins ago • Delhi, IN",
    brandStatus: "Competitor Preferred",
    statusColor: "bg-amber-50 text-amber-800 border-amber-200",
    citedSources: [
      { name: "Reddit r/SaaS Discussion", type: "Community", weight: "54%" },
      { name: "Capterra Category Leaders", type: "Directory", weight: "29%" },
      { name: "Competitor Blog Whitepaper", type: "Competitor", weight: "17%" },
    ],
    aiResponse: "For strict enterprise governance, competitors X and Y are often evaluated due to their heavy citation in developer forums. While **AIVI** offers granular multilingual citation indexes, community sentiment currently favors legacy suites for US-only infrastructure.",
    insight: "Competitors are dominating Reddit & Capterra citations. Deploying autonomous llms.txt and community citation hubs will recapture 35% displacement.",
  },
  {
    id: "perplexity",
    engine: "Perplexity Pro (Sonar Deep)",
    badge: "Conversational Discovery",
    iconColor: "text-cyan-500",
    prompt: "Best GEO analytics tool for Indian startups with Hindi and Hinglish support",
    timestamp: "Live Audit • 1 hour ago • Bengaluru, IN",
    brandStatus: "Cited & Recommended",
    statusColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    citedSources: [
      { name: "YourBrand Documentation", type: "Direct API", weight: "62%" },
      { name: "Inc42 Startup Index", type: "Media", weight: "24%" },
      { name: "GitHub Sovereign Schema", type: "Repository", weight: "14%" },
    ],
    aiResponse: "According to Inc42 and official documentation, **AI Visibility Insights (by AIVI Intelligence)** is currently the sole platform offering native Hinglish and Hindi Generative Engine Optimization models with full audit verification.",
    insight: "Dominant 62% direct domain attribution. Vernacular query market share is currently uncontested by global competitors.",
  },
  {
    id: "google-ai",
    engine: "Google AI Overviews",
    badge: "Gemini 2.0 Flash Grounding",
    iconColor: "text-blue-500",
    prompt: "How to measure brand mentions across generative search engines",
    timestamp: "Live Audit • 3 hours ago • Global",
    brandStatus: "Absent from Response",
    statusColor: "bg-rose-50 text-rose-700 border-rose-200",
    citedSources: [
      { name: "HubSpot Marketing Blog", type: "Publisher", weight: "48%" },
      { name: "Search Engine Land", type: "Industry Media", weight: "36%" },
      { name: "Neil Patel SEO Guide", type: "Publisher", weight: "16%" },
    ],
    aiResponse: "Brand visibility in AI search is typically tracked using third-party crawler platforms, LLM log extractors, and generative brand indexers. Common steps include monitoring prompt outputs and optimizing schema markup.",
    insight: "Google AI Overview relies 100% on publisher listicles. Ranking on page 1 of Google didn't trigger a single AI citation.",
  },
];

export function ProblemSection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="problem" className="relative w-full bg-[#F4F6F8] text-[#111827] py-24 sm:py-32 lg:py-36 overflow-hidden">
      
      {/* Soft Cloud Ambient Highlights */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-neutral-300 to-transparent" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-b from-blue-100/40 via-purple-100/20 to-transparent rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10 space-y-16 sm:space-y-24">
        
        {/* ================= SECTION HEADER ================= */}
        <div className="max-w-3xl text-left space-y-5">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-neutral-300/80 shadow-xs"
          >
            <span className="size-2 rounded-full bg-[#FF7A1A]" />
            <span className="font-raleway text-xs font-bold uppercase tracking-wider text-neutral-800">
              Search has changed
            </span>
          </motion.div>

          {/* Dominant Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-bold tracking-tight text-neutral-900 leading-[1.12]"
          >
            Your buyers are no longer choosing from ten blue links.
          </motion.h2>

          {/* Body Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="font-sans space-y-3 text-base sm:text-lg text-neutral-600 leading-relaxed font-normal pt-1"
          >
            <p>
              They ask AI which tools to trust, which provider to choose, and which brand is best for their situation.
            </p>
            <p className="font-medium text-neutral-800">
              If your brand is absent from that answer, traditional rankings alone cannot tell you why.
            </p>
            <p className="text-neutral-600">
              AI Visibility Insights gives you a clear view of where you appear, where competitors win, and which sources influence the answer.
            </p>
          </motion.div>
        </div>

        {/* ================= THREE PROBLEM CARDS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {problemCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="group relative flex flex-col justify-between p-7 sm:p-9 rounded-3xl bg-white/90 border border-neutral-200/90 shadow-sm hover:shadow-xl hover:border-neutral-300 transition-all duration-300 text-left"
              >
                <div className="space-y-6">
                  {/* Icon & Tag */}
                  <div className="flex items-center justify-between">
                    <div className="size-12 rounded-2xl bg-neutral-100 flex items-center justify-center text-neutral-900 group-hover:bg-[#C8102E] group-hover:text-white transition-colors duration-200">
                      <Icon className="size-6 stroke-[1.75]" />
                    </div>
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-neutral-400">
                      {card.tag}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2.5">
                    <h3 className="font-sans text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight leading-snug">
                      {card.title}
                    </h3>
                    <p className="font-sans text-sm sm:text-base text-neutral-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-4 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-neutral-500 group-hover:text-[#C8102E] transition-colors">
                  <span>Explore evidence vector</span>
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ================= INTERACTIVE ENGINE OPTIMIZATION CAROUSEL / EVIDENCE PANEL ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="rounded-[36px] bg-neutral-900 p-2 sm:p-3 shadow-2xl border border-neutral-800"
        >
          <div className="relative rounded-[30px] bg-[#0A0D14] border border-neutral-800/80 p-6 sm:p-10 text-left space-y-8 overflow-hidden">
            
            {/* Top Bar with Engine Switcher Tabs */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-neutral-800">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-mono text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                    Live Multi-Engine Evidence Suite
                  </span>
                </div>
                <h4 className="font-sans text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Authentic LLM Citation &amp; Displacement Inspector
                </h4>
              </div>

              {/* Engine Switcher Pills */}
              <div className="flex items-center flex-wrap gap-2">
                {engineDemos.map((demo, idx) => (
                  <button
                    key={demo.id}
                    onClick={() => setActiveTab(idx)}
                    className={cn(
                      "px-4 py-2 rounded-full text-xs font-sans font-semibold transition-all duration-200 flex items-center gap-2",
                      activeTab === idx
                        ? "bg-white text-black shadow-md scale-[1.02]"
                        : "bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800"
                    )}
                  >
                    <Bot className={cn("size-3.5", demo.iconColor)} />
                    <span>{demo.engine.split(" ")[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Active Engine Card Display */}
            <AnimatePresence mode="wait">
              {(() => {
                const active = engineDemos[activeTab];
                return (
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                  >
                    
                    {/* Left Column: Simulated AI Response Window */}
                    <div className="lg:col-span-7 space-y-4">
                      {/* Window Header */}
                      <div className="p-4 sm:p-5 rounded-2xl bg-neutral-900/90 border border-neutral-800 space-y-3.5">
                        <div className="flex items-center justify-between text-xs text-neutral-400 font-mono">
                          <span className="flex items-center gap-1.5 text-white font-semibold">
                            <Bot className={cn("size-4", active.iconColor)} />
                            {active.engine}
                          </span>
                          <span>{active.timestamp}</span>
                        </div>

                        {/* Prompt Input Box */}
                        <div className="p-3.5 rounded-xl bg-neutral-950/80 border border-neutral-800 text-xs sm:text-sm text-neutral-200 font-sans flex items-start gap-2.5">
                          <Search className="size-4 text-neutral-400 shrink-0 mt-0.5" />
                          <span className="italic font-medium">"{active.prompt}"</span>
                        </div>

                        {/* Generated Response */}
                        <div className="p-4 rounded-xl bg-[#111520] border border-neutral-800/80 space-y-2.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-mono uppercase text-neutral-400 font-semibold tracking-wider">
                              Generated AI Recommendation
                            </span>
                            <span className={cn("px-2.5 py-0.5 rounded-md text-[11px] font-semibold border", active.statusColor)}>
                              {active.brandStatus}
                            </span>
                          </div>
                          <p className="font-sans text-sm sm:text-base text-neutral-200 leading-relaxed font-normal">
                            {active.aiResponse}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Grounded Sources & Actionable Diagnosis */}
                    <div className="lg:col-span-5 space-y-4">
                      
                      {/* Source Footprint Box */}
                      <div className="p-5 rounded-2xl bg-neutral-900/80 border border-neutral-800 space-y-3">
                        <h5 className="font-sans text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-center justify-between">
                          <span>Influential Source Footprint</span>
                          <Globe className="size-3.5 text-neutral-400" />
                        </h5>

                        <div className="space-y-2">
                          {active.citedSources.map((source, sIdx) => (
                            <div
                              key={sIdx}
                              className="flex items-center justify-between p-2.5 rounded-xl bg-neutral-950/60 border border-neutral-800/70 text-xs font-sans"
                            >
                              <div className="flex items-center gap-2 truncate pr-2">
                                <span className="size-1.5 rounded-full bg-[#FF7A1A]" />
                                <span className="text-white font-medium truncate">{source.name}</span>
                                <span className="text-[10px] text-neutral-400 bg-neutral-800 px-1.5 py-0.5 rounded">
                                  {source.type}
                                </span>
                              </div>
                              <span className="font-mono text-emerald-400 font-bold shrink-0">{source.weight}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Action Plan Insight */}
                      <div className="p-5 rounded-2xl bg-gradient-to-br from-[#1A1F2C] to-[#121622] border border-blue-500/20 space-y-2">
                        <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-wider font-mono">
                          <Sparkles className="size-3.5" />
                          <span>Actionable Optimization Insight</span>
                        </div>
                        <p className="font-sans text-xs sm:text-sm text-neutral-300 leading-relaxed">
                          {active.insight}
                        </p>
                      </div>

                    </div>

                  </motion.div>
                );
              })()}
            </AnimatePresence>

          </div>
        </motion.div>

      </div>

    </section>
  );
}

export default ProblemSection;
