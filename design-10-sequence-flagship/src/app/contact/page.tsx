"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare, ShieldCheck, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { COMPANY_DETAILS, PRODUCTS_CATALOG, SERVICES_LIST } from "@/lib/data";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    interest: "Hack My Website (DAST Audit)",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#1A1918] font-sans antialiased selection:bg-[#1A1918] selection:text-white">
      <Navbar />

      <main className="py-16 sm:py-24 space-y-16">
        
        {/* Header Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E2DDD5] text-xs font-mono text-[#57534E] shadow-2xs">
            <span className="size-2 rounded-full bg-accent-500" />
            <span className="font-bold text-[#141312]">DIRECT ENGAGEMENT</span>
            <span className="text-[#807B72]">· FOUNDING TEAM</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-normal text-[#141312] tracking-tight leading-[1.08]">
            Get in touch with <br />
            <span className="italic font-serif text-accent-600">AIVI Intelligence.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-3xl font-normal">
            Whether you are requesting an enterprise cybersecurity audit, onboarding a hospital onto CareOS, or deploying Campus OS for your college batch, our leadership team is here to assist.
          </p>
        </section>

        {/* 2-Column Contact Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
            
            {/* Left Column: Direct Contact & Office Details (5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Direct Details Card */}
              <div className="editorial-card rounded-3xl p-8 space-y-6">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#807B72]">
                  COMMUNICATION CHANNELS
                </h3>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <div className="size-8 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-accent-600 shrink-0">
                      <Mail className="size-4" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] text-[#807B72]">Official Email</div>
                      <a href={`mailto:${COMPANY_DETAILS.email}`} className="font-bold text-[#141312] hover:underline">
                        {COMPANY_DETAILS.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="size-8 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0">
                      <Phone className="size-4" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] text-[#807B72]">Phone / WhatsApp</div>
                      <a href={`https://wa.me/919170750000`} target="_blank" rel="noreferrer" className="font-bold text-[#141312] hover:underline">
                        {COMPANY_DETAILS.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="size-8 rounded-xl bg-stone-100 border border-stone-200 flex items-center justify-center text-[#141312] shrink-0">
                      <MapPin className="size-4" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] text-[#807B72]">Registered HQ Address</div>
                      <div className="text-xs text-[#57534E] leading-relaxed">
                        {COMPANY_DETAILS.address}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Corporate Disclosures Card */}
              <div className="editorial-card rounded-3xl p-8 space-y-4">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#807B72]">
                  STATUTORY DISCLOSURES
                </h3>
                <div className="text-xs font-mono text-[#57534E] space-y-2">
                  <div className="flex justify-between border-b border-[#EFECE4] pb-1.5">
                    <span>CIN:</span>
                    <strong className="text-[#141312]">{COMPANY_DETAILS.cin}</strong>
                  </div>
                  <div className="flex justify-between border-b border-[#EFECE4] pb-1.5">
                    <span>DPIIT Startup India:</span>
                    <strong className="text-emerald-700">{COMPANY_DETAILS.dpiitNumber}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>UDYAM MSME:</span>
                    <strong className="text-[#141312]">{COMPANY_DETAILS.udyam}</strong>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Inquiry Form (7 Cols) */}
            <div className="lg:col-span-7">
              <div className="editorial-card rounded-3xl p-8 sm:p-10 space-y-6">
                
                {submitted ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="size-12 rounded-full bg-emerald-100 text-emerald-800 mx-auto flex items-center justify-center">
                      <CheckCircle2 className="size-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#141312]">Inquiry Received</h3>
                    <p className="text-xs sm:text-sm text-[#57534E] max-w-sm mx-auto">
                      Thank you for reaching out to AIVI Intelligence. Our founding team will review your requirements and respond within 4 business hours.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-xs font-mono font-bold text-accent-600 hover:underline pt-2"
                    >
                      Send another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-1">
                      <h2 className="text-2xl font-bold text-[#141312]">
                        Request Enterprise Consultation
                      </h2>
                      <p className="text-xs text-[#57534E]">
                        Fill out this brief form and our technical leadership will connect directly.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div className="space-y-1.5">
                        <label className="font-mono font-bold text-[#45423D]">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Dr. Rajesh Sharma"
                          className="w-full px-4 py-3 rounded-xl bg-[#FAF9F5] border border-[#E5E2D8] text-[#141312] focus:outline-none focus:border-accent-500 focus:bg-white transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="font-mono font-bold text-[#45423D]">Work Email *</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. rajesh@institution.in"
                          className="w-full px-4 py-3 rounded-xl bg-[#FAF9F5] border border-[#E5E2D8] text-[#141312] focus:outline-none focus:border-accent-500 focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div className="space-y-1.5">
                        <label className="font-mono font-bold text-[#45423D]">Phone / WhatsApp *</label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full px-4 py-3 rounded-xl bg-[#FAF9F5] border border-[#E5E2D8] text-[#141312] focus:outline-none focus:border-accent-500 focus:bg-white transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="font-mono font-bold text-[#45423D]">Organization Name *</label>
                        <input
                          type="text"
                          required
                          value={formData.organization}
                          onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                          placeholder="e.g. Kanpur Medical Center"
                          className="w-full px-4 py-3 rounded-xl bg-[#FAF9F5] border border-[#E5E2D8] text-[#141312] focus:outline-none focus:border-accent-500 focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <label className="font-mono font-bold text-[#45423D]">Platform / Service of Interest *</label>
                      <select
                        value={formData.interest}
                        onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF9F5] border border-[#E5E2D8] text-[#141312] focus:outline-none focus:border-accent-500 focus:bg-white transition-all"
                      >
                        <option value="Hack My Website (DAST Audit)">Hack My Website (200+ DAST Security Checks)</option>
                        <option value="AIVI Campus OS (Indic Voice AI)">AIVI Campus OS (Placement Command Center &amp; Voice Mock)</option>
                        <option value="AIVI CareOS (Hospital HMS)">AIVI CareOS (ABDM M1/M2/M3 Hospital System)</option>
                        <option value="RankMind AI (GEO AI Visibility)">RankMind AI (AI Search &amp; GEO Citation Tracking)</option>
                        <option value="NYAYA-DRAFT (Legal AI)">NYAYA-DRAFT (High Court BNS Pleadings)</option>
                        <option value="Enterprise Pilot Integration">Custom Sovereign Pilot Deployment</option>
                      </select>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <label className="font-mono font-bold text-[#45423D]">Project Requirements &amp; Scope</label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Please describe your timeline, student cohort size, hospital bed count, or security requirements..."
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF9F5] border border-[#E5E2D8] text-[#141312] focus:outline-none focus:border-accent-500 focus:bg-white transition-all"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-full bg-[#141312] hover:bg-[#2B2926] text-white text-xs sm:text-sm font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="size-4" />
                      <span>Submit Enterprise Inquiry</span>
                    </button>
                  </form>
                )}

              </div>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

