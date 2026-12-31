"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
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
      <div className="max-w-[1440px] w-full mx-auto px-6 lg:px-12 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center py-8 lg:py-0">
        {/* Left: 3D Isometric Infrastructure Diagram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 min-w-0 w-full flex items-center justify-center"
        >
          <HeroDiagram3D />
        </motion.div>

        {/* Right: Headline, Subcopy, Partner Marquee */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 min-w-0 w-full flex flex-col justify-center lg:pl-4"
        >
          <h1 className="text-[34px] sm:text-[42px] lg:text-[44px] font-normal leading-[1.1] tracking-[-0.025em] text-white max-w-[540px]">
            Reliable infrastructure is at the core of what we do.
          </h1>
          <p className="mt-5 text-[15.5px] leading-[1.55] text-neutral-400 max-w-[460px]">
            Scale GenerativeAI Portfolio gives teams the tools to build, deploy,
            and continuously improve agents that reason over your data, run
            reliably at scale, and get smarter every time they&apos;re used.
          </p>

          <div className="mt-10">
            <PartnerLogoMarquee />
          </div>
        </motion.div>
      </div>

      {/* Bottom Right: Scroll to explore */}
      <div className="max-w-[1440px] w-full mx-auto px-6 lg:px-12 pb-7 flex justify-end">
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
