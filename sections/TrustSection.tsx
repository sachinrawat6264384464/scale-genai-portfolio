"use client";

import React from "react";
import { motion } from "framer-motion";
import { TRUST_CARDS } from "@/lib/content";

export function TrustSection() {
  return (
    <section id="trust" className="bg-[#193823] text-white py-24 lg:py-32 px-6 lg:px-14">
      <div className="max-w-[1280px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-[28px] sm:text-[34px] lg:text-[38px] xl:text-[41px] font-normal leading-[1.15] tracking-[-0.025em] text-center max-w-[1340px] mx-auto mb-14 lg:mb-16"
        >
          Agents are easy to build and hard to trust. (That’s where we come in.)
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TRUST_CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="bg-[#2C4936] hover:bg-[#31523D] border border-white/[0.06] rounded-[10px] p-9 min-h-[405px] flex flex-col justify-between transition-colors"
            >
              <h3 className="text-[22px] font-normal leading-[1.25] tracking-[-0.015em] text-white pt-14">
                {card.title}
              </h3>

              <p className="text-[13.5px] leading-[1.6] text-white/80 mt-16">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
