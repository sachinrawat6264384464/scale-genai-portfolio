import React from "react";
import { notFound } from "next/navigation";
import { NAVIGATION_DATA } from "@/components/navigation/navigation-data";
import { TopicPageShell } from "@/components/navigation/TopicPageShell";

const servicesCategory = NAVIGATION_DATA.find((c) => c.id === "services")!;
const allServices = servicesCategory.groups.flatMap((g) =>
  g.items.map((item) => ({ ...item, groupTitle: g.title || "Services", groupItems: g.items }))
);

export function generateStaticParams() {
  return allServices.map((s) => ({
    slug: s.href.replace("/services/", ""),
  }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = allServices.find((s) => s.href === `/services/${slug}`);
  if (!entry) notFound();

  return (
    <TopicPageShell
      eyebrow={`Services · ${entry.groupTitle}`}
      title={entry.label}
      summary={`We architect and deploy production-ready ${entry.label} engineered for reliability, observability, and tight integration with your existing APIs, databases, and operational tools.`}
      highlights={[
        "Modular system architecture tailored to your existing infrastructure and data pipelines.",
        "Deterministic guardrails, structured tool calling, and real-time execution tracing.",
        "Role-scoped access controls, audit logging, and continuous evaluation benchmarks.",
      ]}
      architectureNote="Every implementation is built as maintainable production software—not a standalone prototype—so your engineering and operations teams keep full control over models, data, and deployment environments."
      siblingItems={entry.groupItems}
      currentHref={entry.href}
    />
  );
}
