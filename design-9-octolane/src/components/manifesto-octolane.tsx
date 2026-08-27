"use client";

import React from "react";
import { Sparkles } from "lucide-react";

export function ManifestoOctolane() {
  return (
    <section
      id="manifesto"
      className="py-24 sm:py-36 bg-white text-ink-900 border-t border-b border-black/[0.06]"
    >
      <div className="max-w-2xl mx-auto px-6 sm:px-8 space-y-10 text-left">
        
        {/* Emblem Marker */}
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-xl bg-black/[0.04] border border-black/[0.08] flex items-center justify-center text-ink-900">
            <Sparkles className="size-4 text-[#F76B15]" />
          </div>
          <span className="font-code text-xs uppercase tracking-widest text-ink-400">
            The Sovereign Intelligence Manifesto
          </span>
        </div>

        {/* Manifesto Content (Octolane 1:1 Flow) */}
        <div className="space-y-6 text-base sm:text-[17px] font-normal leading-[1.75] text-ink-700 font-sans">
          <p className="text-lg sm:text-[19px] font-normal text-ink-900 leading-relaxed font-sans">
            Throughout history, humanity has learned how to preserve knowledge, accumulate capital, and scale computation. One form of intelligence has remained remarkably difficult to accumulate: <strong>human judgment</strong>.
          </p>

          <p>
            Every organization records what happened. Security scans finish. Resumes are parsed. Prescriptions are written. Court petitions are filed. What rarely survives is the reasoning behind those decisions — why one vulnerability was prioritized over another, why an Indic speech prompt unlocked a student&apos;s interview confidence, or why an exception was granted. Those moments of judgment are usually discussed, then lost.
          </p>

          <blockquote className="p-6 rounded-2xl bg-[#F7F8FA] border-l-2 border-[#F76B15] text-lg sm:text-xl font-editorial text-ink-900 italic my-6">
            &ldquo;Knowledge can be preserved. Sovereign judgment rarely survives.&rdquo;
          </blockquote>

          <p>
            Recent advances in AI make it possible to learn from more than raw information alone. Systems can begin learning from decisions, actions, and outcomes as they happen in production. That kind of learning demands the right environment: decisions must happen every day, outcomes must be measurable, and compliance feedback must be continuous.
          </p>

          <p>
            Our sovereign product suite — spanning <strong>Hack My Website</strong>, <strong>Campus OS</strong>, <strong>RankMind AI</strong>, <strong>NYAYA-DRAFT</strong>, and <strong>AIVI CareOS</strong> — learns how elite Indian engineering, education, and legal teams recognize opportunities, evaluate tradeoffs, and remediate risk.
          </p>

          <p className="text-ink-900 font-medium">
            The world&apos;s best judgment shouldn&apos;t be limited to the people who possess it. That is why <strong>AIVI Intelligence</strong> exists.
          </p>
        </div>

      </div>
    </section>
  );
}
