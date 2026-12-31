import React from "react";
import { notFound } from "next/navigation";
import { NAVIGATION_DATA } from "@/components/navigation/navigation-data";
import { getSubpageContent } from "@/lib/subpage-content";
import { SubpageRenderer } from "@/components/templates/SubpageRenderer";

const companyCategory = NAVIGATION_DATA.find((c) => c.id === "company")!;
const allCompany = companyCategory.groups
  .flatMap((g) => g.items)
  .filter((item) => item.href.startsWith("/company/"));

export function generateStaticParams() {
  return allCompany.map((c) => ({
    slug: c.href.replace("/company/", ""),
  }));
}

export default async function CompanyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const content = getSubpageContent(`/company/${slug}`);
  if (!content) notFound();

  return <SubpageRenderer content={content} />;
}
