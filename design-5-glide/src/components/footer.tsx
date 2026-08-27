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
        
        {/* Top Grid: Brand Column + Link Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Info & Official Logo */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5 group">
              <img
                src="/logos/04_AIVI_Logo_Horizontal_DarkBG_transparent.png"
                alt="AIVI Intelligence"
                className="h-8 w-auto object-contain transition-transform group-hover:scale-105"
              />
            </Link>

            <p className="text-xs text-stone-400 leading-relaxed max-w-sm font-normal">
              India&apos;s leading sovereign AI platform builder. Delivering production software across cybersecurity, generative search optimization, career intelligence, law, and healthcare.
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
            </div>
          </div>

          {/* Column 1: Flagship Platforms */}
          <div className="space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-white font-mono">
              Live Platforms
            </div>
            <ul className="space-y-2 text-xs">
              {CORE_PLATFORMS.map((p) => (
                <li key={p.id}>
                  {p.isExternal ? (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-stone-400 hover:text-white transition-colors flex items-center gap-1 group"
                    >
                      <span>{p.name}</span>
                      <ArrowUpRight className="size-3 text-stone-600 group-hover:text-accent-400" />
                    </a>
                  ) : (
                    <Link
                      href={p.url}
                      className="text-stone-400 hover:text-white transition-colors"
                    >
                      {p.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Specialized Verticals */}
          <div className="space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-white font-mono">
              Vertical AI Suites
            </div>
            <ul className="space-y-2 text-xs">
              {SPECIALIZED_VERTICALS.map((v) => (
                <li key={v.id}>
                  <Link
                    href={v.route}
                    className="text-stone-400 hover:text-white transition-colors"
                  >
                    {v.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Corporate Info & HQ */}
          <div className="space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-white font-mono">
              Company &amp; Legal
            </div>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About AIVI
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-white transition-colors">
                  Careers (Hiring in UP)
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Support
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-white transition-colors">
                  Research &amp; PRDs
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Regulatory Disclosures & Gorakhpur HQ Block */}
        <div className="pt-8 border-t border-stone-900 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-stone-500">
          <div className="space-y-1">
            <div className="text-stone-400 font-bold">
              AIVI Intelligence Private Limited
            </div>
            <div>DPIIT: DIPP162791 • CIN: U72900UP2024PTC198421 • UDYAM: UDYAM-UP-30-0089123</div>
            <div>NVIDIA Inception Global Program Member • Powered by Sarvam AI</div>
          </div>

          <div className="space-y-1 md:text-right">
            <div className="text-stone-400 font-bold flex items-center md:justify-end gap-1">
              <MapPin className="size-3 text-accent-500" />
              <span>Headquarters</span>
            </div>
            <div>Medical College Road, Basharatpur, Gorakhpur, UP 273004, India</div>
            <div>contact@aivilabs.com • +91 94508 81223</div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-4 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-stone-600">
          <div>© {new Date().getFullYear()} AIVI Intelligence Private Limited. All rights reserved.</div>
          <div>Built for Bharat. Proven Before It&apos;s Promised.</div>
        </div>

      </div>
    </footer>
  );
}
