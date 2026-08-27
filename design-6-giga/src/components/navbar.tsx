"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

interface NavbarProps {
  onOpenDemo: () => void;
}

export function Navbar({ onOpenDemo }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-8 z-40 h-[54px] bg-black/60 backdrop-blur-2xl border-b border-white/10 transition-all">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logos/04_AIVI_Logo_Horizontal_DarkBG_transparent.png"
              alt="AIVI Intelligence"
              width={130}
              height={32}
              className="h-7 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 font-sans text-xs font-normal text-stone-300">
            <div className="relative group">
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md hover:text-white transition-colors">
                <span>Products</span>
                <ChevronDown className="size-3 opacity-60 group-hover:rotate-180 transition-transform" />
              </button>
              <div className="absolute top-full left-0 mt-1 w-64 p-2 bg-[#0D0D0D] border border-white/10 rounded-xl shadow-2xl opacity-0 translate-y-1 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all">
                <Link href="#consoleWrap" className="block p-2.5 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="text-xs font-bold text-white">Hack My Website</div>
                  <div className="text-[11px] text-stone-400">Automated 200+ DAST security checks</div>
                </Link>
                <Link href="#consoleWrap" className="block p-2.5 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="text-xs font-bold text-white">AIVI Campus OS</div>
                  <div className="text-[11px] text-stone-400">Sarvam Indic voice AI mock interviews</div>
                </Link>
                <Link href="#consoleWrap" className="block p-2.5 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="text-xs font-bold text-white">RankMind AI</div>
                  <div className="text-[11px] text-stone-400">GEO Multi-LLM Citation tracking</div>
                </Link>
              </div>
            </div>

            <Link href="#howItWorks" className="px-3 py-1.5 rounded-md hover:text-white transition-colors">
              Solutions
            </Link>

            <Link href="#industriesBento" className="px-3 py-1.5 rounded-md hover:text-white transition-colors">
              Industries
            </Link>

            <Link href="/about" className="px-3 py-1.5 rounded-md hover:text-white transition-colors">
              Company
            </Link>
          </nav>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-flex text-xs font-medium text-stone-400 hover:text-white px-3 py-1.5 transition-colors"
          >
            Sign in
          </Link>

          <button
            onClick={onOpenDemo}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-stone-200 text-black text-xs font-bold transition-all shadow-xs hover:scale-105"
          >
            <span>See a demo</span>
            <ArrowRight className="size-3" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-stone-400 hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-black/95 border-b border-white/10 px-4 py-4 space-y-3 text-sm">
          <Link href="#consoleWrap" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-stone-300">
            Products
          </Link>
          <Link href="#howItWorks" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-stone-300">
            Solutions
          </Link>
          <Link href="#industriesBento" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-stone-300">
            Industries
          </Link>
          <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-stone-300">
            Company
          </Link>
        </div>
      )}
    </header>
  );
}
