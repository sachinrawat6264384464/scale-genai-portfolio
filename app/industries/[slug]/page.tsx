import React from "react";
import { notFound } from "next/navigation";
import { NAVIGATION_DATA } from "@/components/navigation/navigation-data";
import { TopicPageShell } from "@/components/navigation/TopicPageShell";

const industriesCategory = NAVIGATION_DATA.find((c) => c.id === "industries")!;
const allIndustries = industriesCategory.groups.flatMap((g) => g.items);

export function generateStaticParams() {
  return allIndustries.map((i) => ({
    slug: i.href.replace("/industries/", ""),
  }));
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = allIndustries.find((i) => i.href === `/industries/${slug}`);
  if (!entry) notFound();

  return (
    <TopicPageShell
      eyebrow="Industries · Domain Systems"
      title={entry.label}
      summary={
        entry.description ||
        `Purpose-built AI agents, retrieval systems, and workflow automation tailored to ${entry.label} operations.`
      }
      highlights={[
        "Domain-tuned retrieval and citation pipelines grounded in verified internal records.",
        "Strict permission boundaries, data isolation, and audit-ready output logging.",
        "Workflow automation engineered around sector-specific compliance and SLA requirements.",
      ]}
      architectureNote="Rather than deploying generic prompts, we calibrate schemas, evaluation datasets, and fallback guardrails around the real operational constraints of your sector."
      siblingItems={allIndustries}
      currentHref={entry.href}
    />
  );
}
