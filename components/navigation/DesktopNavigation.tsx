"use client";

import React, { useRef } from "react";
import { TopNavCategory } from "./navigation-data";
import { NavigationItem } from "./NavigationItem";

interface DesktopNavigationProps {
  items: TopNavCategory[];
  activeId: string | null;
  isLight: boolean;
  onOpen: (id: string) => void;
  onToggle: (id: string) => void;
  onClose: () => void;
}

export function DesktopNavigation({
  items,
  activeId,
  isLight,
  onOpen,
  onToggle,
  onClose,
}: DesktopNavigationProps) {
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (
    index: number,
    item: TopNavCategory,
    e: React.KeyboardEvent<HTMLButtonElement>
  ) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const nextIdx = (index + 1) % items.length;
      buttonRefs.current[nextIdx]?.focus();
      onOpen(items[nextIdx].id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prevIdx = (index - 1 + items.length) % items.length;
      buttonRefs.current[prevIdx]?.focus();
      onOpen(items[prevIdx].id);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      onOpen(item.id);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  };

  return (
    <nav
      aria-label="Primary navigation"
      className="hidden lg:flex items-center gap-7"
    >
      {items.map((item, idx) => (
        <NavigationItem
          key={item.id}
          item={item}
          isActive={activeId === item.id}
          isLight={isLight}
          buttonRef={(el) => {
            buttonRefs.current[idx] = el;
          }}
          onMouseEnter={() => onOpen(item.id)}
          onClick={() => onToggle(item.id)}
          onKeyDown={(e) => handleKeyDown(idx, item, e)}
        />
      ))}
    </nav>
  );
}
