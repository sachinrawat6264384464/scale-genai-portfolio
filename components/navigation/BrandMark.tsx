import React from "react";

interface BrandMarkProps {
  light?: boolean;
}

/**
 * Minimal enterprise geometric node-layer mark for Strata AI Systems
 */
export function BrandMark({ light = false }: BrandMarkProps) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${
        light ? "text-black" : "text-white"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="w-5 h-5 shrink-0"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="3"
          width="8"
          height="8"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <rect
          x="13"
          y="13"
          width="8"
          height="8"
          rx="1.5"
          fill="currentColor"
        />
        <path
          d="M11 7h4.5A1.5 1.5 0 0 1 17 8.5V13M7 11v4.5A1.5 1.5 0 0 0 8.5 17H13"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-[18px] font-medium tracking-[-0.03em] leading-none">
        strata
      </span>
    </span>
  );
}
