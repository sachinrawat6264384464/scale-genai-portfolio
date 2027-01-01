import React from "react";

export function BrandLogoMark({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" />
      <path d="M12 7v10M7.5 9.5L16.5 14.5M16.5 9.5L7.5 14.5" />
    </svg>
  );
}

const CAPABILITY_ITEMS = [
  "SaaS Platforms",
  "AI Agents",
  "Multi-Agent Systems",
  "Hybrid RAG",
  "Workflow Automation",
  "Next.js + TypeScript",
  "Python + PostgreSQL",
];

export function PartnerLogoMarquee() {
  return (
    <div
      className="relative w-full max-w-[480px] overflow-hidden py-2"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
      }}
    >
      <div className="animate-marquee items-center gap-5 text-white/85">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            className="flex items-center gap-3 shrink-0"
            aria-hidden={dup === 1 ? "true" : undefined}
          >
            {CAPABILITY_ITEMS.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="px-3 py-1.5 rounded-md border border-white/15 bg-white/[0.04] font-mono text-[11px] tracking-[0.06em] uppercase text-neutral-300 whitespace-nowrap"
              >
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function TestimonialBrandLogo({
  shortLabel,
  tag,
  active,
}: {
  shortLabel: string;
  tag: string;
  active: boolean;
}) {
  return (
    <div
      className={`text-left w-full px-1 transition-colors duration-300 ${
        active ? "text-white" : "text-[#111111]"
      }`}
    >
      <div
        className={`font-mono text-[8.5px] uppercase tracking-[0.1em] ${
          active ? "text-neutral-400" : "text-[#111111]/65"
        }`}
      >
        {tag.split(" / ")[0]}
      </div>
      <div className="text-[12.5px] font-medium leading-tight mt-1">
        {shortLabel}
      </div>
    </div>
  );
}

const STACK_PILLARS = [
  { name: "Next.js", tag: "FRONTEND & SSR" },
  { name: "TypeScript", tag: "TYPED APIS" },
  { name: "Python", tag: "AGENT WORKERS" },
  { name: "PostgreSQL", tag: "RELATIONAL + RLS" },
  { name: "pgvector", tag: "HYBRID RAG" },
  { name: "Multi-LLM", tag: "GATEWAY ROUTING" },
  { name: "Stripe Billing", tag: "SAAS METERING" },
  { name: "OpenTelemetry", tag: "OBSERVABILITY" },
];

export function DemoTrustedLogosGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[#1B222A]">
      {STACK_PILLARS.map((pillar) => (
        <div
          key={pillar.name}
          className="rounded-lg border border-[#1B222A]/20 bg-white/35 px-3 py-3 text-center"
        >
          <div className="text-[13px] font-semibold tracking-tight">
            {pillar.name}
          </div>
          <div className="font-mono text-[8.5px] tracking-[0.08em] uppercase text-[#1B222A]/70 mt-0.5">
            {pillar.tag}
          </div>
        </div>
      ))}
    </div>
  );
}
