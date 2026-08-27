"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Lock, CheckCircle2, Server, Globe } from "lucide-react";
import { COMPANY_DETAILS } from "@/lib/data";

export function Footer() {
  const complianceBadges = [
    { label: "DPIIT Certified", id: "DIPP162791", desc: "Recognized Indian Startup" },
    { label: "ABDM M1 / M2 / M3", id: "NHA Verified", desc: "Digital Health Standard" },
    { label: "AES-256 GCM", id: "Zero-Egress", desc: "End-to-End Encryption" },
    { label: "ISO 27001", id: "Audited", desc: "Information Security" },
  ];

  return (
    <footer className="bg-[#030303] text-stone-300 border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 text-left">
          
          {/* Col 1: Brand & Compliance Marks */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block">
              <Image
                src="/logos/04_AIVI_Logo_Horizontal_DarkBG_transparent.png"
                alt="AIVI Intelligence"
                width={140}
                height={36}
                className="h-8 w-auto object-contain"
              />
            </Link>

            <p className="text-xs text-stone-400 font-normal leading-relaxed">
              {COMPANY_DETAILS.name} ({COMPANY_DETAILS.brandName}) is an Indian sovereign AI and cybersecurity intelligence enterprise building domain-specific autonomous agent architectures.
            </p>

            {/* Compliance Pills */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>COMPLIANT SOVEREIGN ARCHITECTURE</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {complianceBadges.map((b) => (
                  <div
                    key={b.label}
                    className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[10px] font-mono text-stone-300"
                  >
                    <span className="font-bold text-white">{b.label}</span> ({b.id})
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Col 2: Products */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-stone-400">
              Sovereign Products
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <a href="#consoleWrap" className="hover:text-white transition-colors">
                  Hack My Website (200+ DAST Checks)
                </a>
              </li>
              <li>
                <a href="#consoleWrap" className="hover:text-white transition-colors">
                  AIVI Campus OS (Sarvam Indic Voice Mock)
                </a>
              </li>
              <li>
                <a href="#consoleWrap" className="hover:text-white transition-colors">
                  RankMind AI (GEO Citation Tracking)
                </a>
              </li>
              <li>
                <Link href="/products/nyaya-draft" className="hover:text-white transition-colors">
                  NYAYA-DRAFT (BNS Legal Studio)
                </Link>
              </li>
              <li>
                <Link href="/products/aivi-careos" className="hover:text-white transition-colors">
                  AIVI CareOS (ABDM Clinical Suite)
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Solutions & Verticals */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-stone-400">
              Verticals
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li><a href="#industriesBento" className="hover:text-white transition-colors">Cybersecurity</a></li>
              <li><a href="#industriesBento" className="hover:text-white transition-colors">Higher Education</a></li>
              <li><a href="#industriesBento" className="hover:text-white transition-colors">Healthcare Systems</a></li>
              <li><a href="#industriesBento" className="hover:text-white transition-colors">Legal Pleadings</a></li>
              <li><a href="#industriesBento" className="hover:text-white transition-colors">Enterprise FinOps</a></li>
            </ul>
          </div>

          {/* Col 4: Company & Regulatory */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-stone-400">
              Company &amp; Governance
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li><Link href="/about" className="hover:text-white transition-colors">About AIVI Intelligence</Link></li>
              <li><Link href="/careers" className="hover:text-white transition-colors">Careers (Hiring in UP &amp; Remote)</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQ &amp; Architecture</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Founding Team</Link></li>
            </ul>

            <div className="pt-2 text-[11px] font-mono text-stone-500 space-y-1">
              <div>CIN: {COMPANY_DETAILS.cin}</div>
              <div>DPIIT: {COMPANY_DETAILS.dpiitNumber}</div>
              <div>HQ: Medical College Rd, Gorakhpur, UP</div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-stone-500">
          <div>
            &copy; {new Date().getFullYear()} AIVI Intelligence Private Limited. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <Link href="/contact" className="hover:text-stone-300">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-stone-300">Security Architecture</Link>
            <Link href="/contact" className="hover:text-stone-300">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
