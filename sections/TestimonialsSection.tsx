"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/lib/content";
import { TestimonialBrandLogo } from "@/components/BrandLogos";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  const prev = () => setActiveIndex((i) => Math.max(0, i - 1));
  const next = () =>
    setActiveIndex((i) => Math.min(TESTIMONIALS.length - 1, i + 1));

  return (
    <section
      id="testimonials"
      className="bg-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-[1440px] mx-auto bg-[#A38F7A] text-[#111111] rounded-[16px] min-h-[580px] p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 relative">
        {/* Left Rail: Label, Logo Selector Stack, Prev/Next */}
        <div className="lg:col-span-3 flex flex-col justify-between gap-8">
          <div>
            <div className="font-mono text-[10.5px] leading-[1.45] tracking-[0.06em] uppercase text-[#111111]/85 mb-6">
              TRUSTED BY
              <br />
              INDUSTRY
              <br />
              LEADERS
            </div>

            <div className="flex lg:flex-col gap-2.5">
              {TESTIMONIALS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="relative w-[112px] h-[112px] rounded-[8px] border border-[#111111]/25 flex items-center justify-center p-3 overflow-hidden cursor-pointer"
                    aria-label={`View ${item.company} testimonial`}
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
                    <span className="relative z-10">
                      <TestimonialBrandLogo id={item.id} active={isActive} />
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
              aria-label="Previous testimonial"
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
              disabled={activeIndex === TESTIMONIALS.length - 1}
              aria-label="Next testimonial"
              className={`w-[52px] h-[52px] rounded-[6px] border border-[#111111]/25 flex items-center justify-center transition-colors cursor-pointer ${
                activeIndex === TESTIMONIALS.length - 1
                  ? "bg-transparent text-[#111111]/45 cursor-not-allowed"
                  : "bg-black text-white border-black hover:bg-neutral-800"
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Side: Indented Quote & Author Badge */}
        <div className="lg:col-span-9 flex flex-col justify-between pt-2 lg:pt-8">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={current.id}
              initial={{ opacity: 0, y: 18, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0, y: -14, clipPath: "inset(100% 0 0 0)" }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className={`font-normal leading-[1.2] tracking-[-0.025em] text-[#111111] ${
                current.quote.length > 260
                  ? "text-[26px] sm:text-[32px] lg:text-[36px]"
                  : "text-[28px] sm:text-[36px] lg:text-[42px]"
              }`}
            >
              <span className="inline-block w-16 sm:w-28" aria-hidden="true" />
              {current.quote}
            </motion.blockquote>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${current.id}-author`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="mt-12 flex flex-col items-end text-right"
            >
              <div className="text-[16px] font-normal text-[#111111]">
                {current.author}
              </div>
              <div className="mt-1.5 inline-flex items-center gap-1.5 bg-black text-[#E5E5E5] px-2.5 py-1 rounded-[4px] font-mono text-[10px] tracking-[0.08em] uppercase">
                <span className="text-[8px]">▼</span>
                <span>{current.roleBadge}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
