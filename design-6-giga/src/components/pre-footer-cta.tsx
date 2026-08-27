"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

interface PreFooterCtaProps {
  onOpenDemo: () => void;
}

export function PreFooterCta({ onOpenDemo }: PreFooterCtaProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section className="py-24 bg-[#060606] text-white border-b border-white/10 text-center relative overflow-hidden">
      
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold uppercase">
            <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>GET A PERSONALIZED SOVEREIGN DEMO</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
            See what AIVI would improve first
          </h2>

          <p className="text-sm sm:text-base text-stone-400 max-w-xl mx-auto font-normal leading-relaxed">
            Tell us the KPI you want to improve, and we will show you what an agent would own, what systems it touches, and how we measure verified success.
          </p>
        </div>

        {/* Giga Interactive Pill Input Form */}
        <div className="max-w-md mx-auto">
          {submitted ? (
            <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-800/60 font-mono text-xs text-emerald-300 flex items-center justify-center gap-2">
              <CheckCircle2 className="size-4 text-emerald-400" />
              <span>Request received. Our founding engineers will contact {email} within 2 hours.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="relative flex items-center">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your enterprise or university email..."
                className="w-full h-14 pl-6 pr-14 rounded-full bg-white/[0.07] border border-white/15 focus:border-white/40 text-sm text-white placeholder:text-stone-500 backdrop-blur-2xl outline-hidden transition-all shadow-inner"
              />
              <button
                type="submit"
                className="absolute right-2 size-10 rounded-full bg-white hover:bg-emerald-400 hover:text-black text-black flex items-center justify-center transition-all group"
                aria-label="Submit email"
              >
                <ArrowRight className="size-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </form>
          )}
        </div>

        <div className="pt-2">
          <button
            onClick={onOpenDemo}
            className="text-xs font-mono text-stone-400 hover:text-white underline underline-offset-4 transition-colors"
          >
            Or schedule a direct architecture consultation ➔
          </button>
        </div>

      </div>
    </section>
  );
}
