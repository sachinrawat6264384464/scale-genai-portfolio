import React from "react";
import type { SubpageConfig } from "@/lib/subpage-content";
import { PageTemplateA } from "./PageTemplateA";
import { PageTemplateB } from "./PageTemplateB";
import { PageTemplateC } from "./PageTemplateC";

export function SubpageRenderer({ content }: { content: SubpageConfig }) {
  if (content.template === "template-a") {
    return <PageTemplateA content={content} />;
  }
  if (content.template === "template-b") {
    return <PageTemplateB content={content} />;
  }
  return <PageTemplateC content={content} />;
}
