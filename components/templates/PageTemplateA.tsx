"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Bot,
  Cpu,
  Database,
  Layers,
  ShieldCheck,
  Sparkles,
  Workflow,
  CheckCircle2,
} from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/Footer";
import { HeroCircuitDiagram, SplitCtaButton } from "./TemplateShared";
import type { TemplateAContent } from "@/lib/subpage-content";

const SECTION_ICONS = [Bot, Workflow, Layers, Cpu, Database, ShieldCheck, Sparkles];

/**
 * Template A — Catalog & Capability Matrix layout (from Recording 1: Off-the-Shelf Frontier Data).
 * Features: Black Hero + isometric circuit visual + 3 numbered pillars -> White sticky anchor bar ->
 * sticky left category column + steel-blue (#8BA2B7) capability cards -> Deep navy (#212A42) inquiry form.
 */
export function PageTemplateA({ content }: { content: TemplateAContent }) {
  const [activeAnchor, setActiveAnchor] = useState<string>(
    content.catalogGroups[0]?.id || ""
  );
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    company: "",
    jobTitle: "",
    email: "",
    country: "",
    notes: "",
  });

  const handleAnchorClick = (id: string) => {
    setActiveAnchor(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.firstName || !formState.email) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <Navbar theme="dark" />

      <main className="flex-1 pt-[68px]">
        {/* Section 1: Pure Black Hero + Isometric Wireframe Circuit + 3 Numbered Pillars */}
        <section className="bg-black text-white pt-10 pb-16 lg:pt-14 lg:pb-24">
          <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              <div className="lg:col-span-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-400 mb-4">
                  {content.eyebrow}
                </div>
                <h1 className="text-[40px] sm:text-[52px] lg:text-[60px] font-normal leading-[1.06] tracking-[-0.025em] text-white">
                  {content.heroTitle}
                </h1>
                <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.55] text-neutral-300 max-w-[520px]">
                  {content.heroSubtitle}
                </p>
                <div className="mt-8">
                  <SplitCtaButton
                    label={content.heroCtaLabel}
                    href="#inquiry-form"
                    variant="light"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <HeroCircuitDiagram />
              </div>
            </div>

            {/* Bottom 3-column numbered pillars */}
            <div className="mt-14 pt-9 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
              {content.heroPillars.map((pillar, index) => (
                <div key={pillar.title}>
                  <div className="font-mono text-[11px] text-neutral-500 mb-3">
                    0{index + 1}
                  </div>
                  <h2 className="text-[19px] font-normal text-white tracking-[-0.01em] mb-2">
                    {pillar.title}
                  </h2>
                  <p className="text-[13.5px] leading-[1.6] text-neutral-400">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Sticky Anchor Bar + Sticky-Sidebar Module Sections */}
        <section className="bg-white text-[#111111]">
          <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-neutral-200">
            <div className="max-w-[1320px] mx-auto px-6 lg:px-10 py-3.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
              {content.catalogGroups.map((group) => {
                const isActive = activeAnchor === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => handleAnchorClick(group.id)}
                    className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[6px] text-[12.5px] font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#111111] text-white"
                        : "bg-[#F3F4F6] text-[#111111] hover:bg-[#E5E7EB]"
                    }`}
                  >
                    <span>{group.anchorLabel}</span>
                    <ArrowDown className="w-3 h-3 opacity-70" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="max-w-[1320px] mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-20 lg:space-y-28">
            {content.catalogGroups.map((group, groupIdx) => {
              const IconComp = SECTION_ICONS[groupIdx % SECTION_ICONS.length];
              const featuredCard = group.cards[0];
              const gridCards = group.cards.slice(1);

              return (
                <div
                  key={group.id}
                  id={group.id}
                  className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
                >
                  {/* Sticky Left Category Column */}
                  <div className="lg:col-span-4 lg:sticky lg:top-24">
                    <div className="w-10 h-10 rounded-[8px] bg-[#8BA2B7] text-[#0B1218] flex items-center justify-center mb-5">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h2 className="text-[28px] sm:text-[34px] font-normal leading-[1.15] tracking-[-0.02em] text-[#111111]">
                      {group.title}
                    </h2>
                    <p className="mt-4 text-[14.5px] leading-[1.65] text-neutral-600">
                      {group.description}
                    </p>
                    <div className="mt-7">
                      <SplitCtaButton
                        label={group.ctaLabel || "Discuss Custom Build"}
                        href="/demo"
                        variant="bordered"
                      />
                    </div>
                  </div>

                  {/* Right Steel-Blue Card Grid */}
                  <div className="lg:col-span-8 space-y-5">
                    {featuredCard && (
                      <div className="rounded-[14px] bg-[#8BA2B7] p-7 sm:p-8 flex flex-col justify-between min-h-[210px]">
                        <div>
                          <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#1E293B] mb-2.5">
                            {featuredCard.eyebrow}
                          </div>
                          <h3 className="text-[22px] sm:text-[26px] font-normal text-[#0A0F14] tracking-[-0.015em]">
                            {featuredCard.title}
                          </h3>
                          <p className="mt-3 text-[14px] sm:text-[14.5px] leading-[1.6] text-[#1E293B] max-w-[640px]">
                            {featuredCard.description}
                          </p>
                        </div>
                        <div className="mt-7 pt-4 border-t border-[#0A0F14]/15">
                          <Link
                            href={featuredCard.href || "/demo"}
                            className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#0A0F14] hover:opacity-75 transition-opacity"
                          >
                            <span>{featuredCard.linkLabel || "Explore Architecture"}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    )}

                    {gridCards.length > 0 && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {gridCards.map((card) => (
                          <div
                            key={card.title}
                            className="rounded-[14px] bg-[#8BA2B7] p-7 flex flex-col justify-between min-h-[225px]"
                          >
                            <div>
                              <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#1E293B] mb-2.5">
                                {card.eyebrow}
                              </div>
                              <h3 className="text-[21px] font-normal text-[#0A0F14] tracking-[-0.015em]">
                                {card.title}
                              </h3>
                              <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#1E293B]">
                                {card.description}
                              </p>
                            </div>
                            <div className="mt-6 pt-4 border-t border-[#0A0F14]/15">
                              <Link
                                href={card.href || "/demo"}
                                className="inline-flex items-center gap-2 text-[13px] font-medium text-[#0A0F14] hover:opacity-75 transition-opacity"
                              >
                                <span>{card.linkLabel || "Request Scope"}</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 3: Deep Navy-Slate Inline Inquiry Form Card */}
        <section id="inquiry-form" className="bg-white pb-16 lg:pb-24">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-[16px] bg-[#212A42] text-white p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <h2 className="text-[30px] sm:text-[38px] font-normal leading-[1.12] tracking-[-0.02em] text-white">
                  {content.formHeading}
                </h2>
                <p className="mt-5 text-[15px] leading-[1.65] text-slate-200">
                  {content.formDescription}
                </p>
                <p className="mt-4 text-[14.5px] leading-[1.6] text-slate-300">
                  Tell us what workflow, agent capability, or integration you are planning and our engineering team will map out the right architecture.
                </p>
              </div>

              <div className="lg:col-span-7">
                {submitted ? (
                  <div className="rounded-[12px] bg-white/10 border border-white/20 p-8 text-white">
                    <div className="flex items-center gap-3 text-[18px] font-medium mb-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      <span>Scope inquiry received</span>
                    </div>
                    <p className="text-[14.5px] text-slate-200 leading-[1.6]">
                      Thank you, {formState.firstName}. Our engineering team has recorded your inquiry for{" "}
                      <span className="font-medium text-white">{content.heroTitle}</span> and will follow up with architecture recommendations.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-5 text-[13px] underline text-slate-200 hover:text-white cursor-pointer"
                    >
                      Submit another scope request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        required
                        placeholder="First name*"
                        value={formState.firstName}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, firstName: e.target.value }))
                        }
                        className="w-full px-4 py-3 rounded-[8px] bg-white text-[#111111] placeholder:text-neutral-500 text-[13.5px] focus:outline-none focus:ring-2 focus:ring-white/60"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Last name*"
                        value={formState.lastName}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, lastName: e.target.value }))
                        }
                        className="w-full px-4 py-3 rounded-[8px] bg-white text-[#111111] placeholder:text-neutral-500 text-[13.5px] focus:outline-none focus:ring-2 focus:ring-white/60"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        required
                        placeholder="Company name*"
                        value={formState.company}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, company: e.target.value }))
                        }
                        className="w-full px-4 py-3 rounded-[8px] bg-white text-[#111111] placeholder:text-neutral-500 text-[13.5px] focus:outline-none focus:ring-2 focus:ring-white/60"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Job title*"
                        value={formState.jobTitle}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, jobTitle: e.target.value }))
                        }
                        className="w-full px-4 py-3 rounded-[8px] bg-white text-[#111111] placeholder:text-neutral-500 text-[13.5px] focus:outline-none focus:ring-2 focus:ring-white/60"
                      />
                    </div>
                    <input
                      type="email"
                      required
                      placeholder="Work email*"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-[8px] bg-white text-[#111111] placeholder:text-neutral-500 text-[13.5px] focus:outline-none focus:ring-2 focus:ring-white/60"
                    />
                    <input
                      type="text"
                      placeholder="Country / Region"
                      value={formState.country}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, country: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-[8px] bg-white text-[#111111] placeholder:text-neutral-500 text-[13.5px] focus:outline-none focus:ring-2 focus:ring-white/60"
                    />
                    <textarea
                      rows={3}
                      placeholder="Tell us what you are building and what systems need integration"
                      value={formState.notes}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, notes: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-[8px] bg-white text-[#111111] placeholder:text-neutral-500 text-[13.5px] focus:outline-none focus:ring-2 focus:ring-white/60 resize-none"
                    />
                    <p className="text-[11.5px] text-slate-300">
                      By submitting this form, you agree to be contacted regarding Kavya AI Solution engineering scopes.
                    </p>
                    <div className="pt-2">
                      <SplitCtaButton
                        type="submit"
                        label="Talk To Our Engineering Team"
                        variant="light"
                      />
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
