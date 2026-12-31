"use client";

import React from "react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/Footer";
import { HeroConfig, HeroRenderer } from "./HeroVariants";
import {
  AccordionSectionData,
  BentoSectionData,
  ChatPreviewSectionData,
  PipelineSectionData,
  RagSandboxSectionData,
  SectionAccordionSpecs,
  SectionBentoCapabilities,
  SectionChatPreview,
  SectionInteractivePipeline,
  SectionRagSandbox,
  SectionSplitComparison,
  SectionTimelineRoadmap,
  SplitComparisonData,
  TimelineSectionData,
} from "./InteractiveWidgets";
import {
  AlternatingShowcaseData,
  ArchitectureLoopData,
  InlineFormData,
  MetricsBannerData,
  MotionCtaData,
  RelatedCardsData,
  SectionAlternatingShowcase,
  SectionArchitectureLoop,
  SectionInlineForm,
  SectionMetricsBanner,
  SectionMotionCta,
  SectionRelatedCards,
  SectionStatementCard,
  SectionStickyCatalog,
  SectionTaupeCards,
  SectionWalkthroughStage,
  StatementCardData,
  StickyCatalogData,
  TaupeCardsData,
  WalkthroughStageData,
} from "./SectionBlocks";

export type PageSectionBlock =
  | PipelineSectionData
  | RagSandboxSectionData
  | ChatPreviewSectionData
  | BentoSectionData
  | SplitComparisonData
  | AccordionSectionData
  | TimelineSectionData
  | TaupeCardsData
  | StickyCatalogData
  | AlternatingShowcaseData
  | ArchitectureLoopData
  | MetricsBannerData
  | StatementCardData
  | WalkthroughStageData
  | InlineFormData
  | RelatedCardsData
  | MotionCtaData;

export interface ModularPageConfig {
  href: string;
  navbarTheme: "dark" | "light";
  hero: HeroConfig;
  sections: PageSectionBlock[];
}

export function ModularPageRenderer({ config }: { config: ModularPageConfig }) {
  return (
    <div
      className={`min-h-screen flex flex-col ${
        config.navbarTheme === "dark"
          ? "bg-black text-white"
          : "bg-white text-[#111111]"
      }`}
    >
      <Navbar theme={config.navbarTheme} />

      <main className="flex-1 pt-[68px]">
        <HeroRenderer hero={config.hero} />

        {config.sections.map((section, idx) => {
          const key = `${section.kind}-${idx}`;
          switch (section.kind) {
            case "interactive-pipeline":
              return <SectionInteractivePipeline key={key} data={section} />;
            case "interactive-rag-sandbox":
              return <SectionRagSandbox key={key} data={section} />;
            case "interactive-chat-preview":
              return <SectionChatPreview key={key} data={section} />;
            case "bento-capabilities":
              return <SectionBentoCapabilities key={key} data={section} />;
            case "split-comparison":
              return <SectionSplitComparison key={key} data={section} />;
            case "accordion-specs":
              return <SectionAccordionSpecs key={key} data={section} />;
            case "timeline-roadmap":
              return <SectionTimelineRoadmap key={key} data={section} />;
            case "taupe-cards":
              return <SectionTaupeCards key={key} data={section} />;
            case "sticky-catalog":
              return <SectionStickyCatalog key={key} data={section} />;
            case "alternating-showcase":
              return <SectionAlternatingShowcase key={key} data={section} />;
            case "architecture-loop":
              return <SectionArchitectureLoop key={key} data={section} />;
            case "metrics-banner":
              return <SectionMetricsBanner key={key} data={section} />;
            case "statement-card":
              return <SectionStatementCard key={key} data={section} />;
            case "walkthrough-stage":
              return <SectionWalkthroughStage key={key} data={section} />;
            case "inline-form":
              return <SectionInlineForm key={key} data={section} />;
            case "related-cards":
              return <SectionRelatedCards key={key} data={section} />;
            case "motion-cta":
              return <SectionMotionCta key={key} data={section} />;
          }
        })}
      </main>

      <Footer />
    </div>
  );
}
