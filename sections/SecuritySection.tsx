"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SECURITY_BADGES } from "@/lib/content";

export function SecuritySection() {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <section id="security" className="bg-[#C8C8C8] text-[#111111] pt-24 pb-0">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Left Heading + Trigger */}
          <div className="md:col-span-6">
            <h2 className="text-[32px] sm:text-[38px] lg:text-[42px] font-normal leading-[1.14] tracking-[-0.025em] max-w-[460px]">
              Security, privacy, and access control engineered from day one
            </h2>

            <button
              type="button"
              onClick={() => setShowDetails((prev) => !prev)}
              className="mt-14 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#111111] hover:opacity-70 transition-opacity cursor-pointer"
            >
              <span>View architecture safeguards</span>
              <span>{showDetails ? "−" : "+"}</span>
            </button>
          </div>

          {/* Right Stacked Security Architecture Pills */}
          <div className="md:col-span-5 md:col-start-8 flex flex-col items-start gap-2.5">
            {SECURITY_BADGES.map((badge) => (
              <span
                key={badge}
                className="inline-block border border-[#111111]/35 rounded-[6px] px-4 py-1.5 text-[13.5px] text-[#111111]"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

        {/* Expandable Security Architecture Drawer */}
        <AnimatePresence>
          {showDetails && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mt-8"
            >
              <div className="bg-white/70 backdrop-blur-sm border border-black/10 rounded-[10px] p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-[13px]">
                <div>
                  <div className="font-semibold mb-1">Private Cloud Deployment</div>
                  <p className="text-neutral-700">
                    Deploy cleanly into your AWS, GCP, Azure, or Vercel account
                    with scoped secrets and VPC isolation.
                  </p>
                </div>
                <div>
                  <div className="font-semibold mb-1">Role-Based Access</div>
                  <p className="text-neutral-700">
                    Every RAG retrieval query and tool call respects workspace
                    tenancy and authenticated user scopes.
                  </p>
                </div>
                <div>
                  <div className="font-semibold mb-1">Zero Training Retention</div>
                  <p className="text-neutral-700">
                    API configurations keep proprietary business records isolated
                    from public foundation model training.
                  </p>
                </div>
                <div>
                  <div className="font-semibold mb-1">Full Audit Traces</div>
                  <p className="text-neutral-700">
                    Inspect structured inputs, retrieved chunks, latency, and
                    approved mutations per execution run.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Wide Rounded-Top Enterprise Infrastructure Image */}
        <div className="mt-14 rounded-t-[16px] overflow-hidden bg-black h-[320px] sm:h-[440px] lg:h-[520px] relative">
          <img
            src="/images/page-servers.jpg"
            alt="Isolated enterprise infrastructure corridor engineered by Kavya AI Solution"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-8 sm:p-10">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-300">
              TENANT-ISOLATED INFRASTRUCTURE · PARAMETERIZED APIS · FULL CODE OWNERSHIP
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
