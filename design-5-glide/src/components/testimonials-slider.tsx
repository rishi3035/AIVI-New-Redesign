"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";

export function TestimonialsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const activeTestimonial = TESTIMONIALS[currentIndex];

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-white border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 text-left">
          <div className="space-y-2 max-w-lg">
            <div className="text-xs font-semibold uppercase tracking-wider text-stone-500 font-mono">
              PROVEN RESULTS
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-950 tracking-tight">
              Made for leaders who know their business
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              className="size-10 rounded-full border border-stone-300 bg-white hover:bg-stone-100 flex items-center justify-center text-stone-800 shadow-2xs transition-colors"
              aria-label="Previous Testimonial"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              onClick={next}
              className="size-10 rounded-full border border-stone-300 bg-white hover:bg-stone-100 flex items-center justify-center text-stone-800 shadow-2xs transition-colors"
              aria-label="Next Testimonial"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        {/* Featured Glide Testimonial Showcase Card */}
        <div className="rounded-3xl bg-gradient-to-br from-stone-900 via-stone-950 to-black text-white p-8 sm:p-12 lg:p-16 border border-stone-800 shadow-2xl relative overflow-hidden text-left">
          
          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="size-4 fill-amber-400" />
              ))}
            </div>

            <p className="text-xl sm:text-3xl font-serif leading-relaxed text-stone-100 font-normal">
              &ldquo;{activeTestimonial.quote}&rdquo;
            </p>

            <div className="pt-4 border-t border-stone-800 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-base font-bold text-white">
                  {activeTestimonial.name}
                </div>
                <div className="text-xs text-stone-400 font-mono">
                  {activeTestimonial.role} · {activeTestimonial.company}
                </div>
              </div>

              <div className="px-3.5 py-1.5 rounded-full bg-stone-900 border border-stone-800 text-xs font-mono text-emerald-400">
                Verified Enterprise Product: {activeTestimonial.product}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
