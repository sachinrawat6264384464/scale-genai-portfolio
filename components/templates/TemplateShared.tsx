"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface SplitCtaButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: "light" | "bordered" | "dark";
  type?: "button" | "submit";
  className?: string;
}

/**
 * Signature split CTA button seen across all 3 reference page recordings:
 * crisp label + dark rounded chevron box on the right.
 */
export function SplitCtaButton({
  label,
  href,
  onClick,
  variant = "light",
  type = "button",
  className = "",
}: SplitCtaButtonProps) {
  const baseStyles =
    variant === "light"
      ? "bg-white text-[#111111] hover:bg-neutral-100 border border-transparent"
      : variant === "bordered"
      ? "bg-white text-[#111111] border-[1.5px] border-[#111111] hover:bg-neutral-50"
      : "bg-[#111111] text-white border border-white/15 hover:bg-[#1C1C1C]";

  const content = (
    <span
      className={`group inline-flex items-center gap-3.5 pl-4 pr-1.5 py-1.5 rounded-[10px] text-[13.5px] font-medium transition-all duration-200 ${baseStyles} ${className}`}
    >
      <span>{label}</span>
      <span className="w-7 h-7 rounded-[7px] bg-[#111111] text-white flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
        <ChevronRight className="w-3.5 h-3.5" />
      </span>
    </span>
  );

  if (href) {
    return (
      <Link href={href} className="inline-block">
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className="inline-block cursor-pointer">
      {content}
    </button>
  );
}

/**
 * Isometric animated conduit circuit diagram matching Recording 1 hero right visual.
 */
export function HeroCircuitDiagram() {
  return (
    <div className="relative w-full max-w-[600px] aspect-[4/3] mx-auto select-none pointer-events-none">
      <svg
        viewBox="0 0 640 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <radialGradient id="circuitGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.14)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
          <linearGradient id="conduitPulse" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.15)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.75)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.15)" />
          </linearGradient>
        </defs>

        <circle cx="320" cy="240" r="190" fill="url(#circuitGlow)" />

        {/* Main isometric axes */}
        <path
          d="M90 135 L540 365 M320 55 L320 435 M120 335 L520 145"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.2"
        />

        {/* Branching rounded circuit paths */}
        <path
          d="M210 196 L210 130 Q210 112 228 121 L295 154"
          stroke="rgba(255,255,255,0.42)"
          strokeWidth="1.3"
        />
        <path
          d="M265 224 L265 280 Q265 296 280 288 L355 250"
          stroke="rgba(255,255,255,0.38)"
          strokeWidth="1.3"
        />
        <path
          d="M320 165 L390 130 Q406 122 406 140 L406 235"
          stroke="rgba(255,255,255,0.46)"
          strokeWidth="1.3"
        />
        <path
          d="M375 268 L455 310 Q470 318 470 300 L470 218"
          stroke="rgba(255,255,255,0.36)"
          strokeWidth="1.3"
        />
        <path
          d="M165 298 L245 258 Q260 250 260 268 L260 355"
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="1.3"
        />
        <path
          d="M415 200 L495 160"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />

        {/* Flowing animated dash overlays */}
        <path
          d="M90 135 L540 365"
          stroke="url(#conduitPulse)"
          strokeWidth="1.8"
          strokeDasharray="18 28"
          className="animate-dash-flow"
        />
        <path
          d="M320 55 L320 435"
          stroke="url(#conduitPulse)"
          strokeWidth="1.6"
          strokeDasharray="14 26"
          className="animate-dash-flow"
        />

        {/* Isometric terminal tiles with chevron glyphs */}
        {[
          { x: 185, y: 112, scale: 1 },
          { x: 300, y: 95, scale: 0.9 },
          { x: 392, y: 115, scale: 1.05 },
          { x: 472, y: 168, scale: 0.92 },
          { x: 495, y: 318, scale: 1 },
          { x: 375, y: 356, scale: 0.95 },
          { x: 245, y: 345, scale: 1 },
          { x: 145, y: 278, scale: 0.88 },
          { x: 306, y: 222, scale: 1.15 },
        ].map((node, idx) => (
          <g
            key={idx}
            transform={`translate(${node.x}, ${node.y}) scale(${node.scale})`}
          >
            <polygon
              points="16,0 32,8 32,26 16,34 0,26 0,8"
              fill="#0A0C0E"
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="1.2"
            />
            <path
              d="M12 13 L20 17 L12 21"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        ))}

        {/* Small center core diamonds */}
        {[
          [320, 238],
          [265, 224],
          [375, 268],
          [320, 165],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="3.5"
            fill="#FFFFFF"
            fillOpacity="0.88"
          />
        ))}
      </svg>
    </div>
  );
}

interface MotionCtaBannerProps {
  headline: string;
  ctaLabel: string;
  ctaHref?: string;
  backgroundImage?: string;
}

/**
 * Full-width rounded dark motion-blur bottom CTA card matching Recordings 2 & 3.
 */
export function MotionCtaBanner({
  headline,
  ctaLabel,
  ctaHref = "/demo",
  backgroundImage = "/images/page-motion-blur.jpg",
}: MotionCtaBannerProps) {
  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[16px] overflow-hidden bg-[#0A0C0E] min-h-[340px] sm:min-h-[400px] lg:min-h-[430px] flex items-end">
          <img
            src={backgroundImage}
            alt="Kavya AI Solution enterprise deployment"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/25" />

          <div className="relative z-10 w-full p-8 sm:p-12 lg:p-16">
            <h2 className="text-[32px] sm:text-[42px] lg:text-[52px] font-normal leading-[1.08] tracking-[-0.025em] text-white max-w-[780px]">
              {headline}
            </h2>
            <div className="mt-7">
              <SplitCtaButton label={ctaLabel} href={ctaHref} variant="light" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
