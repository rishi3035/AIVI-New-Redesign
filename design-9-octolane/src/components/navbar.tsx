"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenDemo: () => void;
}

export function Navbar({ onOpenDemo }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/[0.06] text-ink-900 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo with Official Light Transparent PNG */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logos/01_AIVI_Logo_Horizontal_Light_transparent.png"
              alt="AIVI Intelligence"
              width={128}
              height={30}
              className="h-6 sm:h-7 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-ink-700">
            <a href="#manifesto" className="hover:text-ink-900 transition-colors">
              Manifesto
            </a>
            <a href="#in-practice" className="hover:text-ink-900 transition-colors">
              In Practice
            </a>
            <a href="#engines" className="hover:text-ink-900 transition-colors">
              Specialist Engines
            </a>
            <Link href="/about" className="hover:text-ink-900 transition-colors">
              Company
            </Link>
            <Link href="/contact" className="hover:text-ink-900 transition-colors">
              Contact
            </Link>
          </nav>
        </div>

        {/* Action Cluster (Octolane Style) */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenDemo}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-ink-900 hover:bg-black text-white text-xs font-medium transition-all shadow-sm active:scale-95"
          >
            <Calendar className="size-3.5" />
            <span>Schedule demo</span>
          </button>

          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-black/[0.04] hover:bg-black/[0.08] text-ink-900 text-xs font-medium transition-colors border border-black/[0.06]"
          >
            <span>Login</span>
            <ArrowRight className="size-3" />
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-ink-700 hover:text-ink-900"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-black/[0.06] px-4 py-4 space-y-3 text-xs font-medium text-ink-700">
          <a href="#manifesto" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">
            Manifesto
          </a>
          <a href="#in-practice" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">
            In Practice
          </a>
          <a href="#engines" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">
            Specialist Engines
          </a>
          <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">
            Company
          </Link>
          <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">
            Contact
          </Link>
        </div>
      )}
    </header>
  );
}
