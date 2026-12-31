"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  Database,
  Layers,
  Send,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";
import {
  HeroCircuitDiagram,
  SplitCtaButton,
} from "@/components/templates/TemplateShared";

export type HeroVariantKind =
  | "split-3d-circuit"
  | "rounded-photo-bleed"
  | "tactical-topography"
  | "centered-terminal"
  | "editorial-asymmetric"
  | "interactive-split-canvas"
  | "bento-grid-mosaic"
  | "blueprint-grid";

export interface HeroConfig {
  variant: HeroVariantKind;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  accentHex?: string;
  image?: string;
  secondaryImage?: string;
  pillars?: { title: string; description: string }[];
  stackBadges?: string[];
  terminalTabs?: {
    label: string;
    command: string;
    lines: string[];
    status: string;
  }[];
  dossierStats?: { label: string; value: string; note: string }[];
  chatPrompts?: {
    user: string;
    steps: string[];
    reply: string;
  }[];
}

export function HeroRenderer({ hero }: { hero: HeroConfig }) {
  switch (hero.variant) {
    case "split-3d-circuit":
      return <HeroSplitCircuit hero={hero} />;
    case "rounded-photo-bleed":
      return <HeroRoundedPhotoBleed hero={hero} />;
    case "tactical-topography":
      return <HeroTacticalTopography hero={hero} />;
    case "centered-terminal":
      return <HeroCenteredTerminal hero={hero} />;
    case "editorial-asymmetric":
      return <HeroEditorialAsymmetric hero={hero} />;
    case "interactive-split-canvas":
      return <HeroInteractiveSplitCanvas hero={hero} />;
    case "bento-grid-mosaic":
      return <HeroBentoGridMosaic hero={hero} />;
    case "blueprint-grid":
      return <HeroBlueprintGrid hero={hero} />;
  }
}

/* 1. Black Split Hero + Isometric 3D Circuit + 3 Numbered Pillars */
function HeroSplitCircuit({ hero }: { hero: HeroConfig }) {
  const pillars = hero.pillars || [
    { title: "Schema-Validated", description: "Strict typed contracts around every autonomous action." },
    { title: "Targeted at Bottlenecks", description: "Engineered around measurable manual workflow steps." },
    { title: "Full Code Ownership", description: "Deploy inside your own cloud without vendor lock-in." },
  ];

  return (
    <section className="bg-black text-white pt-10 pb-16 lg:pt-14 lg:pb-24">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-400 mb-4">
              {hero.eyebrow}
            </div>
            <h1 className="text-[40px] sm:text-[52px] lg:text-[60px] font-normal leading-[1.06] tracking-[-0.025em] text-white">
              {hero.title}
            </h1>
            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.55] text-neutral-300 max-w-[520px]">
              {hero.subtitle}
            </p>
            <div className="mt-8">
              <SplitCtaButton
                label={hero.ctaLabel}
                href={hero.ctaHref || "/demo"}
                variant="light"
              />
            </div>
          </div>
          <div className="lg:col-span-6">
            <HeroCircuitDiagram />
          </div>
        </div>

        <div className="mt-14 pt-9 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {pillars.map((pillar, idx) => (
            <div key={pillar.title}>
              <div className="font-mono text-[11px] text-neutral-500 mb-3">
                0{idx + 1}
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
  );
}

/* 2. Full-Width Rounded Atmospheric Photo Bleed */
function HeroRoundedPhotoBleed({ hero }: { hero: HeroConfig }) {
  return (
    <section className="bg-white px-4 sm:px-6 lg:px-8 pt-4 pb-12">
      <div className="max-w-[1320px] mx-auto">
        <div className="relative rounded-[16px] overflow-hidden bg-[#0A0C0E] min-h-[500px] sm:min-h-[560px] lg:min-h-[600px] flex items-end">
          <img
            src={hero.image || "/images/page-hero-night.jpg"}
            alt={hero.title}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/25" />

          <div className="relative z-10 w-full p-8 sm:p-12 lg:p-16 max-w-[840px]">
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-300 mb-3">
              {hero.eyebrow}
            </div>
            <h1 className="text-[38px] sm:text-[50px] lg:text-[58px] font-normal leading-[1.06] tracking-[-0.025em] text-white">
              {hero.title}
            </h1>
            <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.55] text-neutral-200 max-w-[580px]">
              {hero.subtitle}
            </p>
            <div className="mt-8">
              <SplitCtaButton
                label={hero.ctaLabel}
                href={hero.ctaHref || "/demo"}
                variant="light"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 3. Rounded Tactical Telemetry Hero + Protocol Stack Strip */
function HeroTacticalTopography({ hero }: { hero: HeroConfig }) {
  const badges = hero.stackBadges || [
    "POSTGRES + PGVECTOR",
    "HYBRID BM25",
    "STRUCTURED JSON",
    "OPENTELEMETRY",
  ];
  return (
    <section className="bg-white px-4 sm:px-6 lg:px-8 pt-4">
      <div className="max-w-[1320px] mx-auto">
        <div className="relative rounded-[16px] overflow-hidden bg-[#030508] min-h-[470px] sm:min-h-[530px] lg:min-h-[560px] flex items-end">
          <img
            src={hero.image || "/images/page-telemetry.jpg"}
            alt={hero.title}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15" />

          <div className="relative z-10 w-full p-8 sm:p-12 lg:p-16 max-w-[780px]">
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-300 mb-3">
              {hero.eyebrow}
            </div>
            <h1 className="text-[38px] sm:text-[50px] lg:text-[58px] font-normal leading-[1.06] tracking-[-0.025em] text-white">
              {hero.title}
            </h1>
            <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.55] text-neutral-200 max-w-[560px]">
              {hero.subtitle}
            </p>
            <div className="mt-8">
              <SplitCtaButton
                label={hero.ctaLabel}
                href={hero.ctaHref || "/demo"}
                variant="light"
              />
            </div>
          </div>
        </div>

        <div className="py-10 border-b border-neutral-100 text-center">
          <p className="text-[12.5px] text-neutral-500">
            Engineered for high-reliability enterprise infrastructure.{" "}
            <Link
              href="/company/how-we-work"
              className="text-[#3B5B8C] hover:underline font-medium"
            >
              Inspect architecture methodology →
            </Link>
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {badges.map((badge) => (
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
  );
}

/* 4. Centered Dark Headline + Interactive Live Multi-Tab Execution Terminal */
function HeroCenteredTerminal({ hero }: { hero: HeroConfig }) {
  const tabs = hero.terminalTabs || [
    {
      label: "orchestrator.ts",
      command: "kavya run --pipeline agent-router --strict-schema",
      lines: [
        "[00:00.012] loaded typed tool manifest (8 connectors, zero-trust RBAC)",
        "[00:00.084] planner -> delegated subtask_id=req_04 to VerificationWorker",
        "[00:00.219] schema_validate(output) -> PASS (confidence: 0.98)",
        "[00:00.264] committed idempotent state diff -> postgres.audit_log",
      ],
      status: "200 OK · DETERMINISTIC",
    },
    {
      label: "guardrails.json",
      command: "kavya check --evals regression-suite.yaml",
      lines: [
        "{",
        '  "policy_gate": "enforced",',
        '  "max_tool_depth": 12,',
        '  "human_escalation_threshold": 0.85,',
        '  "pii_redaction": "active"',
        "}",
      ],
      status: "GUARDRAILS VERIFIED",
    },
  ];
  const [tabIdx, setTabIdx] = useState(0);
  const active = tabs[tabIdx] || tabs[0];
  const accent = hero.accentHex || "#60A5FA";

  return (
    <section className="relative bg-[#05070B] text-white pt-12 pb-20 lg:pt-16 lg:pb-24 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-35"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 0%, ${accent}33, transparent 58%)`,
        }}
      />
      <div className="relative z-10 max-w-[1160px] mx-auto px-6 lg:px-10 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/15 bg-white/[0.04] font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-300 mb-6">
          <Terminal className="w-3.5 h-3.5" style={{ color: accent }} />
          <span>{hero.eyebrow}</span>
        </div>

        <h1 className="text-[40px] sm:text-[54px] lg:text-[64px] font-normal leading-[1.05] tracking-[-0.03em] text-white max-w-[880px] mx-auto">
          {hero.title}
        </h1>
        <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.6] text-neutral-300 max-w-[680px] mx-auto">
          {hero.subtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <SplitCtaButton
            label={hero.ctaLabel}
            href={hero.ctaHref || "/demo"}
            variant="light"
          />
          {hero.secondaryLabel && (
            <Link
              href={hero.secondaryHref || "/company/how-we-work"}
              className="px-5 py-3 rounded-[10px] border border-white/20 text-[13.5px] font-medium text-neutral-200 hover:bg-white/10 transition-colors"
            >
              {hero.secondaryLabel}
            </Link>
          )}
        </div>

        {/* Interactive Console Window */}
        <div className="mt-12 rounded-[16px] border border-white/15 bg-[#0C1018] text-left shadow-2xl overflow-hidden max-w-[920px] mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-white/10 bg-[#121722]">
            <div className="flex items-center gap-2">
              {tabs.map((tab, idx) => (
                <button
                  key={tab.label}
                  type="button"
                  onClick={() => setTabIdx(idx)}
                  className={`px-3 py-1 rounded-md font-mono text-[11.5px] transition-colors cursor-pointer ${
                    idx === tabIdx
                      ? "bg-white text-[#111111] font-medium"
                      : "text-neutral-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <span
              className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded border"
              style={{
                borderColor: `${accent}55`,
                color: accent,
                backgroundColor: `${accent}14`,
              }}
            >
              {active.status}
            </span>
          </div>

          <div className="p-6 sm:p-8 font-mono text-[12.5px] sm:text-[13px] leading-[1.75]">
            <div className="text-neutral-400 mb-3">$ {active.command}</div>
            <div className="space-y-1.5 text-neutral-200">
              {active.lines.map((line, i) => (
                <div key={i} className="break-words">
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 5. Warm Alabaster Editorial Asymmetric Split + Specification Dossier Card */
function HeroEditorialAsymmetric({ hero }: { hero: HeroConfig }) {
  const accent = hero.accentHex || "#3D5A52";
  const stats = hero.dossierStats || [
    { label: "Architecture", value: "API-First", note: "Zero brittle UI scraping or fragile scripts" },
    { label: "Verification", value: "Typed Schemas", note: "Deterministic validation prior to state commit" },
    { label: "Deployment", value: "Your Cloud", note: "Full codebase and data pipeline ownership" },
  ];

  return (
    <section className="bg-[#F6F4EF] text-[#111111] pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-black/10">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <div
                className="inline-block font-mono text-[11px] uppercase tracking-[0.14em] px-3 py-1 rounded-md mb-6"
                style={{ backgroundColor: `${accent}18`, color: accent }}
              >
                {hero.eyebrow}
              </div>
              <h1 className="text-[42px] sm:text-[54px] lg:text-[62px] font-normal leading-[1.04] tracking-[-0.03em] text-[#111111]">
                {hero.title}
              </h1>
              <p className="mt-6 text-[17px] leading-[1.6] text-neutral-700 max-w-[580px]">
                {hero.subtitle}
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-black/10 flex flex-wrap items-center gap-4">
              <SplitCtaButton
                label={hero.ctaLabel}
                href={hero.ctaHref || "/demo"}
                variant="bordered"
              />
              <Link
                href="/company/our-approach"
                className="text-[13.5px] font-medium text-neutral-700 hover:text-black inline-flex items-center gap-1.5"
              >
                <span>See engineering standards</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              className="h-full rounded-[16px] p-8 sm:p-10 text-white flex flex-col justify-between"
              style={{ backgroundColor: accent }}
            >
              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/75 mb-6">
                  SYSTEM SPECIFICATION BRIEF
                </div>
                <div className="space-y-6">
                  {stats.map((st, idx) => (
                    <div
                      key={st.label}
                      className={idx > 0 ? "pt-6 border-t border-white/15" : ""}
                    >
                      <div className="font-mono text-[10.5px] uppercase tracking-wider text-white/70">
                        {st.label}
                      </div>
                      <div className="text-[24px] font-normal text-white mt-1">
                        {st.value}
                      </div>
                      <div className="text-[13px] text-white/85 mt-1 leading-relaxed">
                        {st.note}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-white/15 flex items-center justify-between text-[12px] font-mono text-white/80">
                <span>KAVYA AI SOLUTION</span>
                <span>PRODUCTION GRADE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 6. Obsidian Split Hero + Interactive Right Conversation / Tool-Call Simulator */
function HeroInteractiveSplitCanvas({ hero }: { hero: HeroConfig }) {
  const prompts = hero.chatPrompts || [
    {
      user: "Check account #4821 order status and issue shipping update.",
      steps: ["Auth token verified", "ERP order lookup -> Shipped", "Tracking link formatted"],
      reply: "Order #4821 departed on carrier route #77A. Tracking details dispatched and ticket status updated.",
    },
    {
      user: "Summarize open escalation tickets requiring engineering review.",
      steps: ["Filter SLA > 4h", "Cluster root causes", "Prepare structured digest"],
      reply: "3 high-priority items identified across Webhook Sync & Auth Refresh—ranked checklist attached for on-call review.",
    },
  ];
  const [selectedPrompt, setSelectedPrompt] = useState(0);
  const current = prompts[selectedPrompt] || prompts[0];
  const accent = hero.accentHex || "#8BA2B7";

  return (
    <section className="bg-[#0B0D12] text-white pt-12 pb-20 lg:pt-16 lg:pb-24">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-400 mb-4">
              {hero.eyebrow}
            </div>
            <h1 className="text-[40px] sm:text-[50px] lg:text-[58px] font-normal leading-[1.06] tracking-[-0.025em] text-white">
              {hero.title}
            </h1>
            <p className="mt-5 text-[16px] leading-[1.6] text-neutral-300 max-w-[530px]">
              {hero.subtitle}
            </p>
            <div className="mt-8">
              <SplitCtaButton
                label={hero.ctaLabel}
                href={hero.ctaHref || "/demo"}
                variant="light"
              />
            </div>
          </div>

          {/* Right Live Assistant Simulation Card */}
          <div className="lg:col-span-6">
            <div className="rounded-[16px] border border-white/15 bg-[#12161F] p-6 sm:p-7 shadow-2xl">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[#0B0D12]"
                    style={{ backgroundColor: accent }}
                  >
                    <Bot className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[13.5px] font-medium text-white">
                      Kavya Interactive Agent Simulator
                    </div>
                    <div className="font-mono text-[10px] text-neutral-400">
                      Click scenario below to preview runtime behavior
                    </div>
                  </div>
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              </div>

              {/* Scenario switcher */}
              <div className="mt-4 flex flex-wrap gap-2">
                {prompts.map((p, idx) => (
                  <button
                    key={p.user}
                    type="button"
                    onClick={() => setSelectedPrompt(idx)}
                    className={`px-3 py-1.5 rounded-lg text-[12px] text-left transition-colors cursor-pointer border ${
                      idx === selectedPrompt
                        ? "bg-white text-[#111111] border-white font-medium"
                        : "bg-white/[0.04] text-neutral-300 border-white/10 hover:bg-white/[0.08]"
                    }`}
                  >
                    Scenario 0{idx + 1}
                  </button>
                ))}
              </div>

              <div className="mt-5 space-y-4">
                <div className="rounded-xl bg-white/[0.06] p-3.5 text-[13.5px] text-white flex items-start gap-2.5">
                  <Send className="w-3.5 h-3.5 mt-1 shrink-0 text-neutral-400" />
                  <span>{current.user}</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {current.steps.map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/40 border border-white/10 font-mono text-[11px] text-neutral-300"
                    >
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      {s}
                    </span>
                  ))}
                </div>

                <div
                  className="rounded-xl p-4 text-[13.5px] leading-[1.6] text-[#0B0F14]"
                  style={{ backgroundColor: accent }}
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider opacity-75 mb-1">
                    Verified System Response
                  </div>
                  {current.reply}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 7. Clean White Top Copy + 4-Tile Asymmetric Bento Mosaic Hero */
function HeroBentoGridMosaic({ hero }: { hero: HeroConfig }) {
  const accent = hero.accentHex || "#1E293B";
  return (
    <section className="bg-white text-[#111111] pt-10 pb-16 lg:pt-14 lg:pb-20 border-b border-neutral-100">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="max-w-[820px]">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 mb-4">
            {hero.eyebrow}
          </div>
          <h1 className="text-[40px] sm:text-[52px] lg:text-[60px] font-normal leading-[1.06] tracking-[-0.025em] text-[#111111]">
            {hero.title}
          </h1>
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="text-[16px] leading-[1.6] text-neutral-600 max-w-[540px]">
              {hero.subtitle}
            </p>
            <div className="shrink-0">
              <SplitCtaButton
                label={hero.ctaLabel}
                href={hero.ctaHref || "/demo"}
                variant="bordered"
              />
            </div>
          </div>
        </div>

        {/* 4-tile asymmetric mosaic */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-6 rounded-[16px] overflow-hidden relative min-h-[280px] bg-neutral-900">
            <img
              src={hero.image || "/images/page-collab-1.jpg"}
              alt={hero.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-6">
              <span className="text-white text-[14px] font-medium">
                Production UI & Real-Time Streaming Workflows
              </span>
            </div>
          </div>

          <div
            className="md:col-span-3 rounded-[16px] p-7 text-white flex flex-col justify-between min-h-[280px]"
            style={{ backgroundColor: accent }}
          >
            <Layers className="w-6 h-6 opacity-80" />
            <div>
              <div className="font-mono text-[10.5px] uppercase tracking-wider text-white/70 mb-2">
                ARCHITECTURE
              </div>
              <div className="text-[20px] font-normal leading-snug">
                Full-Stack TypeScript, Python & Relational Data
              </div>
            </div>
          </div>

          <div className="md:col-span-3 rounded-[16px] overflow-hidden relative min-h-[280px] bg-[#F3F4F6] border border-neutral-200 p-7 flex flex-col justify-between">
            <Sparkles className="w-6 h-6 text-[#111111]" />
            <div>
              <div className="font-mono text-[10.5px] uppercase tracking-wider text-neutral-500 mb-2">
                GUARANTEE
              </div>
              <div className="text-[20px] font-normal leading-snug text-[#111111]">
                Clean Codebase Ownership & CI/CD Hardening
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 8. Architectural Blueprint Grid Hero + Horizontal System Flow Strip */
function HeroBlueprintGrid({ hero }: { hero: HeroConfig }) {
  const accent = hero.accentHex || "#7DD3FC";
  const nodes = hero.stackBadges || [
    "Event Intake",
    "Schema Gate",
    "AI Worker",
    "Verified Write",
  ];

  return (
    <section
      className="relative bg-[#0C121D] text-white pt-12 pb-20 lg:pt-16 lg:pb-24 overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <div
              className="font-mono text-[11px] uppercase tracking-[0.14em] mb-4"
              style={{ color: accent }}
            >
              {hero.eyebrow}
            </div>
            <h1 className="text-[40px] sm:text-[52px] lg:text-[62px] font-normal leading-[1.05] tracking-[-0.025em] text-white">
              {hero.title}
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-[15.5px] leading-[1.6] text-neutral-300">
              {hero.subtitle}
            </p>
            <div className="mt-6">
              <SplitCtaButton
                label={hero.ctaLabel}
                href={hero.ctaHref || "/demo"}
                variant="light"
              />
            </div>
          </div>
        </div>

        {/* Horizontal connected blueprint pipeline */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {nodes.map((node, idx) => {
            const icons = [Database, Cpu, Workflow, Layers];
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={node}
                className="rounded-[12px] border border-white/15 bg-[#121A2A]/90 p-5 flex items-center justify-between"
              >
                <div>
                  <div className="font-mono text-[10px] text-neutral-400">
                    STAGE 0{idx + 1}
                  </div>
                  <div className="text-[15px] font-medium text-white mt-1">
                    {node}
                  </div>
                </div>
                <Icon className="w-5 h-5" style={{ color: accent }} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
