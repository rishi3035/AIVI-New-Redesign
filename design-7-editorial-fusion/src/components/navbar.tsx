"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Menu, X, Sparkles, ChevronDown } from "lucide-react";

interface NavbarProps {
  onOpenDemo: () => void;
}

export function Navbar({ onOpenDemo }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#FAFAF7]/90 backdrop-blur-md border-b border-[#E7E5DC] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo with Official Light Transparent PNG */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logos/01_AIVI_Logo_Horizontal_Light_transparent.png"
              alt="AIVI Intelligence"
              width={132}
              height={32}
              className="h-7 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 font-sans text-xs font-semibold text-[#5A574F]">
            <a href="#studio" className="hover:text-[#1A1918] transition-colors">
              Platform Studio
            </a>
            <a href="#platforms" className="hover:text-[#1A1918] transition-colors">
              Products
            </a>
            <a href="#pipeline" className="hover:text-[#1A1918] transition-colors">
              How It Works
            </a>
            <a href="#comparison" className="hover:text-[#1A1918] transition-colors">
              Why AIVI
            </a>
            <a href="#faq" className="hover:text-[#1A1918] transition-colors">
              FAQ
            </a>
          </nav>
        </div>

        {/* Action Cluster */}
        <div className="flex items-center gap-3">
          <Link
            href="/about"
            className="hidden sm:inline-flex text-xs font-semibold text-[#5A574F] hover:text-[#1A1918] px-3 py-2 transition-colors"
          >
            Company
          </Link>

          <button
            onClick={onOpenDemo}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#1A1918] hover:bg-[#2D2B28] text-white text-xs font-bold transition-all shadow-sm hover:scale-105"
          >
            <span>Request Sandbox</span>
            <ArrowRight className="size-3.5" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#5A574F] hover:text-[#1A1918]"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAFAF7] border-b border-[#E7E5DC] px-4 py-4 space-y-3 text-xs font-semibold">
          <a href="#studio" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-[#5A574F]">
            Platform Studio
          </a>
          <a href="#platforms" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-[#5A574F]">
            Products
          </a>
          <a href="#pipeline" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-[#5A574F]">
            How It Works
          </a>
          <a href="#comparison" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-[#5A574F]">
            Why AIVI
          </a>
          <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-[#5A574F]">
            FAQ
          </a>
          <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-[#5A574F]">
            About Company
          </Link>
        </div>
      )}
    </header>
  );
}
