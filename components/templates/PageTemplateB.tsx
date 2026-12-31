"use client";

import React from "react";
import { Layers, ShieldCheck, Cpu } from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/Footer";
import { MotionCtaBanner, SplitCtaButton } from "./TemplateShared";
import type { TemplateBContent } from "@/lib/subpage-content";

const TAUPE_ICONS = [Layers, ShieldCheck, Cpu];

/**
 * Template B — Atmospheric Hero + Warm Taupe (#A38F7A) Band + Alternating Photography +
 * Black Metrics Banner + Detailed Specs + Motion-Blur CTA (from Recording 2: RL Environments).
 */
export function PageTemplateB({ content }: { content: TemplateBContent }) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <Navbar theme="light" />

      <main className="flex-1 pt-[76px]">
        {/* Section 1: Rounded Dark Atmospheric Photo Hero */}
        <section className="px-4 sm:px-6 lg:px-8 pt-2 pb-12">
          <div className="max-w-[1320px] mx-auto">
            <div className="relative rounded-[16px] overflow-hidden bg-[#0A0C0E] min-h-[500px] sm:min-h-[560px] lg:min-h-[600px] flex items-end">
              <img
                src={content.heroImage || "/images/page-hero-night.jpg"}
                alt={content.heroTitle}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/25" />

              <div className="relative z-10 w-full p-8 sm:p-12 lg:p-16 max-w-[820px]">
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-300 mb-3">
                  {content.eyebrow}
                </div>
                <h1 className="text-[38px] sm:text-[50px] lg:text-[58px] font-normal leading-[1.06] tracking-[-0.025em] text-white">
                  {content.heroTitle}
                </h1>
                <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.55] text-neutral-200 max-w-[580px]">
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
          </div>
        </section>

        {/* Section 2: Warm Taupe (#A38F7A) Band + 3 Light Stone Rounded Cards */}
        <section className="bg-[#A38F7A] py-16 lg:py-24">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
            <h2 className="text-center text-[30px] sm:text-[38px] lg:text-[42px] font-normal tracking-[-0.02em] text-[#111111] mb-12 lg:mb-14">
              {content.taupeHeading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {content.taupeCards.map((card, idx) => {
                const IconComp = TAUPE_ICONS[idx % TAUPE_ICONS.length];
                return (
                  <div
                    key={card.title}
                    className="rounded-[14px] bg-[#ECE8E3] p-8 flex flex-col justify-between min-h-[290px]"
                  >
                    <div className="w-10 h-10 rounded-[8px] bg-[#DDD6CE] text-[#111111] flex items-center justify-center mb-10">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-[22px] font-normal leading-[1.25] tracking-[-0.015em] text-[#111111]">
                        {card.title}
                      </h3>
                      <p className="mt-3.5 text-[14px] leading-[1.6] text-[#3F3A34]">
                        {card.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3: White Alternating Feature Rows (Part 1) */}
        <section className="bg-white py-20 lg:py-24">
          <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
            <h2 className="text-center text-[34px] sm:text-[42px] lg:text-[46px] font-normal tracking-[-0.02em] text-[#111111] mb-14 lg:mb-20">
              {content.featureSectionHeading}
            </h2>

            <div className="space-y-16 lg:space-y-24">
              {content.featureRows.map((row, idx) => {
                const photoFirst = idx % 2 === 1;
                const photoSrc =
                  idx % 2 === 0
                    ? "/images/page-collab-1.jpg"
                    : "/images/page-collab-2.jpg";

                return (
                  <div
                    key={row.title}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
                  >
                    <div
                      className={`lg:col-span-5 ${
                        photoFirst ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <h3 className="text-[26px] sm:text-[30px] font-normal tracking-[-0.015em] text-[#111111]">
                        {row.title}
                      </h3>
                      <p className="mt-3.5 text-[15px] leading-[1.65] text-neutral-600">
                        {row.summary}
                      </p>

                      <div className="mt-7 space-y-5">
                        {row.bulletGroups.map((group) => (
                          <div key={group.heading}>
                            <div className="text-[13.5px] font-medium text-[#111111] mb-2">
                              {group.heading}
                            </div>
                            <ul className="space-y-1.5 text-[13.5px] text-neutral-600">
                              {group.items.map((item) => (
                                <li key={item} className="flex items-start gap-2.5">
                                  <span className="mt-2 w-1 h-1 rounded-full bg-neutral-500 shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-7 ${
                        photoFirst ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="rounded-[14px] overflow-hidden bg-neutral-100 aspect-[16/10]">
                        <img
                          src={photoSrc}
                          alt={row.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 4: Black Rounded Specs / Parameters Banner Card */}
        <section className="bg-white px-4 sm:px-6 lg:px-8">
          <div className="max-w-[1320px] mx-auto rounded-[16px] bg-black text-white py-16 lg:py-20 px-8 lg:px-14">
            <h2 className="text-center text-[26px] sm:text-[34px] lg:text-[38px] font-normal tracking-[-0.02em] text-white max-w-[680px] mx-auto">
              {content.metricsHeading}
            </h2>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
              {content.metrics.map((metric) => (
                <div key={metric.label}>
                  <div className="text-[46px] sm:text-[58px] lg:text-[68px] font-normal tracking-[-0.03em] leading-none text-white">
                    {metric.value}
                  </div>
                  <div className="mt-3 text-[13px] text-neutral-400">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: White Alternating Deployment & Runtime Environments (Part 2) */}
        <section className="bg-white py-20 lg:py-24">
          <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
            <h2 className="text-center text-[34px] sm:text-[42px] lg:text-[46px] font-normal tracking-[-0.02em] text-[#111111] mb-14 lg:mb-20">
              {content.environmentsHeading}
            </h2>

            <div className="space-y-16 lg:space-y-24">
              {content.environmentRows.map((env, idx) => {
                const photoRight = idx % 2 === 0;
                const photoSrc =
                  idx % 2 === 0
                    ? "/images/page-laptop.jpg"
                    : "/images/page-hero-night.jpg";

                return (
                  <div
                    key={env.title}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
                  >
                    <div
                      className={`lg:col-span-5 ${
                        photoRight ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-500 mb-3 flex items-center gap-1.5">
                        <span className="text-[9px]">▼</span>
                        <span>{env.monoTag}</span>
                      </div>
                      <h3 className="text-[28px] sm:text-[32px] font-normal tracking-[-0.015em] text-[#111111]">
                        {env.title}
                      </h3>
                      <p className="mt-3.5 text-[15px] leading-[1.65] text-neutral-600">
                        {env.summary}
                      </p>

                      <ul className="mt-6 pl-4 border-l border-neutral-200 space-y-2 text-[13.5px] text-neutral-600">
                        {env.specs.map((spec) => (
                          <li key={spec} className="flex items-start gap-2.5">
                            <span className="mt-2 w-1 h-1 rounded-full bg-neutral-400 shrink-0" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 text-[13px] text-neutral-500">
                        <span className="font-medium text-[#111111]">Stack: </span>
                        {env.stackNote}
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-7 ${
                        photoRight ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <div className="rounded-[14px] overflow-hidden bg-neutral-100 aspect-[16/10]">
                        <img
                          src={photoSrc}
                          alt={env.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 6: Motion-Blur Bottom Rounded CTA Banner */}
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
