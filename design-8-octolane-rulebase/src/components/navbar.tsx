"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Menu, X, Sparkles } from "lucide-react";

interface NavbarProps {
  onOpenDemo: () => void;
}

export function Navbar({ onOpenDemo }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0E0E0E]/90 backdrop-blur-md border-b border-white/10 text-white transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo with Official Dark Transparent PNG */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logos/04_AIVI_Logo_Horizontal_DarkBG_transparent.png"
              alt="AIVI Intelligence"
              width={132}
              height={32}
              className="h-7 w-auto object-contain"
              priority
            />
          </Link>

          {/* Rulebase Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-stone-300">
            <a href="#agents" className="hover:text-white transition-colors">
              Specialist Agents
            </a>
            <a href="#performance" className="hover:text-white transition-colors">
              Performance
            </a>
            <a href="#manifesto" className="hover:text-white transition-colors">
              Manifesto
            </a>
            <Link href="/about" className="hover:text-white transition-colors">
              Company
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </nav>
        </div>

        {/* Action Cluster */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenDemo}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-stone-200 text-black text-xs font-bold transition-all shadow-sm hover:scale-105"
          >
            <span>Get Started</span>
            <ArrowRight className="size-3.5" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-stone-400 hover:text-white"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0E0E0E] border-b border-white/10 px-4 py-4 space-y-3 text-xs font-medium">
          <a href="#agents" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-stone-300">
            Specialist Agents
          </a>
          <a href="#performance" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-stone-300">
            Performance
          </a>
          <a href="#manifesto" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-stone-300">
            Manifesto
          </a>
          <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-stone-300">
            Company
          </Link>
          <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-stone-300">
            Contact
          </Link>
        </div>
      )}
    </header>
  );
}
