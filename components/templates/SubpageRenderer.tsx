import React from "react";
import type { ModularPageConfig } from "@/components/page-builder/ModularPageRenderer";
import { ModularPageRenderer } from "@/components/page-builder/ModularPageRenderer";

export function SubpageRenderer({ content }: { content: ModularPageConfig }) {
  return <ModularPageRenderer config={content} />;
}
