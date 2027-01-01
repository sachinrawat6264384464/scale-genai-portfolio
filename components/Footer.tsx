import React from "react";
import Link from "next/link";
import { FOOTER_COLUMNS } from "@/lib/content";
import { BrandMark } from "./navigation/BrandMark";

export function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-10 border-t border-white/[0.06]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        {/* Top Row: Logo + 5 Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-12 gap-10 pb-20">
          <div className="col-span-2 sm:col-span-3 lg:col-span-2">
            <Link href="/" aria-label="Kavya AI Solution">
              <BrandMark light={false} />
            </Link>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="lg:col-span-2">
              <h3 className="font-mono text-[11px] tracking-[0.08em] text-neutral-500 uppercase mb-4">
                {col.heading}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[13.5px] text-neutral-200 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Display Tagline */}
        <div className="pt-8 pb-16">
          <h2 className="text-[clamp(40px,6.3vw,92px)] font-normal leading-[1.03] tracking-[-0.03em] text-white max-w-[1160px]">
            Reliable AI systems for real-world business operations
          </h2>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-4">
          <div className="flex items-center gap-2.5">
            <Link
              href="/demo"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-[6px] bg-[#1A1A1A] hover:bg-[#2A2A2A] transition-colors flex items-center justify-center text-white"
            >
              <span className="text-[13px] font-bold leading-none bg-white text-black px-1 py-0.5 rounded-[2px]">
                in
              </span>
            </Link>
            <Link
              href="/demo"
              aria-label="X"
              className="w-10 h-10 rounded-[6px] bg-[#1A1A1A] hover:bg-[#2A2A2A] transition-colors flex items-center justify-center text-white text-[14px] font-medium"
            >
              𝕏
            </Link>
          </div>

          <div className="font-mono text-[10.5px] tracking-[0.06em] uppercase text-neutral-400 text-left sm:text-right space-y-1.5">
            <div>
              ENGINEERED BY{" "}
              <Link href="/company/about-us" className="underline underline-offset-4 hover:text-white">
                KAVYA AI SOLUTION
              </Link>
            </div>
            <div>
              COPYRIGHT © 2026 KAVYA AI SOLUTION. ALL RIGHTS RESERVED{" "}
              <Link href="/resources/faqs" className="underline underline-offset-4 hover:text-white">
                FAQS
              </Link>{" "}
              &amp;{" "}
              <Link href="/demo" className="underline underline-offset-4 hover:text-white">
                CONTACT
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
