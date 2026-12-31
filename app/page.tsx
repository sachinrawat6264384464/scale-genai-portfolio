"use client";

import React from "react";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/sections/HeroSection";
import { ProcessShowcaseSection } from "@/sections/ProcessShowcaseSection";
import { FrontierBannerSection } from "@/sections/FrontierBannerSection";
import { StackOwnershipSection } from "@/sections/StackOwnershipSection";
import { TrustSection } from "@/sections/TrustSection";
import { FlywheelSection } from "@/sections/FlywheelSection";
import { DialectSection } from "@/sections/DialectSection";
import { DifferentiatorsSection } from "@/sections/DifferentiatorsSection";
import { SecuritySection } from "@/sections/SecuritySection";
import { TestimonialsSection } from "@/sections/TestimonialsSection";
import { CtaSection } from "@/sections/CtaSection";

export default function HomePage() {
  useSmoothScroll();

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <Navbar theme="dark" />
      <main className="flex-1">
        <HeroSection />
        <ProcessShowcaseSection />
        <FrontierBannerSection />
        <StackOwnershipSection />
        <TrustSection />
        <FlywheelSection />
        <DialectSection />
        <DifferentiatorsSection />
        <SecuritySection />
        <TestimonialsSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
