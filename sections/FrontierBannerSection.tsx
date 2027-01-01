"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function FrontierBannerSection() {
  return (
    <section className="bg-white text-[#111111] py-20 lg:py-28">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 mb-4">
            FULL-STACK AI &amp; SAAS ARCHITECTURE
          </div>
          <h2 className="text-[32px] sm:text-[38px] lg:text-[42px] font-normal leading-[1.15] tracking-[-0.025em] max-w-[560px]">
            Leverage frontier models where reasoning counts, and deterministic
            software everywhere else.
          </h2>
          <p className="mt-5 text-[15.5px] leading-[1.65] text-neutral-700 max-w-[500px]">
            Kavya AI Solution builds complete B2B SaaS products, multi-agent
            backends, and RAG knowledge engines around clean relational schemas
            and typed APIs—so reliability never depends on luck.
          </p>

          <Link
            href="/services/saas-platform-development"
            className="group inline-flex items-center gap-2 mt-7 text-[14px] font-medium text-[#111111] hover:text-black"
          >
            <span>Explore SaaS &amp; Custom Engineering</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 18 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="rounded-[16px] overflow-hidden border border-black/10 shadow-xl aspect-[16/10] bg-neutral-100 relative group">
            <img
              src="/images/page-collab-2.jpg"
              alt="Kavya AI Solution engineers reviewing SaaS and AI system architecture"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 via-black/30 to-transparent text-white flex items-center justify-between">
              <span className="text-[13.5px] font-medium">
                SaaS Products · AI Agents · Enterprise RAG
              </span>
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-neutral-300">
                100% Owned Codebase
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
