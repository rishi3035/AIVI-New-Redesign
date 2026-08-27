"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  MapPin,
  Clock,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Users,
  Compass,
  HeartHandshake
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CAREERS_LIST, COMPANY_DETAILS } from "@/lib/data";

export default function CareersPage() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [applicationSent, setApplicationSent] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#1A1918] font-sans antialiased selection:bg-[#1A1918] selection:text-white">
      <Navbar />

      <main className="py-16 sm:py-24 space-y-20">
        
        {/* Header Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E2DDD5] text-xs font-mono text-[#57534E] shadow-2xs">
            <span className="size-2 rounded-full bg-accent-500" />
            <span className="font-bold text-[#141312]">WE ARE HIRING</span>
            <span className="text-[#807B72]">· SOVEREIGN AI LABS</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-normal text-[#141312] tracking-tight leading-[1.08]">
            Build national AI infrastructure <br />
            <span className="italic font-serif text-accent-600">from Uttar Pradesh &amp; beyond.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-3xl font-normal">
            At AIVI Intelligence, we believe the next wave of high-impact AI systems will be sovereign, domain-specific, and built for Bharat. Join our core engineering team in Gorakhpur or remote across India.
          </p>
        </section>

        {/* Culture & Principles */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="editorial-card rounded-3xl p-8 space-y-4">
              <div className="size-10 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-accent-600">
                <Sparkles className="size-5" />
              </div>
              <h3 className="text-xl font-bold text-[#141312]">High Ownership &amp; Speed</h3>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                Small, elite engineering teams shipping production features directly to university placement cells, hospitals, and founders every single sprint.
              </p>
            </div>

            <div className="editorial-card rounded-3xl p-8 space-y-4">
              <div className="size-10 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                <Compass className="size-5" />
              </div>
              <h3 className="text-xl font-bold text-[#141312]">Sovereign Bharat First</h3>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                We design Indic voice models and compliance workflows tailored for India&apos;s statutory laws and regional dialects, not generic Silicon Valley use cases.
              </p>
            </div>

            <div className="editorial-card rounded-3xl p-8 space-y-4">
              <div className="size-10 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
                <HeartHandshake className="size-5" />
              </div>
              <h3 className="text-xl font-bold text-[#141312]">Competitive Pay + Equity</h3>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                Above-market compensation with generous founder-tier equity grants, comprehensive health insurance, and cutting-edge GPU compute access.
              </p>
            </div>
          </div>
        </section>

        {/* Open Positions List */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-left">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#807B72]">
              OPEN ROLES ({CAREERS_LIST.length})
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#141312]">
              Join our engineering fleet
            </h2>
          </div>

          <div className="space-y-6">
            {CAREERS_LIST.map((role) => (
              <div
                key={role.id}
                className="editorial-card rounded-3xl p-8 space-y-6 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <span className="px-3 py-1 rounded-full bg-[#FAF9F5] border border-[#E2DDD5] text-[10px] font-mono font-bold text-accent-700">
                      {role.department}
                    </span>
                    <h3 className="text-2xl font-bold text-[#141312]">{role.title}</h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#57534E]">
                    <span className="flex items-center gap-1">
                      <MapPin className="size-3.5 text-accent-600" />
                      {role.location}
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Clock className="size-3.5" />
                      {role.type}
                    </span>
                    <span>·</span>
                    <span className="font-bold text-emerald-700">{role.salary}</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  {role.description}
                </p>

                <div className="space-y-2 pt-2 border-t border-[#EFECE4]">
                  <span className="text-[11px] font-mono font-bold uppercase text-[#807B72] block">
                    WHAT WE ARE LOOKING FOR:
                  </span>
                  <ul className="space-y-2 text-xs font-mono text-[#45423D]">
                    {role.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#EFECE4] flex items-center justify-between">
                  <span className="text-xs font-mono text-[#807B72]">
                    Apply via email to <strong className="text-[#141312]">{COMPANY_DETAILS.email}</strong>
                  </span>

                  <a
                    href={`mailto:${COMPANY_DETAILS.email}?subject=Application for ${encodeURIComponent(role.title)}`}
                    className="px-6 py-2.5 rounded-full bg-[#141312] hover:bg-[#2B2926] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="size-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

