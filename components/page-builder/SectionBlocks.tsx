"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Database,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";
import { MotionCtaBanner, SplitCtaButton } from "@/components/templates/TemplateShared";

/* ============================================================================
 * Modular Section Blocks (reusable across any unique page composition)
 * ========================================================================== */

export interface TaupeCardsData {
  kind: "taupe-cards";
  heading: string;
  bgHex?: string;
  cards: { title: string; description: string }[];
}

export function SectionTaupeCards({ data }: { data: TaupeCardsData }) {
  const icons = [Layers, ShieldCheck, Cpu];
  const bg = data.bgHex || "#A38F7A";
  return (
    <section className="py-16 lg:py-24" style={{ backgroundColor: bg }}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <h2 className="text-center text-[30px] sm:text-[38px] lg:text-[42px] font-normal tracking-[-0.02em] text-[#111111] mb-12 lg:mb-14">
          {data.heading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.cards.map((card, idx) => {
            const IconComp = icons[idx % icons.length];
            return (
              <div
                key={card.title}
                className="rounded-[14px] bg-[#ECE8E3] p-8 flex flex-col justify-between min-h-[280px]"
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
  );
}

export interface StickyCatalogData {
  kind: "sticky-catalog";
  cardBgHex?: string;
  groups: {
    id: string;
    anchorLabel: string;
    title: string;
    description: string;
    ctaLabel?: string;
    cards: {
      eyebrow: string;
      title: string;
      description: string;
      linkLabel?: string;
      href?: string;
    }[];
  }[];
}

const CATALOG_ICONS = [Bot, Workflow, Layers, Cpu, Database, ShieldCheck, Sparkles];

export function SectionStickyCatalog({ data }: { data: StickyCatalogData }) {
  const [activeAnchor, setActiveAnchor] = useState(data.groups[0]?.id || "");
  const cardBg = data.cardBgHex || "#8BA2B7";

  const handleAnchorClick = (id: string) => {
    setActiveAnchor(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="bg-white text-[#111111]">
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10 py-3.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {data.groups.map((group) => {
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

      <div className="max-w-[1320px] mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-20 lg:space-y-24">
        {data.groups.map((group, groupIdx) => {
          const IconComp = CATALOG_ICONS[groupIdx % CATALOG_ICONS.length];
          const featuredCard = group.cards[0];
          const gridCards = group.cards.slice(1);

          return (
            <div
              key={group.id}
              id={group.id}
              className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
            >
              <div className="lg:col-span-4 lg:sticky lg:top-24">
                <div
                  className="w-10 h-10 rounded-[8px] text-[#0B1218] flex items-center justify-center mb-5"
                  style={{ backgroundColor: cardBg }}
                >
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

              <div className="lg:col-span-8 space-y-5">
                {featuredCard && (
                  <div
                    className="rounded-[14px] p-7 sm:p-8 flex flex-col justify-between min-h-[205px]"
                    style={{ backgroundColor: cardBg }}
                  >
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
                        className="rounded-[14px] p-7 flex flex-col justify-between min-h-[220px]"
                        style={{ backgroundColor: cardBg }}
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
  );
}

export interface AlternatingShowcaseData {
  kind: "alternating-showcase";
  heading: string;
  rows: {
    monoTag?: string;
    title: string;
    summary: string;
    bullets: string[];
    image: string;
  }[];
}

export function SectionAlternatingShowcase({
  data,
}: {
  data: AlternatingShowcaseData;
}) {
  return (
    <section className="bg-white text-[#111111] py-20 lg:py-24">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <h2 className="text-center text-[34px] sm:text-[42px] lg:text-[46px] font-normal tracking-[-0.02em] text-[#111111] mb-14 lg:mb-20">
          {data.heading}
        </h2>

        <div className="space-y-16 lg:space-y-24">
          {data.rows.map((row, idx) => {
            const photoFirst = idx % 2 === 1;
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
                  {row.monoTag && (
                    <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-500 mb-3 flex items-center gap-1.5">
                      <span className="text-[9px]">▼</span>
                      <span>{row.monoTag}</span>
                    </div>
                  )}
                  <h3 className="text-[28px] sm:text-[32px] font-normal tracking-[-0.015em] text-[#111111]">
                    {row.title}
                  </h3>
                  <p className="mt-3.5 text-[15px] leading-[1.65] text-neutral-600">
                    {row.summary}
                  </p>
                  <ul className="mt-6 pl-4 border-l border-neutral-200 space-y-2 text-[13.5px] text-neutral-600">
                    {row.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1 h-1 rounded-full bg-neutral-400 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`lg:col-span-7 ${
                    photoFirst ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="rounded-[14px] overflow-hidden bg-neutral-100 aspect-[16/10]">
                    <img
                      src={row.image}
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
  );
}

export interface ArchitectureLoopData {
  kind: "architecture-loop";
  heading: string;
  subtitle: string;
  steps: { title: string; description: string }[];
}

export function SectionArchitectureLoop({
  data,
}: {
  data: ArchitectureLoopData;
}) {
  const [activeLoopIdx, setActiveLoopIdx] = useState(0);
  const icons = [Cpu, Database, Workflow];

  return (
    <section className="bg-white text-[#111111] py-20 lg:py-24">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <div className="text-center max-w-[740px] mx-auto mb-14 lg:mb-16">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 mb-3">
            ARCHITECTURE LOOP
          </div>
          <h2 className="text-[32px] sm:text-[42px] lg:text-[46px] font-normal leading-[1.12] tracking-[-0.02em] text-[#111111]">
            {data.heading}
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.6] text-neutral-600">
            {data.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-5">
            {data.steps.map((step, idx) => {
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
                      className={`w-4 h-4 mt-1 shrink-0 ${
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

          <div className="lg:col-span-7">
            <div className="relative rounded-[14px] bg-[#F2F3F5] p-8 sm:p-12">
              <svg
                viewBox="0 0 560 400"
                fill="none"
                className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none"
              >
                <path d="M350 92 H445 V245" stroke="#C4C8CE" strokeWidth="1.5" />
                <path d="M210 92 H125 V210" stroke="#C4C8CE" strokeWidth="1.5" />
                <path d="M320 305 H235" stroke="#C4C8CE" strokeWidth="1.5" />
                <polygon points="125,212 120,202 130,202" fill="#9CA3AF" />
                <polygon points="445,248 440,238 450,238" fill="#9CA3AF" />
                <polygon points="232,305 242,300 242,310" fill="#9CA3AF" />
              </svg>

              <div className="relative z-10 flex flex-col items-center gap-6">
                {(() => {
                  const step = data.steps[0];
                  const Icon = icons[0];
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-[490px]">
                  {[2, 1].map((stepIndex) => {
                    const step = data.steps[stepIndex];
                    const Icon = icons[stepIndex % icons.length];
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
  );
}

export interface MetricsBannerData {
  kind: "metrics-banner";
  heading: string;
  metrics: { value: string; label: string }[];
}

export function SectionMetricsBanner({ data }: { data: MetricsBannerData }) {
  return (
    <section className="bg-white px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-[1320px] mx-auto rounded-[16px] bg-black text-white py-16 lg:py-20 px-8 lg:px-14">
        <h2 className="text-center text-[26px] sm:text-[34px] lg:text-[38px] font-normal tracking-[-0.02em] text-white max-w-[680px] mx-auto">
          {data.heading}
        </h2>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          {data.metrics.map((metric) => (
            <div key={metric.label}>
              <div className="text-[44px] sm:text-[54px] lg:text-[62px] font-normal tracking-[-0.03em] leading-none text-white">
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
  );
}

export interface StatementCardData {
  kind: "statement-card";
  bgHex?: string;
  statement: string;
  author: string;
  role: string;
}

export function SectionStatementCard({ data }: { data: StatementCardData }) {
  const bg = data.bgHex || "#8299AE";
  return (
    <section className="bg-white px-4 sm:px-6 lg:px-8 py-12">
      <div
        className="max-w-[1320px] mx-auto rounded-[16px] text-white p-8 sm:p-12 lg:p-16"
        style={{ backgroundColor: bg }}
      >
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
              &ldquo;{data.statement}&rdquo;
            </blockquote>
            <div className="mt-8 flex flex-col items-end">
              <span className="text-[14px] font-medium text-white">
                {data.author}
              </span>
              <span className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-white text-[#1E293B] font-mono text-[9.5px] uppercase tracking-[0.08em]">
                <span>▼</span>
                <span>{data.role}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export interface WalkthroughStageData {
  kind: "walkthrough-stage";
  heading: string;
  items: {
    tag: string;
    title: string;
    stages: { label: string; detail: string }[];
    traceOutput: string;
  }[];
}

export function SectionWalkthroughStage({
  data,
}: {
  data: WalkthroughStageData;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeDemo = data.items[activeIdx] || data.items[0];

  return (
    <section className="bg-white text-[#111111] py-14 lg:py-20">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <div className="text-center mb-12">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 mb-3">
            SYSTEM PREVIEW
          </div>
          <h2 className="text-[32px] sm:text-[42px] font-normal tracking-[-0.02em] text-[#111111]">
            {data.heading}
          </h2>
        </div>

        <div className="rounded-[16px] bg-[#04060A] p-6 sm:p-10 lg:p-14 text-center">
          <div className="max-w-[780px] mx-auto rounded-[12px] overflow-hidden border border-white/15 bg-[#0D1117] text-left shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#11161E]">
              <div className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-neutral-400" />
                <span className="font-mono text-[11px] text-neutral-400">
                  kavya-runtime / {activeDemo?.tag}
                </span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                Active Trace
              </span>
            </div>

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

        <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.items.map((demo, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={demo.title}
                type="button"
                onClick={() => setActiveIdx(idx)}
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
  );
}

export interface InlineFormData {
  kind: "inline-form";
  bgHex?: string;
  heading: string;
  description: string;
  contextTitle: string;
}

export function SectionInlineForm({ data }: { data: InlineFormData }) {
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    company: "",
    jobTitle: "",
    email: "",
    notes: "",
  });
  const bg = data.bgHex || "#212A42";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.firstName || !formState.email) return;
    setSubmitted(true);
  };

  return (
    <section id="inquiry-form" className="bg-white py-14 lg:py-20">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="rounded-[16px] text-white p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          style={{ backgroundColor: bg }}
        >
          <div className="lg:col-span-5">
            <h2 className="text-[30px] sm:text-[38px] font-normal leading-[1.12] tracking-[-0.02em] text-white">
              {data.heading}
            </h2>
            <p className="mt-5 text-[15px] leading-[1.65] text-slate-200">
              {data.description}
            </p>
            <p className="mt-4 text-[14.5px] leading-[1.6] text-slate-300">
              Share your target workflows, integrations, and security constraints and our engineers will map a clean delivery scope.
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
                  <span className="font-medium text-white">{data.contextTitle}</span>.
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
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="First name*"
                    value={formState.firstName}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, firstName: e.target.value }))
                    }
                    className="w-full px-4 py-3 rounded-[8px] bg-white text-[#111111] placeholder:text-neutral-500 text-[13.5px] focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Last name*"
                    value={formState.lastName}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, lastName: e.target.value }))
                    }
                    className="w-full px-4 py-3 rounded-[8px] bg-white text-[#111111] placeholder:text-neutral-500 text-[13.5px] focus:outline-none"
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
                    className="w-full px-4 py-3 rounded-[8px] bg-white text-[#111111] placeholder:text-neutral-500 text-[13.5px] focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Job title*"
                    value={formState.jobTitle}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, jobTitle: e.target.value }))
                    }
                    className="w-full px-4 py-3 rounded-[8px] bg-white text-[#111111] placeholder:text-neutral-500 text-[13.5px] focus:outline-none"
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
                  className="w-full px-4 py-3 rounded-[8px] bg-white text-[#111111] placeholder:text-neutral-500 text-[13.5px] focus:outline-none"
                />
                <textarea
                  rows={3}
                  placeholder="Tell us what systems or AI workflows you are building"
                  value={formState.notes}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, notes: e.target.value }))
                  }
                  className="w-full px-4 py-3 rounded-[8px] bg-white text-[#111111] placeholder:text-neutral-500 text-[13.5px] focus:outline-none resize-none"
                />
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
  );
}

export interface RelatedCardsData {
  kind: "related-cards";
  heading: string;
  cards: {
    badge: string;
    systemPair: string;
    category: string;
    title: string;
    href: string;
  }[];
}

export function SectionRelatedCards({ data }: { data: RelatedCardsData }) {
  return (
    <section className="bg-white text-[#111111] py-16 lg:py-20">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <h2 className="text-center text-[30px] sm:text-[38px] font-normal tracking-[-0.02em] text-[#111111] mb-12">
          {data.heading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.cards.map((card) => (
            <Link key={card.title} href={card.href} className="group block">
              <div className="rounded-[12px] bg-[#07080B] h-[200px] p-8 flex flex-col items-center justify-center text-center">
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
  );
}

export interface MotionCtaData {
  kind: "motion-cta";
  headline: string;
  ctaLabel: string;
  ctaHref?: string;
}

export function SectionMotionCta({ data }: { data: MotionCtaData }) {
  return (
    <MotionCtaBanner
      headline={data.headline}
      ctaLabel={data.ctaLabel}
      ctaHref={data.ctaHref || "/demo"}
    />
  );
}
