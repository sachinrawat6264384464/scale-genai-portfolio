"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown, ChevronRight, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DemoTrustedLogosGrid } from "@/components/BrandLogos";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

const COUNTRIES = [
  "United States",
  "United Kingdom",
  "Canada",
  "Germany",
  "France",
  "India",
  "Japan",
  "Singapore",
  "United Arab Emirates",
  "Australia",
];

const ORG_TYPES = [
  "Enterprise (1,000+ employees)",
  "Growth / Mid-Market Company",
  "AI Lab / Model Developer",
  "Federal / Defense / Public Sector",
  "Academic / Research Institution",
];

const REFERRAL_SOURCES = [
  "Search Engine",
  "Conference / Event",
  "Analyst Report",
  "Colleague / Referral",
  "Press / News",
  "Social Media",
];

export default function DemoPage() {
  useSmoothScroll();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    companyName: "",
    jobTitle: "",
    workEmail: "",
    country: "",
    orgType: "",
    referral: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "w-full h-[46px] rounded-[6px] border border-[#E2E2E2] bg-white px-4 text-[14px] text-[#111111] placeholder:text-[#8E8E93] focus:outline-none focus:border-black transition-colors";

  const selectClass =
    "w-full h-[46px] rounded-[6px] border border-[#E2E2E2] bg-white px-4 pr-10 text-[14px] text-[#111111] appearance-none focus:outline-none focus:border-black transition-colors cursor-pointer";

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <Navbar theme="light" />

      <main className="flex-1 pt-[68px]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Form Column */}
          <div className="lg:col-span-6 max-w-[580px]">
            <h1 className="text-[36px] sm:text-[42px] font-normal leading-[1.12] tracking-[-0.025em] text-[#111111]">
              Let&apos;s Build Together
            </h1>
            <p className="mt-3 text-[15px] text-neutral-600">
              Planning a custom SaaS platform, AI agent system, RAG assistant, or
              workflow automation? Book an engineering scope session with Kavya AI Solution.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-10 p-8 rounded-[12px] border border-emerald-200 bg-emerald-50/70 space-y-4"
              >
                <div className="inline-flex items-center gap-2 text-emerald-800 font-medium text-[18px]">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Request Received</span>
                </div>
                <p className="text-[14.5px] text-neutral-700 leading-relaxed">
                  Thank you, {formData.firstName || "there"}. A Kavya AI Solution
                  architect will reach out to{" "}
                  <span className="font-medium">
                    {formData.workEmail || "your work email"}
                  </span>{" "}
                  shortly to schedule your technical discovery walkthrough.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-[13px] font-medium underline underline-offset-4 text-[#111111] cursor-pointer"
                >
                  Submit another request
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-9 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    placeholder="First name*"
                    value={formData.firstName}
                    onChange={(e) =>
                      setFormData({ ...formData, firstName: e.target.value })
                    }
                    className={inputClass}
                  />
                  <input
                    required
                    type="text"
                    placeholder="Last name*"
                    value={formData.lastName}
                    onChange={(e) =>
                      setFormData({ ...formData, lastName: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    placeholder="Company name*"
                    value={formData.companyName}
                    onChange={(e) =>
                      setFormData({ ...formData, companyName: e.target.value })
                    }
                    className={inputClass}
                  />
                  <input
                    required
                    type="text"
                    placeholder="Job title*"
                    value={formData.jobTitle}
                    onChange={(e) =>
                      setFormData({ ...formData, jobTitle: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>

                <input
                  required
                  type="email"
                  placeholder="Work email*"
                  value={formData.workEmail}
                  onChange={(e) =>
                    setFormData({ ...formData, workEmail: e.target.value })
                  }
                  className={inputClass}
                />

                <div className="relative">
                  <select
                    required
                    value={formData.country}
                    onChange={(e) =>
                      setFormData({ ...formData, country: e.target.value })
                    }
                    className={selectClass}
                  >
                    <option value="" disabled>
                      Country*
                    </option>
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-black absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                <div className="relative">
                  <select
                    required
                    value={formData.orgType}
                    onChange={(e) =>
                      setFormData({ ...formData, orgType: e.target.value })
                    }
                    className={selectClass}
                  >
                    <option value="" disabled>
                      What best describes your company or organization?*
                    </option>
                    {ORG_TYPES.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-black absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                <div className="relative">
                  <select
                    required
                    value={formData.referral}
                    onChange={(e) =>
                      setFormData({ ...formData, referral: e.target.value })
                    }
                    className={selectClass}
                  >
                    <option value="" disabled>
                      How did you hear about Kavya AI Solution?*
                    </option>
                    {REFERRAL_SOURCES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-black absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                <p className="text-[12.5px] text-neutral-600 pt-2">
                  By submitting this form, your information will be processed in
                  accordance with our{" "}
                  <Link href="/demo" className="underline underline-offset-2 text-black">
                    Privacy Policy
                  </Link>
                  .
                </p>

                <button
                  type="submit"
                  className="group mt-3 inline-flex items-center bg-black hover:bg-neutral-800 text-white rounded-[6px] p-[3px] pl-5 gap-4 transition-colors cursor-pointer"
                >
                  <span className="text-[14px] font-medium">Submit</span>
                  <span className="w-9 h-9 rounded-[4px] bg-white text-black flex items-center justify-center">
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </button>
              </form>
            )}
          </div>

          {/* Right Slate-Blue Engineering Principle + Tech Stack Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 bg-[#7C92A8] rounded-[12px] p-8 sm:p-11 lg:p-12 text-[#1B222A] flex flex-col justify-between min-h-[580px]"
          >
            <div>
              <blockquote className="text-[22px] sm:text-[26px] font-normal leading-[1.35] tracking-[-0.015em] text-[#1B222A]">
                <span className="text-[#55697E] mr-1">&ldquo;</span>
                Real AI systems belong inside durable software architecture:
                multi-tenant databases, schema-checked APIs, grounded hybrid
                retrieval, and clean repository ownership from day one.
                <span className="text-[#55697E] ml-1">&rdquo;</span>
              </blockquote>

              <div className="mt-7">
                <div className="text-[13.5px] font-medium text-[#1B222A]">
                  Kavya AI Solution
                </div>
                <div className="text-[13px] text-[#354454]">
                  Innovate • Automate • Grow
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-[#1B222A]/15">
              <div className="font-mono text-[11px] tracking-[0.08em] uppercase text-center text-[#1B222A]/80 mb-8">
                CORE ENGINEERING STACK &amp; CAPABILITIES
              </div>
              <DemoTrustedLogosGrid />
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
