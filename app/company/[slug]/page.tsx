import React from "react";
import { notFound } from "next/navigation";
import { NAVIGATION_DATA } from "@/components/navigation/navigation-data";
import { TopicPageShell } from "@/components/navigation/TopicPageShell";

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
  const entry = allCompany.find((c) => c.href === `/company/${slug}`);
  if (!entry) notFound();

  return (
    <TopicPageShell
      eyebrow="Company · Kavya AI Solution"
      title={entry.label}
      summary={
        entry.description ||
        `Learn more about ${entry.label} at Kavya AI Solution—how we partner with organizations to design, build, and maintain reliable AI software.`
      }
      highlights={[
        "Engineering-first delivery focused on measurable operational reliability.",
        "Clear architecture ownership—your team retains control over infrastructure and data.",
        "Collaborative discovery, iterative benchmarking, and production hardening.",
      ]}
      architectureNote="We focus on building real AI-powered business systems that integrate cleanly with existing enterprise software and deliver dependable results in production."
      siblingItems={companyCategory.groups.flatMap((g) => g.items)}
      currentHref={entry.href}
    />
  );
}
