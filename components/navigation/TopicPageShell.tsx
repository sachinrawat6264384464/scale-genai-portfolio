import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/Footer";
import { NavLinkItem } from "@/components/navigation/navigation-data";

interface TopicPageShellProps {
  eyebrow: string;
  title: string;
  summary: string;
  highlights: string[];
  architectureNote: string;
  siblingItems: NavLinkItem[];
  currentHref: string;
}

export function TopicPageShell({
  eyebrow,
  title,
  summary,
  highlights,
  architectureNote,
  siblingItems,
  currentHref,
}: TopicPageShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <Navbar theme="dark" />

      <main className="flex-1 pt-[68px]">
        <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-neutral-400 hover:text-white transition-colors mb-10"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to overview</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-neutral-400 mb-4">
                {eyebrow}
              </div>
              <h1 className="text-[36px] sm:text-[46px] lg:text-[52px] font-normal leading-[1.08] tracking-[-0.025em] text-white">
                {title}
              </h1>
              <p className="mt-6 text-[16px] leading-[1.65] text-neutral-300 max-w-[620px]">
                {summary}
              </p>

              <div className="mt-10 pt-8 border-t border-white/[0.08]">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.09em] text-neutral-500 mb-5">
                  Core Engineering Scope
                </h2>
                <ul className="space-y-3.5">
                  {highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[14.5px] leading-[1.55] text-neutral-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-neutral-400 shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  href="/demo"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-neutral-200 text-black text-[14px] font-medium rounded-[5px] transition-colors"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-[12px] bg-[#141414] border border-white/[0.08] p-7">
                <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-neutral-500 mb-3">
                  System Design Principle
                </div>
                <p className="text-[14px] leading-[1.65] text-neutral-300">
                  {architectureNote}
                </p>
              </div>

              {siblingItems.length > 0 && (
                <div className="rounded-[12px] bg-[#111111] border border-white/[0.08] p-7">
                  <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-neutral-500 mb-4">
                    Related in this section
                  </div>
                  <ul className="space-y-2.5">
                    {siblingItems.map((item) => {
                      const isCurrent = item.href === currentHref;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className={`flex items-center justify-between py-1.5 text-[14px] transition-colors ${
                              isCurrent
                                ? "text-white font-medium"
                                : "text-neutral-400 hover:text-white"
                            }`}
                          >
                            <span>{item.label}</span>
                            <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
