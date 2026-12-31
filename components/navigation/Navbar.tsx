"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { NAVIGATION_DATA, TopNavCategory } from "./navigation-data";
import { BrandMark } from "./BrandMark";
import { DesktopNavigation } from "./DesktopNavigation";
import { MegaMenu } from "./MegaMenu";
import { MobileNavigation } from "./MobileNavigation";

export interface NavbarProps {
  theme?: "dark" | "light";
}

export function Navbar({ theme = "dark" }: NavbarProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { visible } = useScrollDirection();

  const isLight = theme === "light" && !activeId && !mobileOpen;

  const activeItem: TopNavCategory | undefined = NAVIGATION_DATA.find(
    (item) => item.id === activeId
  );

  const clearCloseTimer = useCallback(() => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }, []);

  const handleOpen = useCallback(
    (id: string) => {
      clearCloseTimer();
      setActiveId(id);
    },
    [clearCloseTimer]
  );

  const handleToggle = useCallback(
    (id: string) => {
      clearCloseTimer();
      setActiveId((prev) => (prev === id ? null : id));
    },
    [clearCloseTimer]
  );

  const handleClose = useCallback(() => {
    clearCloseTimer();
    setActiveId(null);
    setMobileOpen(false);
  }, [clearCloseTimer]);

  const handleScheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimeoutRef.current = setTimeout(() => {
      setActiveId(null);
    }, 130);
  }, [clearCloseTimer]);

  // Close on Escape key or clicking outside the header/dropdown
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveId(null);
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onMouseDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onMouseDown);
      clearCloseTimer();
    };
  }, [handleClose, clearCloseTimer]);

  return (
    <header
      ref={headerRef}
      onMouseLeave={handleScheduleClose}
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-out ${
        visible || activeId || mobileOpen
          ? "translate-y-0"
          : "-translate-y-full"
      }`}
    >
      {/* Top Navbar Bar */}
      <div
        className={`h-[68px] border-b transition-colors duration-200 ${
          activeId || mobileOpen
            ? "bg-[#111111] text-white border-white/[0.08]"
            : isLight
            ? "bg-white/95 backdrop-blur-md text-black border-black/[0.07]"
            : "bg-black/95 backdrop-blur-md text-white border-white/[0.07]"
        }`}
      >
        <div className="max-w-[1440px] w-full mx-auto h-full px-5 sm:px-6 lg:px-10 flex items-center justify-between gap-6">
          {/* Left: Brand Mark + Desktop Primary Links */}
          <div className="flex items-center gap-10 xl:gap-12 min-w-0">
            <Link
              href="/"
              onClick={handleClose}
              className="shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-current rounded-[4px]"
              aria-label="Kavya AI Solution Home"
            >
              <BrandMark light={isLight} />
            </Link>

            <DesktopNavigation
              items={NAVIGATION_DATA}
              activeId={activeId}
              isLight={isLight}
              onOpen={handleOpen}
              onToggle={handleToggle}
              onClose={() => setActiveId(null)}
            />
          </div>

          {/* Right: Primary CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              href="/demo"
              onClick={handleClose}
              className={`px-4 py-2 text-[13px] font-medium rounded-[4px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                isLight
                  ? "bg-black text-white hover:bg-neutral-800 focus-visible:ring-black"
                  : "bg-white text-black hover:bg-neutral-200 focus-visible:ring-white"
              }`}
            >
              Let&apos;s Talk
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`lg:hidden p-2 rounded-[4px] border transition-colors cursor-pointer ${
              isLight
                ? "border-black/15 text-black hover:bg-black/5"
                : "border-white/15 text-white hover:bg-white/10"
            }`}
          >
            {mobileOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Desktop Full-Width Mega Menu */}
      <MegaMenu
        activeItem={activeItem}
        onMouseEnter={clearCloseTimer}
        onClose={() => setActiveId(null)}
      />

      {/* Mobile Full-Width Accordion Navigation */}
      <MobileNavigation
        isOpen={mobileOpen}
        items={NAVIGATION_DATA}
        onClose={() => setMobileOpen(false)}
      />
    </header>
  );
}
