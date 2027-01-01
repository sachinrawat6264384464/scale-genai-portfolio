"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { DELIVERY_SHOWCASE } from "@/lib/content";
import { TestimonialBrandLogo } from "@/components/BrandLogos";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = DELIVERY_SHOWCASE[activeIndex];

  const prev = () => setActiveIndex((i) => Math.max(0, i - 1));
  const next = () =>
    setActiveIndex((i) => Math.min(DELIVERY_SHOWCASE.length - 1, i + 1));

  return (
    <section
      id="testimonials"
      className="bg-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-[1440px] mx-auto bg-[#A38F7A] text-[#111111] rounded-[16px] min-h-[580px] p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 relative">
        {/* Left Rail: Label, Pillar Selector Stack, Prev/Next */}
        <div className="lg:col-span-3 flex flex-col justify-between gap-8">
          <div>
            <div className="font-mono text-[10.5px] leading-[1.45] tracking-[0.06em] uppercase text-[#111111]/85 mb-6">
              CORE PRACTICE
              <br />
              CAPABILITIES
              <br />
              KAVYA AI SOLUTION
            </div>

            <div className="flex lg:flex-col gap-2.5">
              {DELIVERY_SHOWCASE.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="relative w-[132px] h-[92px] rounded-[8px] border border-[#111111]/25 flex items-center justify-start p-3.5 overflow-hidden cursor-pointer"
                    aria-label={`View ${item.title}`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="testimonialActiveBg"
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 32,
                        }}
                        className="absolute inset-0 bg-black rounded-[7px]"
                      />
                    )}
                    <span className="relative z-10 w-full">
                      <TestimonialBrandLogo
                        shortLabel={item.shortLabel}
                        tag={item.tag}
                        active={isActive}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              disabled={activeIndex === 0}
              aria-label="Previous capability"
              className={`w-[52px] h-[52px] rounded-[6px] border border-[#111111]/25 flex items-center justify-center transition-colors cursor-pointer ${
                activeIndex === 0
                  ? "bg-transparent text-[#111111]/45 cursor-not-allowed"
                  : "bg-black text-white border-black hover:bg-neutral-800"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              disabled={activeIndex === DELIVERY_SHOWCASE.length - 1}
              aria-label="Next capability"
              className={`w-[52px] h-[52px] rounded-[6px] border border-[#111111]/25 flex items-center justify-center transition-colors cursor-pointer ${
                activeIndex === DELIVERY_SHOWCASE.length - 1
                  ? "bg-transparent text-[#111111]/45 cursor-not-allowed"
                  : "bg-black text-white border-black hover:bg-neutral-800"
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Column: Editorial Copy + Curated Photo Showcase */}
        <div className="lg:col-span-9 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-center"
            >
              <div className="xl:col-span-7">
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#111111]/75 mb-3">
                  {current.tag}
                </div>
                <h3 className="text-[28px] sm:text-[34px] font-normal leading-[1.16] tracking-[-0.02em] text-[#111111]">
                  {current.title}
                </h3>
                <p className="mt-5 text-[15.5px] leading-[1.65] text-[#1B1917]">
                  {current.summary}
                </p>

                <ul className="mt-6 space-y-2.5 text-[14px] text-[#111111]">
                  {current.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 mt-1 shrink-0 text-[#111111]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={current.href}
                  className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-[8px] bg-black text-white text-[13.5px] font-medium hover:bg-neutral-800 transition-colors"
                >
                  <span>{current.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="xl:col-span-5">
                <div className="rounded-[12px] overflow-hidden border border-black/15 aspect-[4/3] bg-black shadow-xl">
                  <img
                    src={current.image}
                    alt={current.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
