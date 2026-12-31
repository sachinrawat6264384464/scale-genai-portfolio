import React from "react";
import { notFound } from "next/navigation";
import { NAVIGATION_DATA } from "@/components/navigation/navigation-data";
import { TopicPageShell } from "@/components/navigation/TopicPageShell";

const resourcesCategory = NAVIGATION_DATA.find((c) => c.id === "resources")!;
const allResources = resourcesCategory.groups.flatMap((g) => g.items);

export function generateStaticParams() {
  return allResources.map((r) => ({
    slug: r.href.replace("/resources/", ""),
  }));
}

export default async function ResourceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = allResources.find((r) => r.href === `/resources/${slug}`);
  if (!entry) notFound();

  return (
    <TopicPageShell
      eyebrow="Resources · Knowledge Hub"
      title={entry.label}
      summary={`${entry.description || entry.label} This section is being organized with engineering notes, integration references, and practical architecture guidance from our systems team.`}
      highlights={[
        "Architecture patterns for multi-agent orchestration and deterministic workflows.",
        "Practical guidance on hybrid RAG retrieval, chunking, and evaluation setups.",
        "Direct technical walkthroughs available via our engineering team on request.",
      ]}
      architectureNote="We publish practical engineering documentation grounded in real implementation patterns—reach out directly if you need a tailored technical walkthrough for your environment."
      siblingItems={allResources}
      currentHref={entry.href}
    />
  );
}
