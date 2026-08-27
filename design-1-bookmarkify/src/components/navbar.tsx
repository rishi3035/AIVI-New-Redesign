"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight, Sparkles, ChevronDown } from "lucide-react";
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
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? "bg-[#FAFAF9]/90 backdrop-blur-md border-b border-stone-200/70 shadow-[0_2px_12px_rgba(0,0,0,0.03)]"
          : "bg-[#FAFAF9] border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="size-9 sm:size-10 rounded-2xl bg-stone-950 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform duration-200">
            {/* Geometric AIVI Mark */}
            <span className="font-mono font-black text-sm tracking-tighter text-accent-500">
              AI<span className="text-white">VI</span>
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm sm:text-base font-bold tracking-tight text-stone-900 leading-none">
              AIVI Intelligence
            </span>
            <span className="text-[10px] font-mono font-medium text-stone-500 tracking-wider uppercase mt-1">
              Govt. Recognized
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="px-3.5 py-2 rounded-full text-xs font-medium text-stone-600 hover:text-stone-950 hover:bg-stone-200/50 transition-all"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Action Button & Mobile Trigger */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenDemo}
            className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 rounded-full bg-accent-500 hover:bg-accent-600 text-white text-xs sm:text-sm font-semibold transition-all shadow-[0_2px_12px_rgba(249,115,22,0.25)] hover:shadow-[0_4px_16px_rgba(249,115,22,0.35)] hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Book a Founder Demo</span>
            <ArrowUpRight className="size-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-stone-600 hover:text-stone-950 hover:bg-stone-200/60 focus:outline-none transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-down Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-stone-200 bg-white/95 backdrop-blur-xl px-4 pt-2 pb-6 space-y-3 shadow-lg animate-fade-in">
          <nav className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-stone-700 hover:text-stone-950 hover:bg-stone-100 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="pt-2 border-t border-stone-100">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDemo();
              }}
              className="w-full py-3 rounded-xl bg-accent-500 text-white text-sm font-bold text-center shadow-md"
            >
              Book a Founder Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
