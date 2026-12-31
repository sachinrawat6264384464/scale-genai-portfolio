import React from "react";

interface BrandMarkProps {
  light?: boolean;
}

export function BrandMark({ light = false }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center select-none">
      <img
        src={light ? "/images/kavya-logo-light.png" : "/images/kavya-logo-dark.png"}
        alt="Kavya AI Solution — Innovate, Automate, Grow"
        className="h-9 sm:h-10 w-auto object-contain"
      />
    </span>
  );
}
