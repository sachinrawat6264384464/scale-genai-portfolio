"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TopNavCategory } from "./navigation-data";
import { MegaMenuSection } from "./MegaMenuSection";

interface MegaMenuProps {
  activeItem: TopNavCategory | undefined;
  onMouseEnter: () => void;
  onClose: () => void;
}

export function MegaMenu({
  activeItem,
  onMouseEnter,
  onClose,
}: MegaMenuProps) {
  return (
    <AnimatePresence mode="wait">
      {activeItem && (
        <motion.div
          key={activeItem.id}
          id={`mega-menu-${activeItem.id}`}
          role="region"
          aria-label={`${activeItem.label} navigation menu`}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          onMouseEnter={onMouseEnter}
          className="hidden lg:block bg-[#111111] text-white border-b border-white/[0.08] shadow-[0_28px_70px_rgba(0,0,0,0.75)]"
        >
          <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-9 lg:py-10 grid grid-cols-12 gap-8 xl:gap-10 items-start">
            {/* Left Navigation Columns */}
            <div
              className={
                activeItem.layout === "multi-group"
                  ? "col-span-8 grid grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-7 pr-4"
                  : activeItem.layout === "described-list"
                  ? "col-span-7 xl:col-span-8 pr-4"
                  : "col-span-7 grid grid-cols-2 gap-12 pl-4 xl:pl-10 pr-4"
              }
            >
              {activeItem.groups.map((group) => (
                <MegaMenuSection
                  key={group.id}
                  group={group}
                  layout={activeItem.layout}
                  onNavigate={onClose}
                />
              ))}
            </div>

            {/* Right Editorial Visual Banner */}
            <div
              className={
                activeItem.layout === "multi-group"
                  ? "col-span-4"
                  : activeItem.layout === "described-list"
                  ? "col-span-5 xl:col-span-4"
                  : "col-span-5"
              }
            >
              <Link
                href={activeItem.banner.ctaHref}
                onClick={onClose}
                className="group block rounded-[10px] overflow-hidden border border-white/[0.08] bg-[#161616] hover:border-white/[0.18] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-white/60"
              >
                <div className="relative h-[165px] xl:h-[185px] overflow-hidden bg-[#0D0D0F]">
                  <img
                    src={activeItem.banner.imageSrc}
                    alt={activeItem.banner.imageAlt}
                    className="w-full h-full object-cover opacity-85 group-hover:scale-[1.03] group-hover:opacity-100 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-[#161616]/25 to-transparent" />
                  <span className="absolute top-3.5 left-4 font-mono text-[10px] uppercase tracking-[0.1em] text-neutral-300 bg-black/60 backdrop-blur-sm border border-white/10 px-2.5 py-1 rounded-[4px]">
                    {activeItem.banner.eyebrow}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-[16px] font-normal leading-[1.3] tracking-[-0.015em] text-white">
                    {activeItem.banner.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-[1.5] text-neutral-400 line-clamp-2">
                    {activeItem.banner.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-neutral-200 group-hover:text-white transition-colors">
                    <span>{activeItem.banner.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
