import React from "react";
import { notFound } from "next/navigation";
import { NAVIGATION_DATA } from "@/components/navigation/navigation-data";
import { getSubpageContent } from "@/lib/subpage-content";
import { SubpageRenderer } from "@/components/templates/SubpageRenderer";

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
  const content = getSubpageContent(`/resources/${slug}`);
  if (!content) notFound();

  return <SubpageRenderer content={content} />;
}
