"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Cpu,
  Database,
  FileSearch,
  GitBranch,
  Layers,
  MessageSquare,
  ShieldCheck,
  Workflow,
  Zap,
} from "lucide-react";

/* ============================================================================
 * Interactive Domain Widgets + Structural Sections
 * ========================================================================== */

export interface PipelineSectionData {
  kind: "interactive-pipeline";
  eyebrow?: string;
  heading: string;
  subtitle: string;
  accentHex?: string;
  steps: {
    id: string;
    title: string;
    role: string;
    summary: string;
    samplePayload: string;
    guardrail: string;
  }[];
}

export function SectionInteractivePipeline({
  data,
}: {
  data: PipelineSectionData;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = data.steps[activeIdx] || data.steps[0];
  const accent = data.accentHex || "#3B82F6";

  return (
    <section className="bg-[#080B10] text-white py-20 lg:py-24 border-y border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="max-w-[700px] mb-12">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400 mb-3">
            {data.eyebrow || "EXECUTION PIPELINE"}
          </div>
          <h2 className="text-[32px] sm:text-[42px] font-normal tracking-[-0.02em] text-white">
            {data.heading}
          </h2>
          <p className="mt-3.5 text-[15.5px] leading-[1.6] text-neutral-300">
            {data.subtitle}
          </p>
        </div>

        {/* Clickable Horizontal DAG Steps */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {data.steps.map((step, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`text-left rounded-[12px] p-5 border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#141B29] border-white/50 shadow-lg"
                    : "bg-white/[0.03] border-white/10 hover:bg-white/[0.06]"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10.5px] text-neutral-400 mb-2">
                  <span>NODE 0{idx + 1}</span>
                  <span>{step.role}</span>
                </div>
                <div className="text-[16px] font-medium text-white">
                  {step.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Live Node Inspector Panel */}
        <div className="rounded-[16px] border border-white/15 bg-[#0F141E] p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <div
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded mb-4"
              style={{
                backgroundColor: `${accent}20`,
                color: accent,
              }}
            >
              <GitBranch className="w-3.5 h-3.5" />
              <span>{current.role}</span>
            </div>
            <h3 className="text-[24px] sm:text-[28px] font-normal text-white">
              {current.title}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.65] text-neutral-300">
              {current.summary}
            </p>
            <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-2.5 text-[13px] text-neutral-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{current.guardrail}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[12px] bg-black/60 border border-white/10 p-5 font-mono text-[12.5px] leading-[1.7] text-neutral-200 overflow-x-auto">
              <div className="text-[10.5px] uppercase tracking-wider text-neutral-500 mb-2">
                STRUCTURED STATE PAYLOAD
              </div>
              <pre className="whitespace-pre-wrap">{current.samplePayload}</pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * Interactive Hybrid RAG & Search Citation Sandbox
 * ========================================================================== */

export interface RagSandboxSectionData {
  kind: "interactive-rag-sandbox";
  eyebrow?: string;
  heading: string;
  subtitle: string;
  queries: {
    question: string;
    latency: string;
    chunks: { source: string; score: string; snippet: string }[];
    answer: string;
  }[];
}

export function SectionRagSandbox({ data }: { data: RagSandboxSectionData }) {
  const [idx, setIdx] = useState(0);
  const current = data.queries[idx] || data.queries[0];

  return (
    <section className="bg-[#F6F7F9] text-[#111111] py-20 lg:py-24">
      <div className="max-w-[1260px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 mb-3">
              {data.eyebrow || "GROUNDED RETRIEVAL SANDBOX"}
            </div>
            <h2 className="text-[32px] sm:text-[40px] font-normal leading-[1.12] tracking-[-0.02em] text-[#111111]">
              {data.heading}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-neutral-600">
              {data.subtitle}
            </p>

            <div className="mt-8 space-y-3">
              <div className="font-mono text-[10.5px] uppercase tracking-wider text-neutral-500">
                SELECT TEST QUERY
              </div>
              {data.queries.map((q, qIdx) => (
                <button
                  key={q.question}
                  type="button"
                  onClick={() => setIdx(qIdx)}
                  className={`w-full text-left p-4 rounded-[12px] border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    qIdx === idx
                      ? "bg-[#111111] text-white border-[#111111]"
                      : "bg-white text-[#111111] border-neutral-200 hover:border-neutral-400"
                  }`}
                >
                  <span className="text-[13.5px] font-medium leading-snug">
                    {q.question}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0 opacity-70" />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[16px] bg-white border border-neutral-200 p-6 sm:p-8 shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
                <div className="flex items-center gap-2 font-mono text-[11px] text-neutral-500">
                  <FileSearch className="w-4 h-4 text-[#111111]" />
                  <span>HYBRID VECTOR + BM25 RERANKER</span>
                </div>
                <span className="font-mono text-[11px] px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {current.latency}
                </span>
              </div>

              <div className="space-y-3">
                {current.chunks.map((chunk) => (
                  <div
                    key={chunk.source}
                    className="rounded-[10px] bg-[#F8F9FB] border border-neutral-200/80 p-4"
                  >
                    <div className="flex items-center justify-between font-mono text-[10.5px] text-neutral-500 mb-1.5">
                      <span>{chunk.source}</span>
                      <span className="text-[#111111] font-medium">
                        {chunk.score}
                      </span>
                    </div>
                    <p className="text-[13px] text-neutral-700 leading-relaxed">
                      {chunk.snippet}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-[12px] bg-[#111827] text-white p-5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 mb-2">
                  SYNTHESIZED GROUNDED RESPONSE
                </div>
                <p className="text-[14px] leading-[1.65] text-neutral-100">
                  {current.answer}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * Interactive Chat / Support Escalation Preview
 * ========================================================================== */

export interface ChatPreviewSectionData {
  kind: "interactive-chat-preview";
  heading: string;
  subtitle: string;
  scenarios: {
    name: string;
    channel: string;
    userMessage: string;
    toolTrace: string;
    botResponse: string;
    escalationRule: string;
  }[];
}

export function SectionChatPreview({ data }: { data: ChatPreviewSectionData }) {
  const [idx, setIdx] = useState(0);
  const current = data.scenarios[idx] || data.scenarios[0];

  return (
    <section className="bg-white text-[#111111] py-20 lg:py-24 border-b border-neutral-100">
      <div className="max-w-[1220px] mx-auto px-6 lg:px-10">
        <div className="text-center max-w-[700px] mx-auto mb-12">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 mb-3">
            CONVERSATIONAL RUNTIME
          </div>
          <h2 className="text-[32px] sm:text-[42px] font-normal tracking-[-0.02em] text-[#111111]">
            {data.heading}
          </h2>
          <p className="mt-3.5 text-[15.5px] text-neutral-600">
            {data.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2.5 mb-8">
          {data.scenarios.map((sc, sIdx) => (
            <button
              key={sc.name}
              type="button"
              onClick={() => setIdx(sIdx)}
              className={`px-4 py-2 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                sIdx === idx
                  ? "bg-[#111111] text-white"
                  : "bg-[#F3F4F6] text-neutral-700 hover:bg-neutral-200"
              }`}
            >
              {sc.name}
            </button>
          ))}
        </div>

        <div className="max-w-[880px] mx-auto rounded-[16px] border border-neutral-200 bg-[#FAFAFC] p-6 sm:p-10 space-y-5">
          <div className="flex items-center justify-between text-[12px] font-mono text-neutral-500 pb-3 border-b border-neutral-200">
            <span className="flex items-center gap-2">
              <MessageSquare className="w-3.5 h-3.5 text-[#111111]" />
              CHANNEL: {current.channel}
            </span>
            <span>GUARDRAIL: {current.escalationRule}</span>
          </div>

          <div className="rounded-xl bg-white border border-neutral-200 p-4 text-[14px] text-[#111111]">
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">
              User Request
            </span>
            {current.userMessage}
          </div>

          <div className="rounded-xl bg-[#EEF2F6] border border-[#D4DEE8] p-4 font-mono text-[12px] text-[#1E293B]">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 block mb-1">
              Verified API Lookup & Policy Check
            </span>
            {current.toolTrace}
          </div>

          <div className="rounded-xl bg-[#111111] text-white p-5 text-[14.5px] leading-[1.65]">
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">
              Assistant Response
            </span>
            {current.botResponse}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * Asymmetric 6-Cell Bento Capabilities Grid
 * ========================================================================== */

export interface BentoSectionData {
  kind: "bento-capabilities";
  eyebrow?: string;
  heading: string;
  dark?: boolean;
  accentHex?: string;
  items: { tag: string; title: string; description: string }[];
}

const BENTO_ICONS = [Cpu, Workflow, Database, ShieldCheck, Layers, Zap];

export function SectionBentoCapabilities({ data }: { data: BentoSectionData }) {
  const dark = Boolean(data.dark);
  const accent = data.accentHex || "#8BA2B7";

  return (
    <section
      className={`py-20 lg:py-24 ${
        dark ? "bg-[#090B0F] text-white" : "bg-white text-[#111111]"
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="max-w-[700px] mb-12">
          <div
            className={`font-mono text-[11px] uppercase tracking-[0.14em] mb-3 ${
              dark ? "text-neutral-400" : "text-neutral-500"
            }`}
          >
            {data.eyebrow || "CAPABILITY MATRIX"}
          </div>
          <h2 className="text-[32px] sm:text-[42px] font-normal tracking-[-0.02em]">
            {data.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {data.items.slice(0, 6).map((item, idx) => {
            const Icon = BENTO_ICONS[idx % BENTO_ICONS.length];
            const spanClass =
              idx === 0 || idx === 3
                ? "md:col-span-6"
                : idx === 1 || idx === 2
                ? "md:col-span-3"
                : "md:col-span-3";

            return (
              <div
                key={item.title}
                className={`${spanClass} rounded-[14px] p-7 flex flex-col justify-between min-h-[200px] border transition-colors ${
                  dark
                    ? "bg-[#11151E] border-white/10 hover:border-white/25"
                    : "bg-[#F5F6F8] border-neutral-200/80 hover:border-neutral-300"
                }`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center"
                    style={{
                      backgroundColor: dark ? `${accent}22` : "#FFFFFF",
                      color: dark ? accent : "#111111",
                    }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.12em] ${
                      dark ? "text-neutral-400" : "text-neutral-500"
                    }`}
                  >
                    {item.tag}
                  </span>
                </div>
                <div>
                  <h3 className="text-[19px] font-normal leading-snug">
                    {item.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-[13.5px] leading-[1.6] ${
                      dark ? "text-neutral-400" : "text-neutral-600"
                    }`}
                  >
                    {item.description}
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

/* ============================================================================
 * Tabbed Architectural Comparison Matrix
 * ========================================================================== */

export interface SplitComparisonData {
  kind: "split-comparison";
  heading: string;
  subtitle: string;
  tabs: {
    label: string;
    legacyTitle: string;
    legacyPoints: string[];
    kavyaTitle: string;
    kavyaPoints: string[];
  }[];
}

export function SectionSplitComparison({ data }: { data: SplitComparisonData }) {
  const [tabIdx, setTabIdx] = useState(0);
  const current = data.tabs[tabIdx] || data.tabs[0];

  return (
    <section className="bg-[#F8F9FA] text-[#111111] py-20 lg:py-24">
      <div className="max-w-[1220px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-[600px]">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 mb-3">
              ARCHITECTURAL DIFFERENCE
            </div>
            <h2 className="text-[32px] sm:text-[40px] font-normal tracking-[-0.02em]">
              {data.heading}
            </h2>
            <p className="mt-3 text-[15px] text-neutral-600">
              {data.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {data.tabs.map((tab, idx) => (
              <button
                key={tab.label}
                type="button"
                onClick={() => setTabIdx(idx)}
                className={`px-4 py-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
                  idx === tabIdx
                    ? "bg-[#111111] text-white"
                    : "bg-white text-neutral-700 border border-neutral-200 hover:bg-neutral-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-[14px] bg-white border border-neutral-200 p-8">
            <div className="font-mono text-[10.5px] uppercase tracking-wider text-neutral-400 mb-2">
              FRAGILE WRAPPER APPROACH
            </div>
            <h3 className="text-[22px] font-normal text-neutral-700 mb-6">
              {current.legacyTitle}
            </h3>
            <ul className="space-y-3.5 text-[14px] text-neutral-500">
              {current.legacyPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-neutral-300 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[14px] bg-[#111111] text-white p-8">
            <div className="font-mono text-[10.5px] uppercase tracking-wider text-neutral-400 mb-2">
              KAVYA PRODUCTION SYSTEMS
            </div>
            <h3 className="text-[22px] font-normal text-white mb-6">
              {current.kavyaTitle}
            </h3>
            <ul className="space-y-3.5 text-[14px] text-neutral-200">
              {current.kavyaPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * Interactive Expandable Specification & FAQ Accordion
 * ========================================================================== */

export interface AccordionSectionData {
  kind: "accordion-specs";
  eyebrow?: string;
  heading: string;
  subtitle: string;
  items: { title: string; summary: string; tags: string[] }[];
}

export function SectionAccordionSpecs({ data }: { data: AccordionSectionData }) {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section className="bg-white text-[#111111] py-20 lg:py-24 border-t border-neutral-100">
      <div className="max-w-[1260px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 mb-3">
            {data.eyebrow || "TECHNICAL SPECIFICATIONS"}
          </div>
          <h2 className="text-[32px] sm:text-[40px] font-normal leading-[1.12] tracking-[-0.02em]">
            {data.heading}
          </h2>
          <p className="mt-4 text-[15px] leading-[1.65] text-neutral-600">
            {data.subtitle}
          </p>
        </div>

        <div className="lg:col-span-7 divide-y divide-neutral-200 border-y border-neutral-200">
          {data.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.title} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-[18px] font-normal text-[#111111]">
                    {item.title}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-neutral-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="mt-3.5 pr-6">
                    <p className="text-[14.5px] leading-[1.65] text-neutral-600">
                      {item.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[10.5px] px-2.5 py-1 rounded bg-[#F3F4F6] text-neutral-700"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * Interactive 4-Phase Delivery Roadmap Timeline
 * ========================================================================== */

export interface TimelineSectionData {
  kind: "timeline-roadmap";
  heading: string;
  subtitle: string;
  phases: {
    phase: string;
    title: string;
    deliverable: string;
    details: string;
  }[];
}

export function SectionTimelineRoadmap({ data }: { data: TimelineSectionData }) {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-[#0B0D11] text-white py-20 lg:py-24">
      <div className="max-w-[1260px] mx-auto px-6 lg:px-10">
        <div className="max-w-[680px] mb-12">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400 mb-3">
            DELIVERY CADENCE
          </div>
          <h2 className="text-[32px] sm:text-[42px] font-normal tracking-[-0.02em]">
            {data.heading}
          </h2>
          <p className="mt-3 text-[15.5px] text-neutral-300">{data.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {data.phases.map((p, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={p.phase}
                type="button"
                onClick={() => setActive(idx)}
                className={`text-left rounded-[14px] p-6 border transition-all cursor-pointer flex flex-col justify-between min-h-[210px] ${
                  isActive
                    ? "bg-white text-[#111111] border-white"
                    : "bg-white/[0.04] text-white border-white/10 hover:bg-white/[0.08]"
                }`}
              >
                <div>
                  <div
                    className={`font-mono text-[10.5px] uppercase tracking-wider mb-3 ${
                      isActive ? "text-neutral-500" : "text-neutral-400"
                    }`}
                  >
                    {p.phase}
                  </div>
                  <h3 className="text-[19px] font-normal leading-snug">
                    {p.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-[13px] leading-[1.6] ${
                      isActive ? "text-neutral-600" : "text-neutral-400"
                    }`}
                  >
                    {p.details}
                  </p>
                </div>
                <div
                  className={`mt-5 pt-3 border-t font-mono text-[11px] ${
                    isActive
                      ? "border-neutral-200 text-[#111111]"
                      : "border-white/10 text-neutral-300"
                  }`}
                >
                  Output: {p.deliverable}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
