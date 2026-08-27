"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Cpu,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Lock,
  ChevronRight,
  Star,
  Activity,
  Mic,
  Search,
  Scale,
  Terminal,
  Zap,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { DemoModal } from "@/components/demo-modal";
import { PRODUCTS_CATALOG, SERVICES_LIST, TESTIMONIALS_LIST, FAQS_LIST, COMPANY_DETAILS } from "@/lib/data";

export default function SequenceFlagshipHomePage() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [activeHeroCard, setActiveHeroCard] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleOpenDemo = (prodName?: string) => {
    setSelectedProduct(prodName || "");
    setDemoModalOpen(true);
  };

  const heroAgents = [
    {
      id: 0,
      title: "Cybersecurity DAST Agent",
      product: "Hack My Website",
      badge: "200+ Checks Evaluated",
      summary: "Autonomous DAST engine executing OWASP ZAP, Nuclei, and Semgrep to generate 1-click Cursor & Claude Code fixes.",
      status: "94/100 Launch Score",
      icon: ShieldCheck,
      color: "from-amber-50 to-orange-50",
    },
    {
      id: 1,
      title: "Indic Voice AI Agent",
      product: "AIVI Campus OS",
      badge: "Sarvam AI Native",
      summary: "Vernacular mock interview coaching in Hindi & Hinglish with 180ms conversational latency for Tier-2/3 engineers.",
      status: "10,000+ Students",
      icon: Mic,
      color: "from-blue-50 to-indigo-50",
    },
    {
      id: 2,
      title: "Generative Search Agent",
      product: "RankMind AI",
      badge: "GEO Visibility",
      summary: "Multi-LLM citation footprint tracking across ChatGPT Search, Perplexity, and Gemini with Canonical AVS-1 scoring.",
      status: "4 LLMs Tracked",
      icon: Search,
      color: "from-emerald-50 to-teal-50",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#1A1918] font-sans antialiased selection:bg-[#1A1918] selection:text-white">
      {/* 1. Sticky Ivory Navbar */}
      <Navbar onOpenDemo={handleOpenDemo} />

      <main>
        {/* ============================================================ */}
        {/* 2. Sequence HQ Editorial Hero Section */}
        {/* ============================================================ */}
        <section className="pt-16 pb-20 sm:pt-24 sm:pb-28 border-b border-[#E5E2D8] overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            
            {/* Top Tag & Main Editorial Serif Headline */}
            <div className="max-w-4xl space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E2DDD5] text-xs font-mono text-[#57534E] shadow-2xs">
                <span className="size-2 rounded-full bg-accent-500 animate-pulse" />
                <span className="font-bold text-[#141312]">SOVEREIGN BHARAT AI</span>
                <span className="text-[#807B72]">· DPIIT DIPP162791</span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-normal text-[#141312] tracking-tight leading-[1.08]">
                Domain-specific autonomous <br />
                <span className="italic font-serif text-accent-600">intelligence for Indian enterprise.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-2xl font-normal">
                AIVI Intelligence builds vertical AI operating systems tailored for cybersecurity, career intelligence, healthcare, and statutory legal workflows across Bharat.
              </p>

              {/* Action Cluster */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => handleOpenDemo()}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#141312] hover:bg-[#2B2926] text-white text-xs sm:text-sm font-bold transition-all shadow-md hover:scale-105 active:scale-95"
                >
                  <span>Request Enterprise Sandbox</span>
                  <ArrowRight className="size-4" />
                </button>

                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#F2EFE8] text-[#141312] text-xs sm:text-sm font-semibold transition-colors border border-[#E5E2D8] shadow-2xs"
                >
                  <span>Explore Services</span>
                  <ChevronRight className="size-4 text-[#807B72]" />
                </Link>
              </div>
            </div>

            {/* 3-Card Floating Agent Selector (Sequence HQ 1:1) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 text-left">
              {heroAgents.map((agent) => {
                const Icon = agent.icon;
                const isSelected = activeHeroCard === agent.id;
                return (
                  <div
                    key={agent.id}
                    onClick={() => setActiveHeroCard(agent.id)}
                    className={`editorial-card rounded-3xl p-7 flex flex-col justify-between space-y-6 cursor-pointer transition-all ${
                      isSelected
                        ? "border-accent-500 shadow-editorial ring-2 ring-accent-500/20 bg-white"
                        : "hover:border-[#CFC9BC] bg-white/70"
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-1 rounded-full bg-[#FAF9F5] border border-[#E5E2D8] text-[10px] font-mono font-bold text-[#45423D]">
                          {agent.badge}
                        </span>
                        <div className="size-8 rounded-full bg-stone-100 flex items-center justify-center text-[#141312]">
                          <Icon className="size-4 text-accent-600" />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <h3 className="text-lg font-bold text-[#141312]">
                          {agent.title}
                        </h3>
                        <p className="text-xs font-mono text-accent-600">
                          {agent.product}
                        </p>
                      </div>

                      <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                        {agent.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#EFECE4] flex items-center justify-between text-xs font-mono">
                      <span className="text-emerald-700 font-bold flex items-center gap-1">
                        <CheckCircle2 className="size-3.5" />
                        {agent.status}
                      </span>
                      <span className="text-accent-600 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        <span>Launch</span>
                        <ArrowUpRight className="size-3.5" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* ============================================================ */}
        {/* 3. Sequence Warm Paper Trust Strip */}
        {/* ============================================================ */}
        <section className="py-8 bg-[#FAF9F5] border-b border-[#E5E2D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
            <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#807B72] shrink-0">
              NATIONAL PARTNERS &amp; STATUTORY ACCREDITATIONS:
            </p>

            <div className="flex items-center flex-wrap gap-6 justify-around flex-1 text-xs font-mono text-[#45423D]">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-accent-500" />
                <span className="font-bold text-[#141312]">NVIDIA Inception</span>
                <span className="text-[#807B72]">(Compute Partner)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-accent-500" />
                <span className="font-bold text-[#141312]">Sarvam AI</span>
                <span className="text-[#807B72]">(Indic Voice Models)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-accent-500" />
                <span className="font-bold text-[#141312]">DPIIT Startup India</span>
                <span className="text-[#807B72]">(DIPP162791)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-accent-500" />
                <span className="font-bold text-[#141312]">Ayushman Bharat</span>
                <span className="text-[#807B72]">(ABDM M1-M3)</span>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 4. Products Bento Feature Suite */}
        {/* ============================================================ */}
        <section className="py-20 sm:py-28 bg-[#FAFAF7] border-b border-[#E5E2D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-left">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2DDD5] text-xs font-mono font-semibold text-[#57534E]">
                  <span className="size-2 rounded-full bg-accent-500" />
                  <span>AUTONOMOUS PRODUCT FLEET</span>
                </div>
                <h2 className="text-3xl sm:text-5xl font-serif font-normal text-[#141312] tracking-tight">
                  High-velocity products for <br />
                  <span className="italic font-serif">mission-critical operations.</span>
                </h2>
              </div>

              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#141312] hover:text-accent-600 transition-colors"
              >
                <span>View Complete Product Catalog</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PRODUCTS_CATALOG.slice(0, 5).map((p) => (
                <div
                  key={p.id}
                  className="editorial-card rounded-3xl p-7 flex flex-col justify-between space-y-6 group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-[#FAF9F5] border border-[#E2DDD5] text-[10px] font-mono font-bold text-[#45423D]">
                        {p.stageLabel}
                      </span>
                      <span className="text-xs font-mono text-[#807B72]">
                        {p.category}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-xl font-bold text-[#141312] group-hover:text-accent-600 transition-colors">
                        {p.name}
                      </h3>
                      <p className="text-xs font-mono text-[#635F58]">
                        {p.headline}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed line-clamp-3">
                      {p.description}
                    </p>

                    <ul className="space-y-2 pt-2 border-t border-[#EFECE4] text-xs font-mono text-[#45423D]">
                      {p.features.slice(0, 2).map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                          <span className="truncate">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#EFECE4] flex items-center justify-between">
                    <button
                      onClick={() => handleOpenDemo(p.name)}
                      className="text-xs font-mono font-bold text-[#141312] group-hover:text-accent-600 flex items-center gap-1 transition-colors"
                    >
                      <span>Request Sandbox</span>
                      <ArrowUpRight className="size-3.5" />
                    </button>

                    <span className="text-[11px] font-mono text-[#807B72]">
                      {p.metrics[0]?.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ============================================================ */}
        {/* 5. Services Overview Strip */}
        {/* ============================================================ */}
        <section className="py-20 sm:py-28 bg-[#FAF9F5] border-b border-[#E5E2D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-left">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2DDD5] text-xs font-mono font-semibold text-[#57534E]">
                  <span className="size-2 rounded-full bg-accent-500" />
                  <span>ENTERPRISE ENGINEERING SERVICES</span>
                </div>
                <h2 className="text-3xl sm:text-5xl font-serif font-normal text-[#141312] tracking-tight">
                  Custom AI integration <br />
                  <span className="italic font-serif">backed by SLAs and pilots.</span>
                </h2>
              </div>

              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#141312] hover:text-accent-600 transition-colors"
              >
                <span>Explore All 5 Services</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SERVICES_LIST.slice(0, 3).map((s) => (
                <div
                  key={s.id}
                  className="editorial-card rounded-3xl p-7 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <span className="px-3 py-1 rounded-full bg-white border border-[#E2DDD5] text-[10px] font-mono font-bold text-accent-700">
                      {s.badge}
                    </span>

                    <h3 className="text-xl font-bold text-[#141312]">
                      {s.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                      {s.tagline}
                    </p>

                    <div className="p-3 rounded-xl bg-[#FAF9F5] border border-[#E2DDD5] text-xs font-mono text-[#57534E]">
                      <strong>Ideal for:</strong> {s.idealFor}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#EFECE4] flex items-center justify-between text-xs font-mono">
                    <span className="text-[#807B72]">Timeline: {s.timeline}</span>
                    <Link
                      href="/services"
                      className="font-bold text-[#141312] hover:text-accent-600 flex items-center gap-1"
                    >
                      <span>Details</span>
                      <ArrowRight className="size-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ============================================================ */}
        {/* 6. Why AIVI Sovereign Benchmark Matrix */}
        {/* ============================================================ */}
        <section className="py-20 sm:py-28 bg-[#FAFAF7] border-b border-[#E5E2D8]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            
            <div className="text-center space-y-3">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#807B72]">
                SOVEREIGN BENCHMARK MATRIX
              </div>
              <h2 className="text-3xl sm:text-5xl font-serif font-normal text-[#141312] tracking-tight">
                Why sovereign architecture <br />
                <span className="italic font-serif">matters for Indian enterprise.</span>
              </h2>
            </div>

            <div className="rounded-3xl bg-white border border-[#E5E2D8] shadow-editorial overflow-hidden text-left">
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm">
                  <thead className="bg-[#FAF9F5] border-b border-[#E5E2D8] font-mono text-xs uppercase text-[#635F58]">
                    <tr>
                      <th className="p-4 sm:p-5 font-bold">Capability</th>
                      <th className="p-4 sm:p-5 font-semibold text-stone-500">Generic Foreign Cloud AI</th>
                      <th className="p-4 sm:p-5 font-bold text-[#141312] bg-amber-50/60">AIVI Sovereign Architecture</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFECE4]">
                    <tr>
                      <td className="p-4 sm:p-5 font-bold text-[#141312]">Data Residency</td>
                      <td className="p-4 sm:p-5 text-[#807B72]">Data egresses to overseas hyperscalers</td>
                      <td className="p-4 sm:p-5 font-medium bg-amber-50/30 text-emerald-800">
                        Strict Indian sovereign datacenter hosting (AES-256)
                      </td>
                    </tr>
                    <tr>
                      <td className="p-4 sm:p-5 font-bold text-[#141312]">Remediation Workflow</td>
                      <td className="p-4 sm:p-5 text-[#807B72]">Generic text advice requiring manual coding</td>
                      <td className="p-4 sm:p-5 font-medium bg-amber-50/30 text-emerald-800">
                        Deterministic 1-click Cursor &amp; Claude Code fix scripts
                      </td>
                    </tr>
                    <tr>
                      <td className="p-4 sm:p-5 font-bold text-[#141312]">Vernacular Speech</td>
                      <td className="p-4 sm:p-5 text-[#807B72]">Literal machine translation with unnatural tone</td>
                      <td className="p-4 sm:p-5 font-medium bg-amber-50/30 text-emerald-800">
                        Sarvam AI native Hindi &amp; Hinglish voice (180ms latency)
                      </td>
                    </tr>
                    <tr>
                      <td className="p-4 sm:p-5 font-bold text-[#141312]">Statutory Alignment</td>
                      <td className="p-4 sm:p-5 text-[#807B72]">Zero alignment with Indian statutes or ABDM</td>
                      <td className="p-4 sm:p-5 font-medium bg-amber-50/30 text-emerald-800">
                        Pre-certified for DPIIT, BNS/BNSS drafting &amp; ABDM M1-M3
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </section>

        {/* ============================================================ */}
        {/* 7. Testimonials Pullouts */}
        {/* ============================================================ */}
        <section className="py-20 sm:py-28 bg-[#FAF9F5] border-b border-[#E5E2D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-left">
            
            <div className="max-w-2xl space-y-3">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#807B72]">
                VERIFIED PERSPECTIVES
              </div>
              <h2 className="text-3xl sm:text-5xl font-serif font-normal text-[#141312] tracking-tight">
                Trusted by engineering architects, <br />
                <span className="italic font-serif">deans, and legal counsel.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS_LIST.map((t, idx) => (
                <div
                  key={idx}
                  className="editorial-card rounded-3xl p-8 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-1 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="size-3.5 fill-amber-500" />
                      ))}
                    </div>

                    <p className="text-sm font-serif text-[#141312] leading-relaxed italic">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#EFECE4]">
                    <div className="text-sm font-bold text-[#141312]">{t.name}</div>
                    <div className="text-xs font-mono text-[#807B72]">{t.role} · {t.organization}</div>
                    <div className="mt-2 text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded w-fit">
                      Platform: {t.product}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ============================================================ */}
        {/* 8. FAQ Accordion */}
        {/* ============================================================ */}
        <section className="py-20 sm:py-28 bg-[#FAFAF7] border-b border-[#E5E2D8]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-left">
            
            <div className="text-center space-y-3">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#807B72]">
                FREQUENTLY ASKED QUESTIONS
              </div>
              <h2 className="text-3xl sm:text-5xl font-serif font-normal text-[#141312] tracking-tight">
                Architecture &amp; statutory compliance
              </h2>
            </div>

            <div className="space-y-3">
              {FAQS_LIST.map((faq, idx) => {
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
                      <span>{faq.question}</span>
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
              })}
            </div>

            <div className="text-center pt-4">
              <Link
                href="/faq"
                className="text-xs font-mono font-bold text-accent-600 hover:underline inline-flex items-center gap-1"
              >
                <span>View Full Knowledge Base &amp; FAQ Portal</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>

          </div>
        </section>

        {/* ============================================================ */}
        {/* 9. Pre-Footer High-Impact CTA Banner */}
        {/* ============================================================ */}
        <section className="py-20 sm:py-28 bg-[#FAF9F5] text-center border-b border-[#E5E2D8]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            
            <div className="rounded-3xl bg-[#141312] text-white p-8 sm:p-14 border border-[#2D2B28] shadow-2xl space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-400 text-xs font-mono font-bold">
                  <ShieldCheck className="size-3.5" />
                  <span>START YOUR ENTERPRISE AUDIT</span>
                </div>

                <h2 className="text-3xl sm:text-5xl font-serif font-normal text-white tracking-tight leading-tight">
                  Bring sovereign AI intelligence <br />
                  <span className="italic font-serif text-accent-400">to your stack today.</span>
                </h2>

                <p className="text-xs sm:text-sm text-stone-400 max-w-lg mx-auto font-normal leading-relaxed">
                  Verify your web launch security score in 3.8 minutes or evaluate Indic voice mock interview simulations with zero disruption.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => handleOpenDemo()}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white hover:bg-stone-200 text-[#141312] text-xs sm:text-sm font-bold transition-all shadow-md hover:scale-105"
                >
                  <span>Request Sandbox Access</span>
                  <ArrowRight className="size-4" />
                </button>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1A1918] hover:bg-[#2D2B28] text-white text-xs sm:text-sm font-semibold transition-colors border border-[#2D2B28]"
                >
                  <span>Speak to Founding Team</span>
                </Link>
              </div>
            </div>

          </div>
        </section>
      </main>

      {/* 10. Deep Contrast Dark Footer */}
      <Footer />

      {/* Demo Modal */}
      <DemoModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        initialCategory={selectedProduct}
      />
    </div>
  );
}
