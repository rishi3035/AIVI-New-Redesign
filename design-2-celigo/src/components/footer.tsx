"use client";

import React from "react";
import Link from "next/link";
import {
  Linkedin,
  Twitter,
  Instagram,
  Mail,
  ShieldCheck,
  Cpu,
  Sparkles,
  ArrowUpRight,
  MapPin,
} from "lucide-react";
import { COMPANY_DETAILS, CORE_PLATFORMS, SPECIALIZED_VERTICALS, ARCHIVE_PRODUCTS } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 text-left">
        
        {/* Top Grid: Brand Column + 3 Link Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Info & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="size-9 rounded-xl bg-white flex items-center justify-center text-stone-950 font-mono font-black text-sm">
                AI<span className="text-accent-600">VI</span>
              </div>
              <span className="text-base font-bold text-white tracking-tight">
                AIVI Intelligence
              </span>
            </Link>

            <p className="text-xs text-stone-400 leading-relaxed max-w-sm font-normal">
              India&apos;s leading production AI platform builder. Delivering high-impact software across cybersecurity, generative search optimization, career intelligence, law, and healthcare.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={COMPANY_DETAILS.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="size-8 rounded-full bg-stone-900 hover:bg-accent-500 hover:text-white border border-stone-800 flex items-center justify-center text-stone-400 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="size-4" />
              </a>
              <a
                href={COMPANY_DETAILS.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="size-8 rounded-full bg-stone-900 hover:bg-accent-500 hover:text-white border border-stone-800 flex items-center justify-center text-stone-400 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="size-4" />
              </a>
              <a
                href={COMPANY_DETAILS.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="size-8 rounded-full bg-stone-900 hover:bg-accent-500 hover:text-white border border-stone-800 flex items-center justify-center text-stone-400 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="size-4" />
              </a>
              <a
                href={`mailto:${COMPANY_DETAILS.email}`}
                className="size-8 rounded-full bg-stone-900 hover:bg-accent-500 hover:text-white border border-stone-800 flex items-center justify-center text-stone-400 transition-colors"
                aria-label="Mail"
              >
                <Mail className="size-4" />
              </a>
            </div>
          </div>

          {/* Column 1: Hero Platforms */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-mono">
              Hero Platforms
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <a
                  href="https://hackmywebsite.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>Hack My Website</span>
                  <ArrowUpRight className="size-3 text-stone-500" />
                </a>
              </li>
              <li>
                <a
                  href="https://aivilabs.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>AIVI Campus &amp; Career OS</span>
                  <ArrowUpRight className="size-3 text-stone-500" />
                </a>
              </li>
              <li>
                <a
                  href="https://aivisibilityinsights.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>RankMind AI (GEO)</span>
                  <ArrowUpRight className="size-3 text-stone-500" />
                </a>
              </li>
              <li>
                <Link href="/products/nyaya-draft" className="hover:text-white transition-colors">
                  NYAYA-DRAFT (Legal)
                </Link>
              </li>
              <li>
                <Link href="/products/aivi-careos" className="hover:text-white transition-colors">
                  AIVI CareOS (Healthcare)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Company & Trust */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-mono">
              Company &amp; Trust
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About AIVI Intelligence
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-white transition-colors">
                  Careers &amp; Engineering
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-white transition-colors">
                  Resources &amp; Whitepapers
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  FAQ &amp; Architecture
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Founders
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Platform Archives */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-mono">
              Platform Archives
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              {ARCHIVE_PRODUCTS.map((prod) => (
                <li key={prod.name}>
                  <span className="text-stone-400 hover:text-white transition-colors cursor-default">
                    {prod.name}
                  </span>
                  <span className="ml-1.5 text-[10px] font-mono text-stone-500">
                    ({prod.badge})
                  </span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Legal & Regulatory Credentials Line */}
        <div className="pt-8 border-t border-stone-800/80 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[11px] text-stone-400 font-mono">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="text-emerald-400 font-semibold">
                DPIIT Recognized Startup (DIPP162791)
              </span>
              <span className="text-stone-600">•</span>
              <span>CIN: {COMPANY_DETAILS.cin}</span>
              <span className="text-stone-600">•</span>
              <span>UDYAM: {COMPANY_DETAILS.udyam}</span>
              <span className="text-stone-600">•</span>
              <span className="text-accent-400 font-semibold">Powered by Sarvam AI</span>
              <span className="text-stone-600">•</span>
              <span className="text-emerald-400 font-semibold">NVIDIA Inception Member</span>
            </div>
          </div>

          {/* Address & Copyright */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-stone-500 pt-2 border-t border-stone-900">
            <div className="flex items-center gap-1.5 text-[11px]">
              <MapPin className="size-3 text-stone-500 shrink-0" />
              <span>Registered Office: {COMPANY_DETAILS.address}</span>
            </div>
            <div>
              &copy; {new Date().getFullYear()} {COMPANY_DETAILS.name}. All rights reserved.
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
