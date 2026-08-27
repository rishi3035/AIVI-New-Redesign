"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/data";

interface NavbarProps {
  onOpenDemo: () => void;
}

export function Navbar({ onOpenDemo }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="w-full sticky top-0 z-50">
      
      {/* 1. Sequence Top Announcement Ribbon */}
      <div className="relative z-10 flex w-full items-center justify-center gap-x-3 bg-gradient-to-r from-[#C0E6FF] via-[#F6F2FA] to-[#E2EEFE] px-4 py-1.5 text-xs text-stone-800 font-medium">
        <a
          href="#platforms"
          className="group inline-flex items-center gap-1.5 hover:text-stone-950 transition-colors"
        >
          <span>
            Announcing AIVI 2026: Sovereign AI Operating Systems for Indian Enterprises
          </span>
          <ArrowRight className="size-3 transition-transform group-hover:translate-x-1" />
        </a>
      </div>

      {/* 2. Main Header Bar with Official Brand Logo */}
      <header
        className={`w-full bg-white/95 backdrop-blur-md transition-all duration-200 border-b ${
          scrolled ? "border-stone-200 shadow-2xs" : "border-stone-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Official AIVI Logo Image */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative h-8 w-32 sm:w-36 flex items-center">
              <img
                src="/logos/01_AIVI_Logo_Horizontal_Light_transparent.png"
                alt="AIVI Intelligence"
                className="h-7 w-auto object-contain transition-transform group-hover:scale-105"
              />
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            <div className="flex items-center gap-1 text-sm font-medium text-stone-600">
              <a
                href="#platforms"
                className="px-3.5 py-1.5 rounded-full hover:bg-stone-100 hover:text-stone-900 transition-colors"
              >
                Products
              </a>
              <a
                href="#why-aivi"
                className="px-3.5 py-1.5 rounded-full hover:bg-stone-100 hover:text-stone-900 transition-colors"
              >
                Why AIVI
              </a>
              <a
                href="#testimonials"
                className="px-3.5 py-1.5 rounded-full hover:bg-stone-100 hover:text-stone-900 transition-colors"
              >
                Customers
              </a>
              <Link
                href="/about"
                className="px-3.5 py-1.5 rounded-full hover:bg-stone-100 hover:text-stone-900 transition-colors"
              >
                Company
              </Link>
              <Link
                href="/contact"
                className="px-3.5 py-1.5 rounded-full hover:bg-stone-100 hover:text-stone-900 transition-colors"
              >
                Contact
              </Link>
            </div>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden sm:inline-block text-xs font-semibold text-stone-600 hover:text-stone-950 transition-colors"
            >
              Sign in
            </Link>

            <button
              onClick={onOpenDemo}
              className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-stone-950 hover:bg-stone-800 text-white font-semibold text-xs transition-all duration-200 shadow-sm hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Book demo</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-stone-600 hover:text-stone-950 hover:bg-stone-100"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-stone-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-lg">
            <nav className="flex flex-col space-y-1">
              <a
                href="#platforms"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-stone-700 hover:bg-stone-100"
              >
                Products
              </a>
              <a
                href="#why-aivi"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-stone-700 hover:bg-stone-100"
              >
                Why AIVI
              </a>
              <a
                href="#testimonials"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-stone-700 hover:bg-stone-100"
              >
                Customers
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
            <div className="pt-2 border-t border-stone-100">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDemo();
                }}
                className="w-full py-2.5 rounded-full bg-stone-950 text-white text-sm font-semibold text-center"
              >
                Book demo
              </button>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
