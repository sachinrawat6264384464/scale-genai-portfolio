"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Cpu,
  Database,
  Layers,
  ShieldCheck,
  Terminal,
  Workflow,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/Footer";
import { MotionCtaBanner, SplitCtaButton } from "./TemplateShared";
import type { TemplateCContent } from "@/lib/subpage-content";

const OVERVIEW_ICONS = [Terminal, Layers, ShieldCheck];
const LOOP_ICONS = [Cpu, Database, Workflow];

/**
 * Template C — Tactical Telemetry Hero + Overview Grid + Interactive 3-Node Architecture Loop +
 * Steel-Blue Engineering Principle Card + Interactive Walkthrough Stage + Resource Cards + Motion CTA
 * (from Recording 3: Public Sector Data Engine).
 */
export function PageTemplateC({ content }: { content: TemplateCContent }) {
  const [activeLoopIdx, setActiveLoopIdx] = useState(0);
  const [activeDemoIdx, setActiveDemoIdx] = useState(0);

  const activeDemo = content.walkthroughs[activeDemoIdx] || content.walkthroughs[0];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <Navbar theme="light" />

      <main className="flex-1 pt-[76px]">
        {/* Section 1: Rounded Dark Telemetry Hero + Stack Strip */}
        <section className="px-4 sm:px-6 lg:px-8 pt-2">
          <div className="max-w-[1320px] mx-auto">
            <div className="relative rounded-[16px] overflow-hidden bg-[#030508] min-h-[480px] sm:min-h-[540px] lg:min-h-[580px] flex items-end">
              <img
                src={content.heroImage || "/images/page-telemetry.jpg"}
                alt={content.heroTitle}
                className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15" />

              <div className="relative z-10 w-full p-8 sm:p-12 lg:p-16 max-w-[780px]">
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-300 mb-3">
                  {content.eyebrow}
                </div>
                <h1 className="text-[38px] sm:text-[50px] lg:text-[58px] font-normal leading-[1.06] tracking-[-0.025em] text-white">
                  {content.heroTitle}
                </h1>
                <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.55] text-neutral-200 max-w-[560px]">
                  {content.heroSubtitle}
                </p>
                <div className="mt-8">
                  <SplitCtaButton
                    label={content.heroCtaLabel}
                    href="/demo"
                    variant="light"
                  />
                </div>
              </div>
            </div>

            {/* Subtle stack strip under hero */}
            <div className="py-10 border-b border-neutral-100 text-center">
              <p className="text-[12.5px] text-neutral-500">
                Engineered for production reliability across modern enterprise stacks.{" "}
                <Link
                  href="/company/how-we-work"
                  className="text-[#3B5B8C] hover:underline font-medium"
                >
                  Explore our architecture standards →
                </Link>
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
                {content.stackBadges.map((badge) => (
                  <span
                    key={badge}
                    className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em] text-neutral-700"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Centered Overview + 3-Column Feature Blocks */}
        <section className="bg-white py-20 lg:py-24 border-b border-neutral-100">
          <div className="max-w-[1220px] mx-auto px-6 lg:px-10">
            <div className="text-center max-w-[740px] mx-auto">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 mb-3">
                SYSTEM OVERVIEW
              </div>
              <h2 className="text-[34px] sm:text-[42px] lg:text-[46px] font-normal tracking-[-0.02em] text-[#111111]">
                {content.overviewHeading}
              </h2>
              <p className="mt-3.5 text-[15.5px] leading-[1.6] text-neutral-600">
                {content.overviewSubtitle}
              </p>
            </div>

            <div className="mt-14 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
              {content.overviewItems.map((item, idx) => {
                const IconComp = OVERVIEW_ICONS[idx % OVERVIEW_ICONS.length];
                return (
                  <div key={item.title}>
                    <div className="w-10 h-10 rounded-[8px] bg-[#F3F4F6] border border-neutral-200 flex items-center justify-center text-[#111111] mb-6">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <h3 className="text-[20px] font-normal tracking-[-0.015em] text-[#111111]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.65] text-neutral-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3: Interactive 3-Node Architecture Loop ("Why Kavya AI") */}
        <section className="bg-white py-20 lg:py-24">
          <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
            <div className="text-center max-w-[740px] mx-auto mb-14 lg:mb-16">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 mb-3">
                ARCHITECTURE LOOP
              </div>
              <h2 className="text-[32px] sm:text-[42px] lg:text-[46px] font-normal leading-[1.12] tracking-[-0.02em] text-[#111111]">
                {content.architectureHeading}
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.6] text-neutral-600">
                {content.architectureSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Interactive Selector List */}
              <div className="lg:col-span-5 space-y-6">
                {content.architectureSteps.map((step, idx) => {
                  const isActive = activeLoopIdx === idx;
                  return (
                    <button
                      key={step.title}
                      type="button"
                      onClick={() => setActiveLoopIdx(idx)}
                      className={`w-full text-left p-5 rounded-[12px] border transition-all cursor-pointer ${
                        isActive
                          ? "border-[#111111] bg-[#FAFAFB] shadow-xs"
                          : "border-transparent hover:bg-neutral-50"
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <CheckCircle2
                          className={`w-4 h-4 mt-1 shrink-0 transition-colors ${
                            isActive ? "text-[#111111]" : "text-neutral-400"
                          }`}
                        />
                        <div>
                          <h3 className="text-[16px] font-medium text-[#111111]">
                            {step.title}
                          </h3>
                          <p className="mt-2 text-[13.5px] leading-[1.6] text-neutral-600">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right 3-Node Clockwise Loop Diagram Canvas */}
              <div className="lg:col-span-7">
                <div className="relative rounded-[14px] bg-[#F2F3F5] p-8 sm:p-12">
                  {/* Connecting SVG loop strokes behind cards (desktop/tablet) */}
                  <svg
                    viewBox="0 0 560 400"
                    fill="none"
                    className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none"
                  >
                    <path
                      d="M350 92 H445 V245"
                      stroke="#C4C8CE"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M210 92 H125 V210"
                      stroke="#C4C8CE"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M320 305 H235"
                      stroke="#C4C8CE"
                      strokeWidth="1.5"
                    />
                    <polygon points="125,212 120,202 130,202" fill="#9CA3AF" />
                    <polygon points="445,248 440,238 450,238" fill="#9CA3AF" />
                    <polygon points="232,305 242,300 242,310" fill="#9CA3AF" />
                  </svg>

                  <div className="relative z-10 flex flex-col items-center gap-6">
                    {/* Top Node */}
                    {(() => {
                      const step = content.architectureSteps[0];
                      const Icon = LOOP_ICONS[0];
                      const isActive = activeLoopIdx === 0;
                      return (
                        <button
                          type="button"
                          onClick={() => setActiveLoopIdx(0)}
                          className={`w-full max-w-[230px] rounded-[12px] bg-white p-6 text-center transition-all cursor-pointer border ${
                            isActive
                              ? "border-[#111111] shadow-md scale-[1.02]"
                              : "border-neutral-200/80 opacity-85 hover:opacity-100"
                          }`}
                        >
                          <div className="text-[13px] font-medium text-[#111111] mb-4 leading-snug">
                            {step?.title}
                          </div>
                          <div className="w-12 h-12 rounded-xl bg-neutral-100 mx-auto flex items-center justify-center text-[#111111]">
                            <Icon className="w-6 h-6 stroke-[1.5]" />
                          </div>
                        </button>
                      );
                    })()}

                    {/* Bottom Two Nodes */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-[490px]">
                      {[2, 1].map((stepIndex) => {
                        const step = content.architectureSteps[stepIndex];
                        const Icon = LOOP_ICONS[stepIndex % LOOP_ICONS.length];
                        const isActive = activeLoopIdx === stepIndex;
                        return (
                          <button
                            key={step?.title || stepIndex}
                            type="button"
                            onClick={() => setActiveLoopIdx(stepIndex)}
                            className={`rounded-[12px] bg-white p-6 text-center transition-all cursor-pointer border ${
                              isActive
                                ? "border-[#111111] shadow-md scale-[1.02]"
                                : "border-neutral-200/80 opacity-85 hover:opacity-100"
                            }`}
                          >
                            <div className="text-[13px] font-medium text-[#111111] mb-4 leading-snug">
                              {step?.title}
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-neutral-100 mx-auto flex items-center justify-center text-[#111111]">
                              <Icon className="w-6 h-6 stroke-[1.5]" />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Steel-Blue (#8299AE) Engineering Principle Card */}
        <section className="bg-white px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
          <div className="max-w-[1320px] mx-auto rounded-[16px] bg-[#8299AE] text-white p-8 sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-3 flex flex-col justify-between">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 mb-4">
                  ENGINEERING STANDARD
                </div>
                <div className="w-24 h-24 rounded-[10px] bg-black text-white flex flex-col items-center justify-center p-3 text-center">
                  <span className="text-[12px] font-medium leading-tight">
                    Kavya AI
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-neutral-400 mt-1">
                    Systems
                  </span>
                </div>
              </div>

              <div className="lg:col-span-9">
                <blockquote className="text-[22px] sm:text-[28px] lg:text-[32px] font-normal leading-[1.35] tracking-[-0.015em] text-white">
                  &ldquo;{content.principleStatement}&rdquo;
                </blockquote>
                <div className="mt-8 flex flex-col items-end">
                  <span className="text-[14px] font-medium text-white">
                    {content.principleAuthor}
                  </span>
                  <span className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-white text-[#1E293B] font-mono text-[9.5px] uppercase tracking-[0.08em]">
                    <span>▼</span>
                    <span>{content.principleRole}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Interactive System Walkthrough Stage + 3 Selector Cards */}
        <section className="bg-white py-10 lg:py-16">
          <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
            <div className="text-center mb-12">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 mb-3">
                SYSTEM PREVIEW
              </div>
              <h2 className="text-[32px] sm:text-[42px] font-normal tracking-[-0.02em] text-[#111111]">
                {content.walkthroughHeading}
              </h2>
            </div>

            {/* Active Dark Preview Stage */}
            <div className="rounded-[16px] bg-[#04060A] p-6 sm:p-10 lg:p-14 text-center">
              <div className="max-w-[780px] mx-auto rounded-[12px] overflow-hidden border border-white/15 bg-[#0D1117] text-left shadow-2xl">
                {/* Browser-style console chrome */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#11161E]">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="ml-2 font-mono text-[11px] text-neutral-400">
                      kavya-runtime / {activeDemo?.tag}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    Active Trace
                  </span>
                </div>

                {/* Live workflow stage UI inside frame */}
                <div className="p-6 sm:p-8 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {activeDemo?.stages.map((stage, i) => (
                      <div
                        key={stage.label}
                        className="rounded-lg border border-white/10 bg-white/[0.03] p-4"
                      >
                        <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                          Step 0{i + 1}
                        </div>
                        <div className="mt-1.5 text-[14px] font-medium text-white">
                          {stage.label}
                        </div>
                        <div className="mt-1 text-[12px] text-neutral-400 leading-relaxed">
                          {stage.detail}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-lg bg-black/50 border border-white/10 p-4 font-mono text-[12px] text-neutral-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span>{activeDemo?.traceOutput}</span>
                    <Link
                      href="/demo"
                      className="inline-flex items-center gap-1 text-white hover:underline shrink-0"
                    >
                      <span>Schedule walkthrough</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>

              <h3 className="mt-8 text-[22px] sm:text-[26px] font-normal text-white">
                {activeDemo?.title}
              </h3>
            </div>

            {/* 3 Clickable Selector Thumbnail Cards */}
            <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-6">
              {content.walkthroughs.map((demo, idx) => {
                const isSelected = idx === activeDemoIdx;
                return (
                  <button
                    key={demo.title}
                    type="button"
                    onClick={() => setActiveDemoIdx(idx)}
                    className="group text-left cursor-pointer"
                  >
                    <div
                      className={`rounded-[12px] p-5 h-[145px] flex flex-col justify-between transition-all ${
                        isSelected
                          ? "bg-[#04060A] text-white ring-2 ring-[#111111]"
                          : "bg-[#8D9299] text-white hover:bg-[#7A8087]"
                      }`}
                    >
                      <div className="rounded-md bg-white/95 text-[#111111] p-2.5 text-[10px] font-mono truncate">
                        {demo.tag}
                      </div>
                      <div className="text-[11.5px] font-medium text-center opacity-95">
                        {demo.title}
                      </div>
                    </div>
                    <div className="mt-3 text-[16px] font-normal text-[#111111] group-hover:opacity-75 transition-opacity">
                      {demo.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 6: "Learn More About Our Work" Related Resource Cards */}
        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
            <h2 className="text-center text-[30px] sm:text-[38px] font-normal tracking-[-0.02em] text-[#111111] mb-12">
              Explore Related Capabilities
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {content.relatedCards.map((card) => (
                <Link
                  key={card.title}
                  href={card.href}
                  className="group block"
                >
                  <div className="rounded-[12px] bg-[#07080B] h-[200px] p-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 mb-3">
                      {card.badge}
                    </div>
                    <div className="text-[18px] font-medium text-white tracking-tight">
                      Kavya AI × {card.systemPair}
                    </div>
                    <ArrowRight className="w-4 h-4 text-neutral-400 mt-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                  <div className="mt-3.5 text-[11.5px] font-medium text-[#6B5CE7]">
                    {card.category}
                  </div>
                  <h3 className="mt-1 text-[17px] font-normal leading-snug text-[#111111] group-hover:underline">
                    {card.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Section 7: Motion-Blur Dark Bottom CTA Banner */}
        <MotionCtaBanner
          headline={content.bottomCtaTitle}
          ctaLabel={content.bottomCtaLabel}
          ctaHref="/demo"
        />
      </main>

      <Footer />
    </div>
  );
}
