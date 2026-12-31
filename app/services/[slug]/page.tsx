import React from "react";
import { notFound } from "next/navigation";
import { NAVIGATION_DATA } from "@/components/navigation/navigation-data";
import { getSubpageContent } from "@/lib/subpage-content";
import { SubpageRenderer } from "@/components/templates/SubpageRenderer";

const servicesCategory = NAVIGATION_DATA.find((c) => c.id === "services")!;
const allServices = servicesCategory.groups.flatMap((g) => g.items);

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
  const content = getSubpageContent(`/services/${slug}`);
  if (!content) notFound();

  return <SubpageRenderer content={content} />;
}
