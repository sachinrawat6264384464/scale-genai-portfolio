"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_ITEMS, NavItem } from "@/lib/content";
import { ScaleWordmark } from "./BrandLogos";
import { useScrollDirection } from "@/hooks/useScrollDirection";

interface NavbarProps {
  theme?: "dark" | "light";
}

function LaptopEvalCard() {
  return (
    <div className="relative w-full h-[220px] rounded-[8px] bg-gradient-to-b from-[#1a1a1a] to-[#111111] border border-white/[0.06] overflow-hidden flex items-end justify-center pt-5">
      {/* Desk trapezoid */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[82%] h-[96px] bg-gradient-to-b from-[#3A3A3A] to-[#262626]"
        style={{ clipPath: "polygon(12% 0%, 88% 0%, 100% 100%, 0% 100%)" }}
      />
      {/* Laptop frame */}
      <div className="relative z-10 w-[235px] mb-2">
        <div className="bg-[#0B0B0D] border border-white/15 rounded-t-[8px] p-2.5 shadow-2xl">
          <div className="flex items-center justify-between text-[7px] text-neutral-400 mb-2">
            <span>Financial Services Copilot: Variant 1.13</span>
            <span className="text-neutral-500">v1.13</span>
          </div>
          <div className="grid grid-cols-12 gap-2">
            {/* Sparkline area */}
            <div className="col-span-8 bg-[#121216] border border-white/10 rounded p-1.5">
              <svg viewBox="0 0 120 44" className="w-full h-10 overflow-visible">
                <path
                  d="M2,34 Q24,30 42,22 T78,18 T116,8"
                  fill="none"
                  stroke="#9F7AEA"
                  strokeWidth="1.4"
                />
                <path
                  d="M2,38 Q30,35 58,31 T116,24"
                  fill="none"
                  stroke="#52525B"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                <circle cx="42" cy="22" r="2" fill="#C084FC" />
                <circle cx="78" cy="18" r="2" fill="#C084FC" />
                <circle cx="116" cy="8" r="2" fill="#fff" />
              </svg>
            </div>
            {/* Score box */}
            <div className="col-span-4 bg-[#121216] border border-white/10 rounded p-1.5 flex flex-col items-center justify-center">
              <span className="text-[6px] text-neutral-400 uppercase tracking-wider text-center">
                Scale Confidence
              </span>
              <span className="text-[19px] font-semibold text-[#C084FC] leading-none mt-1">
                85
              </span>
            </div>
          </div>
          <div className="mt-2 bg-[#121216] border border-white/10 rounded p-1.5">
            <div className="flex items-center justify-between text-[7px] text-neutral-300 mb-1">
              <span>Accuracy</span>
              <span className="text-emerald-400 font-mono">91%</span>
            </div>
            <div className="flex items-end gap-1 h-4">
              {[40, 62, 55, 78, 72, 88, 91, 84].map((v, idx) => (
                <div
                  key={idx}
                  className="flex-1 rounded-t-[1px] bg-[#7D6496]/80"
                  style={{ height: `${v}%` }}
                />
              ))}
            </div>
          </div>
        </div>
        {/* Laptop base */}
        <div className="h-2 bg-gradient-to-b from-[#3f3f46] to-[#18181b] rounded-b-[4px] mx-[-6px]" />
      </div>
    </div>
  );
}

export function Navbar({ theme = "dark" }: NavbarProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { visible } = useScrollDirection();

  const isLight = theme === "light" && !activeId;
  const activeItem: NavItem | undefined = NAV_ITEMS.find(
    (item) => item.id === activeId
  );

  const handleOpen = (id: string) => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setActiveId(id);
  };

  const handleScheduleClose = () => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    closeTimeout.current = setTimeout(() => {
      setActiveId(null);
    }, 120);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveId(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      ref={navRef}
      onMouseLeave={handleScheduleClose}
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-out ${
        visible || activeId || mobileOpen ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* Top Bar */}
      <div
        className={`h-[68px] border-b transition-colors duration-200 ${
          activeId
            ? "bg-[#161616] text-white border-white/[0.06]"
            : isLight
            ? "bg-white/95 backdrop-blur-md text-black border-black/[0.06]"
            : "bg-black/95 backdrop-blur-md text-white border-white/[0.06]"
        }`}
      >
        <div className="max-w-[1440px] w-full mx-auto h-full px-5 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-10 min-w-0">
            <Link
              href="/"
              onClick={() => setActiveId(null)}
              className="shrink-0"
              aria-label="Scale AI Home"
            >
              <ScaleWordmark light={isLight} />
            </Link>

            {/* Desktop nav links */}
            <nav className="hidden md:flex items-center gap-7">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => handleOpen(item.id)}
                    onClick={() =>
                      setActiveId((prev) => (prev === item.id ? null : item.id))
                    }
                    className={`text-[13.5px] tracking-[-0.01em] transition-colors py-2 cursor-pointer ${
                      isActive
                        ? "text-white font-medium"
                        : isLight
                        ? "text-neutral-700 hover:text-black"
                        : "text-neutral-300 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/demo"
              className={`px-4 py-2 text-[13px] font-medium rounded-[4px] border transition-colors ${
                isLight
                  ? "border-black/15 text-black hover:bg-black/5"
                  : "border-white/20 text-white hover:bg-white/10"
              }`}
            >
              Log In
            </Link>
            <Link
              href="/demo"
              className={`px-4 py-2 text-[13px] font-medium rounded-[4px] transition-colors ${
                isLight
                  ? "bg-black text-white hover:bg-neutral-800"
                  : "bg-white text-black hover:bg-neutral-200"
              }`}
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            className="md:hidden p-2 rounded border border-current/20 text-xs font-mono"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? "CLOSE" : "MENU"}
          </button>
        </div>
      </div>

      {/* Desktop Full-Width Mega Dropdown */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onMouseEnter={() => handleOpen(activeItem.id)}
            className="hidden md:block bg-[#161616] text-white border-b border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
          >
            <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-10 grid grid-cols-12 gap-8 items-start">
              {/* Columns */}
              <div className="col-span-5 flex gap-16 pl-[118px]">
                {activeItem.columns.map((col, idx) => (
                  <div key={idx} className="min-w-[140px]">
                    {col.label && (
                      <div className="text-[12px] text-neutral-500 mb-3 font-normal">
                        {col.label}
                      </div>
                    )}
                    <ul className="space-y-2.5">
                      {col.links.map((link) => (
                        <li key={link.label}>
                          <Link
                            href={link.href}
                            onClick={() => setActiveId(null)}
                            className="text-[17px] text-neutral-200 hover:text-white transition-colors block tracking-[-0.01em]"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Media cards */}
              <div
                className={`col-span-7 grid gap-5 ${
                  activeItem.media.length > 1 ? "grid-cols-2" : "grid-cols-1"
                }`}
              >
                {activeItem.media.map((m, i) =>
                  m.type === "laptop-ui" ? (
                    <Link
                      key={i}
                      href={m.href || "#"}
                      onClick={() => setActiveId(null)}
                      className="block group"
                    >
                      <LaptopEvalCard />
                    </Link>
                  ) : (
                    <Link
                      key={i}
                      href={m.href || "#"}
                      onClick={() => setActiveId(null)}
                      className={`group block rounded-[10px] overflow-hidden ${
                        activeItem.media.length > 1
                          ? "p-3 border border-white/[0.08] bg-[#1C1C1E]"
                          : "bg-transparent"
                      }`}
                    >
                      <div
                        className={`relative overflow-hidden rounded-[8px] ${
                          activeItem.media.length > 1
                            ? "h-[168px]"
                            : "h-[215px]"
                        }`}
                      >
                        <img
                          src={m.src}
                          alt={m.title || activeItem.label}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      </div>
                      {m.title && (
                        <div className="pt-3 pb-1 text-[13px] font-medium text-neutral-200 group-hover:text-white">
                          {m.title}
                        </div>
                      )}
                    </Link>
                  )
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#141414] text-white border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 py-6 space-y-5 max-h-[80vh] overflow-y-auto">
              {NAV_ITEMS.map((item) => (
                <div key={item.id} className="border-b border-white/10 pb-4">
                  <div className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">
                    {item.label}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {item.columns.flatMap((c) => c.links).map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="text-sm text-neutral-200 hover:text-white py-1"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              <div className="flex gap-3 pt-2">
                <Link
                  href="/demo"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center py-2.5 border border-white/20 rounded text-sm"
                >
                  Log In
                </Link>
                <Link
                  href="/demo"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center py-2.5 bg-white text-black rounded text-sm font-medium"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
