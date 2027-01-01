"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { STACK_CARDS } from "@/lib/content";
import { StackDiagram3D } from "@/components/StackDiagram3D";

export function StackOwnershipSection() {
  return (
    <section id="stack" className="bg-black text-white px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-[1440px] mx-auto bg-[#161616] rounded-[16px] border border-white/[0.06] px-6 sm:px-10 lg:px-14 py-14 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sticky Left Header + True 3D Isometric Diagram */}
          <div className="lg:col-span-8 lg:sticky lg:top-20 relative min-w-0">
            <div className="max-w-[460px] relative z-10">
              <h2 className="text-[36px] sm:text-[42px] lg:text-[46px] font-normal leading-[1.08] tracking-[-0.025em] text-white">
                You own the platform.
                <br />
                Kavya builds inside your stack.
              </h2>
              <p className="mt-5 text-[14.5px] leading-[1.6] text-neutral-400 max-w-[340px]">
                Every SaaS platform, AI agent, and integration runs in your own
                cloud repository with clean APIs and zero vendor lock-in.
              </p>
              <Link
                href="/services/custom-ai-applications"
                className="group inline-flex items-center gap-2 mt-5 text-[13.5px] font-medium text-neutral-200 hover:text-white transition-colors"
              >
                <span>See Custom AI Development</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="mt-2 lg:mt-0 lg:pl-14 flex items-center justify-center">
              <StackDiagram3D />
            </div>
          </div>

          {/* Right Stacked Cards */}
          <div className="lg:col-span-4 space-y-5 min-w-0">
            {STACK_CARDS.map((card, i) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-[#212121] hover:bg-[#262626] border border-white/[0.06] hover:border-white/[0.18] transition-all rounded-[10px] p-8 min-h-[260px] flex flex-col justify-between"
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
