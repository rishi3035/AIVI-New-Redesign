"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";

interface NavbarProps {
  onOpenDemo: () => void;
}

export function Navbar({ onOpenDemo }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-2xs"
          : "bg-white border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Left: Official AIVI Logo with Dropdown Chevron (Glide Style) */}
        <div className="flex items-center gap-1.5">
          <Link href="/" className="flex items-center gap-2 group">
            <img
              src="/logos/01_AIVI_Logo_Horizontal_Light_transparent.png"
              alt="AIVI Intelligence"
              className="h-7 w-auto object-contain transition-transform group-hover:scale-105"
            />
          </Link>
          <button className="text-stone-400 hover:text-stone-700 p-1 rounded-md transition-colors hidden sm:inline-flex">
            <ChevronDown className="size-3.5" />
          </button>
        </div>

        {/* Center: Glide Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-stone-600">
          <a
            href="#platforms"
            className="px-3.5 py-1.5 rounded-md hover:bg-stone-100 hover:text-stone-900 transition-colors"
          >
            Product
          </a>
          <a
            href="#testimonials"
            className="px-3.5 py-1.5 rounded-md hover:bg-stone-100 hover:text-stone-900 transition-colors"
          >
            Customers
          </a>
          <a
            href="#why-aivi"
            className="px-3.5 py-1.5 rounded-md hover:bg-stone-100 hover:text-stone-900 transition-colors"
          >
            Resources
          </a>
          <Link
            href="/about"
            className="px-3.5 py-1.5 rounded-md hover:bg-stone-100 hover:text-stone-900 transition-colors"
          >
            Company
          </Link>
          <Link
            href="/contact"
            className="px-3.5 py-1.5 rounded-md hover:bg-stone-100 hover:text-stone-900 transition-colors"
          >
            Pricing
          </Link>
        </nav>

        {/* Right: Glide Action Cluster (Log in + Contact sales + Get started) */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-block text-xs font-semibold text-stone-700 hover:text-stone-950 px-2 py-1.5 transition-colors"
          >
            Log in
          </Link>

          <Link
            href="/contact"
            className="hidden md:inline-flex items-center justify-center px-4 py-2 rounded-full border border-stone-300 hover:border-stone-400 text-stone-800 text-xs font-semibold hover:bg-stone-50 transition-all shadow-2xs"
          >
            <span>Contact sales</span>
          </Link>

          <button
            onClick={onOpenDemo}
            className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-stone-950 hover:bg-stone-800 text-white text-xs font-semibold transition-all shadow-sm hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Get started</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-stone-600 hover:text-stone-950 hover:bg-stone-100"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slideout Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-lg text-left animate-fade-in">
          <nav className="flex flex-col space-y-1">
            <a
              href="#platforms"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-stone-700 hover:bg-stone-100"
            >
              Product
            </a>
            <a
              href="#testimonials"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-stone-700 hover:bg-stone-100"
            >
              Customers
            </a>
            <a
              href="#why-aivi"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-stone-700 hover:bg-stone-100"
            >
              Resources
            </a>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-stone-700 hover:bg-stone-100"
            >
              Company
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-stone-700 hover:bg-stone-100"
            >
              Contact
            </Link>
          </nav>
          <div className="pt-2 border-t border-stone-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDemo();
              }}
              className="w-full py-2.5 rounded-full bg-stone-950 text-white text-sm font-semibold text-center"
            >
              Get started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
