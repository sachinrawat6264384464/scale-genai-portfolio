"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function FrontierBannerSection() {
  return (
    <section className="bg-white text-[#111111] py-24 lg:py-32">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <h2 className="text-[32px] sm:text-[38px] lg:text-[42px] font-normal leading-[1.15] tracking-[-0.025em] max-w-[540px]">
            Leverage the frontier where you need to, and open weight models where
            you can.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 lg:col-start-8 pt-1"
        >
          <p className="text-[15px] leading-[1.6] text-neutral-700 max-w-[430px]">
            Scale Post-Training turns open-weight models into specialists,
            giving you control and performance at a fraction of the cost of
            frontier models.
          </p>

          <Link
            href="/demo"
            className="group inline-flex items-center gap-2 mt-7 text-[14px] font-medium text-[#111111] hover:text-black"
          >
            <span>Talk to our team</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
