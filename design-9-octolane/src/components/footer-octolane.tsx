"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { COMPANY_DETAILS } from "@/lib/data";

export function FooterOctolane() {
  return (
    <footer className="bg-white text-ink-900 border-t border-black/[0.06] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 text-left">
          
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src="/logos/01_AIVI_Logo_Horizontal_Light_transparent.png"
                alt="AIVI Intelligence"
                width={128}
                height={30}
                className="h-6 w-auto object-contain"
              />
            </Link>

            <p className="text-xs text-ink-500 font-normal leading-relaxed max-w-sm">
              {COMPANY_DETAILS.name} builds autonomous domain-specific AI operating systems that continuously accumulate sovereign human judgment across Bharat.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              <span className="px-2.5 py-1 rounded-md bg-black/[0.03] border border-black/[0.06] text-[10px] font-mono text-ink-700">
                DPIIT: DIPP162791
              </span>
              <span className="px-2.5 py-1 rounded-md bg-black/[0.03] border border-black/[0.06] text-[10px] font-mono text-ink-700">
                ABDM: M1 / M2 / M3
              </span>
              <span className="px-2.5 py-1 rounded-md bg-black/[0.03] border border-black/[0.06] text-[10px] font-mono text-ink-700">
                Sovereign Datacenters
              </span>
            </div>
          </div>

          {/* Col 2: Specialist Engines */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-ink-400">
              Specialist Engines
            </h4>
            <ul className="space-y-2 text-xs text-ink-700">
              <li><a href="#engines" className="hover:text-ink-900 transition-colors">Hack My Website (Security DAST)</a></li>
              <li><a href="#engines" className="hover:text-ink-900 transition-colors">AIVI Campus OS (Indic Voice AI)</a></li>
              <li><a href="#engines" className="hover:text-ink-900 transition-colors">RankMind AI (GEO AI Visibility)</a></li>
              <li><Link href="/products/nyaya-draft" className="hover:text-ink-900 transition-colors">NYAYA-DRAFT (BNS Legal Studio)</Link></li>
              <li><Link href="/products/aivi-careos" className="hover:text-ink-900 transition-colors">AIVI CareOS (ABDM Clinic HMS)</Link></li>
            </ul>
          </div>

          {/* Col 3: Architecture & Company */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-ink-400">
              Architecture
            </h4>
            <ul className="space-y-2 text-xs text-ink-700">
              <li><a href="#manifesto" className="hover:text-ink-900 transition-colors">Manifesto</a></li>
              <li><a href="#in-practice" className="hover:text-ink-900 transition-colors">In Practice</a></li>
              <li><Link href="/about" className="hover:text-ink-900 transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-ink-900 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Col 4: Statutory Disclosures */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-ink-400">
              Statutory
            </h4>
            <div className="text-[11px] font-mono text-ink-500 space-y-1">
              <div>CIN: {COMPANY_DETAILS.cin}</div>
              <div>UDYAM: {COMPANY_DETAILS.udyam}</div>
              <div>HQ: Gorakhpur, UP</div>
            </div>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-8 border-t border-black/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-ink-400">
          <div>
            &copy; {new Date().getFullYear()} AIVI Intelligence Private Limited. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <Link href="/contact" className="hover:text-ink-900">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-ink-900">Security Terms</Link>
            <Link href="/contact" className="hover:text-ink-900">Contact</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
