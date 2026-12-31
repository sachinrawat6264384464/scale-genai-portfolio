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
            <h2 className="text-[32px] sm:text-[38px] lg:text-[42px] font-normal leading-[1.14] tracking-[-0.025em] max-w-[440px]">
              Security that holds up to government standards
            </h2>

            <button
              type="button"
              onClick={() => setShowDetails((prev) => !prev)}
              className="mt-14 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#111111] hover:opacity-70 transition-opacity cursor-pointer"
            >
              <span>View safety standards</span>
              <span>{showDetails ? "−" : "+"}</span>
            </button>
          </div>

          {/* Right Stacked Compliance Pills */}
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

        {/* Optional expandable compliance detail drawer */}
        <AnimatePresence>
          {showDetails && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mt-8"
            >
              <div className="bg-white/60 backdrop-blur-sm border border-black/10 rounded-[10px] p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-[13px]">
                <div>
                  <div className="font-semibold mb-1">DoD IL4 Provisional</div>
                  <p className="text-neutral-700">
                    Authorized for Controlled Unclassified Information (CUI) in
                    defense workloads.
                  </p>
                </div>
                <div>
                  <div className="font-semibold mb-1">SOC 2 Type II</div>
                  <p className="text-neutral-700">
                    Continuous third-party audited security, availability, and
                    confidentiality controls.
                  </p>
                </div>
                <div>
                  <div className="font-semibold mb-1">ISO 27001</div>
                  <p className="text-neutral-700">
                    Certified global information security management system
                    across all SGP services.
                  </p>
                </div>
                <div>
                  <div className="font-semibold mb-1">FedRAMP High</div>
                  <p className="text-neutral-700">
                    Meets the federal government’s highest standard for sensitive
                    cloud data protection.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Wide Rounded-Top Military Operations Photo */}
        <div className="mt-14 rounded-t-[16px] overflow-hidden bg-black h-[320px] sm:h-[440px] lg:h-[520px] relative">
          <img
            src="/images/security-ops.jpg"
            alt="Defense communications specialist operating secure laptop"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
