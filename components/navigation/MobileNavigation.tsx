"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TopNavCategory } from "./navigation-data";
import { MobileAccordion } from "./MobileAccordion";

interface MobileNavigationProps {
  isOpen: boolean;
  items: TopNavCategory[];
  onClose: () => void;
}

export function MobileNavigation({
  isOpen,
  items,
  onClose,
}: MobileNavigationProps) {
  const [expandedId, setExpandedId] = useState<string | null>("services");

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="lg:hidden bg-[#111111] text-white border-b border-white/[0.08] shadow-2xl overflow-hidden"
        >
          <div className="max-h-[calc(100vh-68px)] overflow-y-auto px-5 sm:px-6 py-4">
            <div>
              {items.map((category) => (
                <MobileAccordion
                  key={category.id}
                  category={category}
                  isExpanded={expandedId === category.id}
                  onToggle={() =>
                    setExpandedId((prev) =>
                      prev === category.id ? null : category.id
                    )
                  }
                  onNavigate={onClose}
                />
              ))}
            </div>

            <div className="pt-5 pb-3">
              <Link
                href="/demo"
                onClick={onClose}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-white hover:bg-neutral-200 text-black text-[14px] font-medium rounded-[5px] transition-colors"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
