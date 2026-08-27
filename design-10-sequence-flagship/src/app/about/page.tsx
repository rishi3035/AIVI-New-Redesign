"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Cpu, Sparkles, ArrowRight, Building2, Award, Users, Compass } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { COMPANY_DETAILS } from "@/lib/data";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#1A1918] font-sans antialiased selection:bg-[#1A1918] selection:text-white">
      <Navbar />

      <main className="py-16 sm:py-24 space-y-20">
        
        {/* Header Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E2DDD5] text-xs font-mono text-[#57534E] shadow-2xs">
            <span className="size-2 rounded-full bg-accent-500" />
            <span className="font-bold text-[#141312]">ABOUT AIVI INTELLIGENCE</span>
            <span className="text-[#807B72]">· SOVEREIGN BHARAT AI</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-normal text-[#141312] tracking-tight leading-[1.08]">
            Building autonomous intelligence <br />
            <span className="italic font-serif text-accent-600">for Indian high-stakes domains.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-3xl font-normal">
            AIVI Intelligence Private Limited is an Indian sovereign AI and cybersecurity technology enterprise incorporated in Uttar Pradesh. We design, fine-tune, and deploy domain-specific vertical AI operating systems tailored for India&apos;s statutory, linguistic, and operational realities.
          </p>
        </section>

        {/* Founding Thesis & Story */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="editorial-card rounded-3xl p-8 sm:p-12 space-y-8 text-left">
            <div className="max-w-3xl space-y-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#807B72]">
                OUR FOUNDING THESIS
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-normal text-[#141312]">
                Why generic foreign AI fails Indian enterprise
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-xs sm:text-sm text-[#57534E] leading-relaxed font-sans">
              <p>
                The prevailing paradigm of generative AI treats language and compliance as universal. But Indian enterprise does not operate in generic English or under generic common law. Millions of engineering students need interview preparation in colloquial Hindi and Hinglish. Hospitals across Uttar Pradesh must comply with National Health Authority ABHA mandates. Advocates must draft petitions citing Bharatiya Nyaya Sanhita (BNS) rather than legacy colonial penal codes.
              </p>
              <p>
                AIVI was founded to bridge this fundamental gap. By combining national research partnerships with NVIDIA Inception and Sarvam AI, we engineer air-gapped, zero-cloud-egress AI engines that operate directly on sovereign Indian servers with deterministic accuracy and 1-click remediation.
              </p>
            </div>
          </div>
        </section>

        {/* Statutory Disclosures & Credentials */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-left">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#807B72]">
              STATUTORY ACCREDITATIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#141312]">
              Corporate &amp; Government Recognition
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="editorial-card rounded-2xl p-6 space-y-3">
              <div className="text-xs font-mono text-[#807B72]">DPIIT Startup India</div>
              <div className="text-lg font-bold text-emerald-700">{COMPANY_DETAILS.dpiitNumber}</div>
              <p className="text-xs text-[#57534E]">Official recognition from Ministry of Commerce &amp; Industry, Govt. of India.</p>
            </div>

            <div className="editorial-card rounded-2xl p-6 space-y-3">
              <div className="text-xs font-mono text-[#807B72]">Corporate Identity (CIN)</div>
              <div className="text-sm font-mono font-bold text-[#141312]">{COMPANY_DETAILS.cin}</div>
              <p className="text-xs text-[#57534E]">Incorporated under the Indian Companies Act, 2013 with ROC Kanpur.</p>
            </div>

            <div className="editorial-card rounded-2xl p-6 space-y-3">
              <div className="text-xs font-mono text-[#807B72]">MSME UDYAM Registration</div>
              <div className="text-sm font-mono font-bold text-[#141312]">{COMPANY_DETAILS.udyam}</div>
              <p className="text-xs text-[#57534E]">Ministry of Micro, Small and Medium Enterprises, Govt. of India.</p>
            </div>

            <div className="editorial-card rounded-2xl p-6 space-y-3">
              <div className="text-xs font-mono text-[#807B72]">Registered Headquarters</div>
              <div className="text-sm font-bold text-[#141312]">Gorakhpur, Uttar Pradesh</div>
              <p className="text-xs text-[#57534E]">Medical College Road, Basharatpur, Gorakhpur, UP 273004, India.</p>
            </div>
          </div>
        </section>

        {/* Leadership Contact Strip */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#FAF9F5] border border-[#E5E2D8] p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
            <div className="space-y-2">
              <h3 className="text-2xl font-serif font-bold text-[#141312]">Connect with our founding team</h3>
              <p className="text-xs sm:text-sm text-[#57534E]">Discuss strategic partnerships, university onboardings, or hospital pilots.</p>
            </div>

            <Link
              href="/contact"
              className="px-7 py-3.5 rounded-full bg-[#141312] hover:bg-[#2B2926] text-white text-xs font-bold transition-all flex items-center gap-2 shadow-sm shrink-0"
            >
              <span>Contact Leadership</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

