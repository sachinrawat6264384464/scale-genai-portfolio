"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ChevronRight } from "lucide-react";
import { HeroDiagram3D } from "@/components/HeroDiagram3D";
import { PartnerLogoMarquee } from "@/components/BrandLogos";

export function HeroSection() {
  const scrollToProcess = () => {
    const el = document.getElementById("process");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative bg-black text-white min-h-screen pt-[68px] flex flex-col justify-between overflow-hidden">
      {/* Subtle architectural hardware imagery blended softly behind the 3D scene */}
      <img
        src="/images/page-hardware.jpg"
        alt="Kavya AI Solution infrastructure backdrop"
        className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none select-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/65 to-black pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 lg:px-12 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center py-8 lg:py-0">
        {/* Left: 3D Isometric Infrastructure Diagram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 min-w-0 w-full flex items-center justify-center"
        >
          <HeroDiagram3D />
        </motion.div>

        {/* Right: Kavya AI Solution Headline, SaaS + AI Subcopy, Capability Marquee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 min-w-0 w-full flex flex-col justify-center lg:pl-4"
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400 mb-3">
            KAVYA AI SOLUTION · INNOVATE • AUTOMATE • GROW
          </div>
          <h1 className="text-[34px] sm:text-[42px] lg:text-[46px] font-normal leading-[1.09] tracking-[-0.025em] text-white max-w-[540px]">
            Reliable AI systems and SaaS platforms built for production.
          </h1>
          <p className="mt-5 text-[15.5px] leading-[1.6] text-neutral-300 max-w-[475px]">
            We architect custom SaaS platforms, autonomous AI agents, grounded
            RAG knowledge assistants, and intelligent workflow automation wired
            cleanly into your APIs, databases, and business operations.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href="/demo"
              className="group inline-flex items-center bg-white hover:bg-neutral-200 text-black rounded-[6px] p-[3px] pl-4 gap-3.5 transition-colors duration-200"
            >
              <span className="text-[13.5px] font-medium tracking-[-0.01em]">
                Start a Project
              </span>
              <span className="w-8 h-8 rounded-[4px] bg-black text-white flex items-center justify-center">
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
            <Link
              href="/services/saas-platform-development"
              className="text-[13.5px] font-medium text-neutral-300 hover:text-white transition-colors"
            >
              SaaS Platform Engineering →
            </Link>
          </div>

          <div className="mt-8">
            <PartnerLogoMarquee />
          </div>
        </motion.div>
      </div>

      {/* Bottom Right: Scroll to explore */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 lg:px-12 pb-7 flex justify-end">
        <button
          type="button"
          onClick={scrollToProcess}
          className="group inline-flex items-center gap-3 text-[13px] font-medium text-neutral-200 hover:text-white transition-colors cursor-pointer"
        >
          <span>Scroll to explore</span>
          <span className="w-9 h-9 rounded-[4px] border border-white/25 group-hover:border-white/60 transition-colors flex items-center justify-center">
            <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </span>
        </button>
      </div>
    </section>
  );
}
