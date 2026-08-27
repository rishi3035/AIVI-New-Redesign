"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { NAV_LINKS } from "@/lib/data";

interface NavbarProps {
  onOpenDemo: () => void;
}

export function Navbar({ onOpenDemo }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full tracking-tight transition-all duration-300 ${
        scrolled
          ? "bg-[#05070B]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="size-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-transform">
            <span className="font-mono font-black text-xs text-[#A8F1F7]">
              AI<span className="text-white">VI</span>
            </span>
          </div>
          <span className="font-bold text-lg text-white tracking-tight group-hover:text-[#A8F1F7] transition-colors">
            AIVI Intelligence
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-1 rounded-lg px-3 py-1.5 font-medium text-sm text-white/80 hover:text-white hover:bg-white/5 transition-all duration-200"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Action Button (Agenta Style Aqua Pill) */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenDemo}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#A8F1F7] px-4 py-2 font-bold text-neutral-900 text-xs sm:text-sm shadow-sm transition-all duration-200 hover:scale-[1.02] hover:bg-[#A8F1F7]/85 active:scale-[0.98]"
          >
            <span>Book Demo</span>
            <ArrowUpRight className="size-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 focus:outline-none transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-down Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-white/10 bg-[#05070B]/98 backdrop-blur-2xl px-4 pt-2 pb-6 space-y-3 shadow-2xl animate-fade-in text-left">
          <nav className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-lg text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="pt-2 border-t border-white/10">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDemo();
              }}
              className="w-full py-2.5 rounded-lg bg-[#A8F1F7] text-neutral-900 text-sm font-bold text-center shadow-md"
            >
              Book Founder Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
