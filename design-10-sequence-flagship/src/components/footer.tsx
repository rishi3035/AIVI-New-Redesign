"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Lock, CheckCircle2, Server, ArrowUpRight } from "lucide-react";
import { COMPANY_DETAILS, NAV_LINKS, PRODUCTS_CATALOG } from "@/lib/data";

export function Footer() {
  const complianceBadges = [
    { label: "DPIIT Certified", id: "DIPP162791" },
    { label: "ABDM M1 / M2 / M3", id: "NHA Verified" },
    { label: "AES-256 GCM", id: "Sovereign Vault" },
  ];

  return (
    <footer className="bg-[#141312] text-stone-300 border-t border-[#2D2B28] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 text-left">
          
          {/* Col 1: Brand & Compliance (4 Cols) */}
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
              {COMPANY_DETAILS.name} is an Indian sovereign AI and cybersecurity intelligence enterprise building domain-specific autonomous agent architectures for Bharat.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {complianceBadges.map((b) => (
                <div
                  key={b.label}
                  className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-[#2D2B28] text-[10px] font-mono text-stone-300"
                >
                  <span className="font-bold text-white">{b.label}</span> ({b.id})
                </div>
              ))}
            </div>
          </div>

          {/* Col 2: Sovereign Products (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-stone-400">
              Sovereign Platforms
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              {PRODUCTS_CATALOG.slice(0, 5).map((p) => (
                <li key={p.id}>
                  <Link href={`/products#${p.id}`} className="hover:text-white transition-colors flex items-center gap-1">
                    <span>{p.name}</span>
                    <span className="text-[10px] text-stone-600 font-mono">({p.stageLabel})</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Navigation Hub (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-stone-400">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Regulatory Disclosures (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-stone-400">
              Regulatory Disclosures
            </h4>
            <div className="text-[11px] font-mono text-stone-400 space-y-1.5 leading-relaxed">
              <div>CIN: <span className="text-stone-300">{COMPANY_DETAILS.cin}</span></div>
              <div>DPIIT: <span className="text-emerald-400">{COMPANY_DETAILS.dpiitNumber}</span></div>
              <div>UDYAM: <span className="text-stone-300">{COMPANY_DETAILS.udyam}</span></div>
              <div className="text-stone-500 pt-1">HQ: Medical College Road, Gorakhpur, UP 273004</div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#2D2B28] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-stone-500">
          <div>
            &copy; {new Date().getFullYear()} AIVI Intelligence Private Limited. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <Link href="/contact" className="hover:text-stone-300">Privacy Policy</Link>
            <Link href="/faq" className="hover:text-stone-300">Security Architecture</Link>
            <Link href="/contact" className="hover:text-stone-300">Contact</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
