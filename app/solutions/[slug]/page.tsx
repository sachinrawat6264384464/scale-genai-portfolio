import React from "react";
import { notFound } from "next/navigation";
import { NAVIGATION_DATA } from "@/components/navigation/navigation-data";
import { getSubpageContent } from "@/lib/subpage-content";
import { SubpageRenderer } from "@/components/templates/SubpageRenderer";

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
  const content = getSubpageContent(`/solutions/${slug}`);
  if (!content) notFound();

  return <SubpageRenderer content={content} />;
}
