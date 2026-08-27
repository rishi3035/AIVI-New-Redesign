"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Lock, CheckCircle2, Server } from "lucide-react";
import { COMPANY_DETAILS } from "@/lib/data";

export function Footer() {
  const badges = [
    { label: "DPIIT Certified", id: "DIPP162791" },
    { label: "ABDM M1 / M2 / M3", id: "NHA Verified" },
    { label: "AES-256 GCM", id: "Encrypted" },
  ];

  return (
    <footer className="bg-[#080808] text-stone-300 border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 text-left">
          
          {/* Col 1: Brand & Compliance */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block">
              <Image
                src="/logos/04_AIVI_Logo_Horizontal_DarkBG_transparent.png"
                alt="AIVI Intelligence"
                width={132}
                height={32}
                className="h-7 w-auto object-contain"
              />
            </Link>

            <p className="text-xs text-stone-400 font-normal leading-relaxed">
              {COMPANY_DETAILS.name} is an Indian sovereign AI intelligence enterprise building domain-specific autonomous agent architectures.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {badges.map((b) => (
                <div
                  key={b.label}
                  className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[10px] font-mono text-stone-300"
                >
                  <span className="font-bold text-white">{b.label}</span> ({b.id})
                </div>
              ))}
            </div>
          </div>

          {/* Col 2: Specialist Agents */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-stone-400">
              Specialist Agents
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <a href="#agents" className="hover:text-white transition-colors">
                  Hack My Website (200+ DAST Checks)
                </a>
              </li>
              <li>
                <a href="#agents" className="hover:text-white transition-colors">
                  AIVI Campus OS (Sarvam Voice Mock)
                </a>
              </li>
              <li>
                <a href="#agents" className="hover:text-white transition-colors">
                  RankMind AI (GEO Citation Tracking)
                </a>
              </li>
              <li>
                <Link href="/products/nyaya-draft" className="hover:text-white transition-colors">
                  NYAYA-DRAFT (BNS Legal Drafter)
                </Link>
              </li>
              <li>
                <Link href="/products/aivi-careos" className="hover:text-white transition-colors">
                  AIVI CareOS (ABDM Clinic Suite)
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Architecture & Manifesto */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-stone-400">
              Architecture
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li><a href="#performance" className="hover:text-white transition-colors">Performance Scale</a></li>
              <li><a href="#manifesto" className="hover:text-white transition-colors">Sovereign Manifesto</a></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Founding Team</Link></li>
            </ul>
          </div>

          {/* Col 4: Regulatory Disclosures */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-stone-400">
              Regulatory Disclosures
            </h4>
            <div className="text-[11px] font-mono text-stone-400 space-y-1">
              <div>CIN: {COMPANY_DETAILS.cin}</div>
              <div>DPIIT: {COMPANY_DETAILS.dpiitNumber}</div>
              <div>UDYAM: {COMPANY_DETAILS.udyam}</div>
              <div>HQ: Medical College Rd, Gorakhpur, UP</div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-stone-500">
          <div>
            &copy; {new Date().getFullYear()} AIVI Intelligence Private Limited.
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
