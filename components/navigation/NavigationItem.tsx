"use client";

import React from "react";
import { TopNavCategory } from "./navigation-data";

interface NavigationItemProps {
  item: TopNavCategory;
  isActive: boolean;
  isLight: boolean;
  buttonRef?: (el: HTMLButtonElement | null) => void;
  onMouseEnter: () => void;
  onClick: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>) => void;
}

export function NavigationItem({
  item,
  isActive,
  isLight,
  buttonRef,
  onMouseEnter,
  onClick,
  onKeyDown,
}: NavigationItemProps) {
  return (
    <button
      ref={buttonRef}
      type="button"
      aria-expanded={isActive}
      aria-haspopup="true"
      aria-controls={`mega-menu-${item.id}`}
      onMouseEnter={onMouseEnter}
      onFocus={onMouseEnter}
      onClick={onClick}
      onKeyDown={onKeyDown}
      className={`relative px-1 py-2 text-[13.5px] tracking-[-0.01em] transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-white/60 rounded-[3px] whitespace-nowrap ${
        isActive
          ? isLight
            ? "text-black font-medium"
            : "text-white font-medium"
          : isLight
          ? "text-neutral-600 hover:text-black"
          : "text-neutral-400 hover:text-white"
      }`}
    >
      <span>{item.label}</span>
      <span
        aria-hidden="true"
        className={`absolute left-1 right-1 -bottom-[1px] h-[1.5px] transition-opacity duration-150 ${
          isActive
            ? isLight
              ? "opacity-100 bg-black"
              : "opacity-100 bg-white"
            : "opacity-0 bg-current"
        }`}
      />
    </button>
  );
}
