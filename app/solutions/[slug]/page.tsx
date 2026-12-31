import React from "react";
import { notFound } from "next/navigation";
import { NAVIGATION_DATA } from "@/components/navigation/navigation-data";
import { TopicPageShell } from "@/components/navigation/TopicPageShell";

const solutionsCategory = NAVIGATION_DATA.find((c) => c.id === "solutions")!;
const allSolutions = solutionsCategory.groups.flatMap((g) => g.items);

export function generateStaticParams() {
  return allSolutions.map((s) => ({
    slug: s.href.replace("/solutions/", ""),
  }));
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = allSolutions.find((s) => s.href === `/solutions/${slug}`);
  if (!entry) notFound();

  return (
    <TopicPageShell
      eyebrow="Solutions · Enterprise AI Systems"
      title={entry.label}
      summary={
        entry.description ||
        `End-to-end ${entry.label} engineered to connect directly with your operational systems and deliver reliable execution at scale.`
      }
      highlights={[
        "End-to-end workflow mapping from trigger events to verified system actions.",
        "Human-in-the-loop escalation paths and exception handling for edge cases.",
        "Seamless integration with CRMs, ERPs, ticketing platforms, and internal databases.",
      ]}
      architectureNote="We design each solution around clear operational metrics—latency, accuracy, escalation rate, and cost per execution—with observability built in from day one."
      siblingItems={allSolutions}
      currentHref={entry.href}
    />
  );
}
