"use client";

import React from "react";
import { motion } from "framer-motion";
import { TRUST_CARDS } from "@/lib/content";

export function TrustSection() {
  return (
    <section id="trust" className="bg-[#193823] text-white py-24 lg:py-32 px-6 lg:px-14">
      <div className="max-w-[1280px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-[920px] mx-auto mb-14 lg:mb-16"
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-emerald-200/75 mb-3">
            WHAT KAVYA AI SOLUTION DELIVERS
          </div>
          <h2 className="text-[28px] sm:text-[34px] lg:text-[38px] xl:text-[42px] font-normal leading-[1.15] tracking-[-0.025em]">
            Agents are easy to demo and hard to trust in production. That is what
            we engineer around.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TRUST_CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group bg-[#24432F] hover:bg-[#2B4E37] border border-white/[0.08] rounded-[12px] overflow-hidden flex flex-col justify-between transition-all"
            >
              <div className="h-44 overflow-hidden bg-black/30 relative">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#24432F] via-transparent to-transparent" />
              </div>

              <div className="p-8 pt-4 flex-1 flex flex-col justify-between">
                <h3 className="text-[22px] font-normal leading-[1.25] tracking-[-0.015em] text-white">
                  {card.title}
                </h3>

                <p className="text-[13.5px] leading-[1.6] text-white/80 mt-6">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
