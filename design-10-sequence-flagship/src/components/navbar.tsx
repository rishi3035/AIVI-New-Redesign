"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X, ShieldCheck } from "lucide-react";
import { NAV_LINKS } from "@/lib/data";

interface NavbarProps {
  onOpenDemo?: (productName?: string) => void;
}

export function Navbar({ onOpenDemo }: NavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#FAFAF7]/90 backdrop-blur-md border-b border-[#E5E2D8] text-[#141312] transition-all">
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
          <nav className="hidden lg:flex items-center gap-6 text-xs font-medium text-[#57534E]">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`transition-colors py-1 ${
                    isActive
                      ? "text-[#141312] font-bold border-b-2 border-accent-500"
                      : "hover:text-[#141312]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Action Cluster */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onOpenDemo?.()}
            className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full bg-[#141312] hover:bg-[#2B2926] text-white text-xs font-bold transition-all shadow-sm active:scale-95"
          >
            <span>Request Sandbox</span>
            <ArrowRight className="size-3.5" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#57534E] hover:text-[#141312]"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAFAF7] border-b border-[#E5E2D8] px-4 py-4 space-y-2 text-xs font-medium text-[#57534E]">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2 ${
                  isActive ? "text-[#141312] font-bold text-accent-600" : "hover:text-[#141312]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
