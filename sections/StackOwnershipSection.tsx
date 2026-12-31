"use client";

import React from "react";
import { motion } from "framer-motion";
import { STACK_CARDS } from "@/lib/content";
import { StackDiagram3D } from "@/components/StackDiagram3D";

export function StackOwnershipSection() {
  return (
    <section id="stack" className="bg-black text-white px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-[1440px] mx-auto bg-[#161616] rounded-[16px] border border-white/[0.06] px-6 sm:px-10 lg:px-14 py-14 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sticky Left Header + True 3D Isometric Diagram */}
          <div className="lg:col-span-8 lg:sticky lg:top-20 relative min-w-0">
            <div className="max-w-[440px] relative z-10">
              <h2 className="text-[36px] sm:text-[42px] lg:text-[46px] font-normal leading-[1.08] tracking-[-0.025em] text-white">
                You own the stack.
                <br />
                Scale works inside it.
              </h2>
              <p className="mt-5 text-[14.5px] leading-[1.6] text-neutral-400 max-w-[300px]">
                SGP works agnostically across your current tools, frameworks and
                models. No migrating. No switch in providers.
              </p>
            </div>

            <div className="mt-4 lg:-mt-20 lg:pl-8 flex items-center justify-center">
              <StackDiagram3D />
            </div>
          </div>

          {/* Right Stacked Cards */}
          <div className="lg:col-span-4 space-y-5 min-w-0">
            {STACK_CARDS.map((card, i) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-[#212121] hover:bg-[#262626] border border-white/[0.06] hover:border-white/[0.14] transition-colors rounded-[10px] p-8 min-h-[260px] flex flex-col justify-between"
              >
                <div className="flex items-start justify-between">
                  <h3 className="text-[21px] font-normal tracking-[-0.015em] text-white">
                    {card.title}
                  </h3>
                  <span
                    className="inline-block w-3.5 h-3.5"
                    style={{
                      backgroundColor: card.color,
                      clipPath: "polygon(0 0, 100% 0, 100% 100%)",
                    }}
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-12 text-[14px] leading-[1.6] text-neutral-300">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
