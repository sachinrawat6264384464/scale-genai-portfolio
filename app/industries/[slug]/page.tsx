import React from "react";
import { notFound } from "next/navigation";
import { NAVIGATION_DATA } from "@/components/navigation/navigation-data";
import { getSubpageContent } from "@/lib/subpage-content";
import { SubpageRenderer } from "@/components/templates/SubpageRenderer";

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
  const content = getSubpageContent(`/industries/${slug}`);
  if (!content) notFound();

  return <SubpageRenderer content={content} />;
}
