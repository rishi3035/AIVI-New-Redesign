"use client";

import React from "react";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";

export function TestimonialsEditorial() {
  return (
    <section className="py-20 sm:py-28 bg-[#FAFAF7] border-b border-[#E7E5DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="max-w-3xl text-left space-y-3">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#807B72]">
            VERIFIED INDUSTRY PERSPECTIVES
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-normal text-[#141312] tracking-tight">
            Trusted by architects, deans, <br />
            <span className="italic font-serif">and enterprise operators.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="editorial-card rounded-3xl p-8 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-3.5 fill-amber-500" />
                  ))}
                </div>

                <p className="text-sm font-serif text-[#141312] leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#EFECE4]">
                <div className="text-sm font-bold text-[#141312]">{t.name}</div>
                <div className="text-xs font-mono text-[#807B72]">{t.role} · {t.company}</div>
                <div className="mt-2 text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded w-fit">
                  Verified: {t.product}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
