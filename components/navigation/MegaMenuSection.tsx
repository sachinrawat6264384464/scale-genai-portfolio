"use client";

import React from "react";
import Link from "next/link";
import { NavCategoryGroup, TopNavCategory } from "./navigation-data";

interface MegaMenuSectionProps {
  group: NavCategoryGroup;
  layout: TopNavCategory["layout"];
  onNavigate: () => void;
}

export function MegaMenuSection({
  group,
  layout,
  onNavigate,
}: MegaMenuSectionProps) {
  const GroupIcon = group.icon;

  if (layout === "described-list") {
    return (
      <div className="w-full">
        {group.title && (
          <div className="font-mono text-[11px] uppercase tracking-[0.09em] text-neutral-500 mb-5">
            {group.title}
          </div>
        )}
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
          {group.items.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className="group flex items-start gap-3.5 py-1.5 rounded-[6px] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-white/50"
                >
                  {Icon && (
                    <span className="mt-0.5 text-neutral-500 group-hover:text-white transition-colors shrink-0">
                      <Icon className="w-4 h-4 stroke-[1.75]" />
                    </span>
                  )}
                  <span className="min-w-0">
                    <span className="block text-[15px] font-normal tracking-[-0.01em] text-neutral-100 group-hover:text-white transition-colors">
                      {item.label}
                    </span>
                    {item.description && (
                      <span className="mt-1 block text-[12.5px] leading-[1.45] text-neutral-400 group-hover:text-neutral-300 transition-colors">
                        {item.description}
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  if (layout === "simple-grid") {
    return (
      <div className="min-w-0">
        {group.title && (
          <div className="font-mono text-[11px] uppercase tracking-[0.09em] text-neutral-500 mb-4">
            {group.title}
          </div>
        )}
        <ul className="space-y-4">
          {group.items.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className="group flex items-start gap-3 py-0.5 focus:outline-none focus-visible:ring-1 focus-visible:ring-white/50 rounded-[4px]"
                >
                  {Icon && (
                    <span className="mt-1 text-neutral-500 group-hover:text-white transition-colors shrink-0">
                      <Icon className="w-3.5 h-3.5 stroke-[1.75]" />
                    </span>
                  )}
                  <span>
                    <span className="block text-[15px] text-neutral-200 group-hover:text-white transition-colors tracking-[-0.01em]">
                      {item.label}
                    </span>
                    {item.description && (
                      <span className="mt-0.5 block text-[12.5px] leading-[1.45] text-neutral-500 group-hover:text-neutral-400 transition-colors">
                        {item.description}
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  // multi-group (Services 6-category grid)
  return (
    <div className="min-w-0">
      {group.title && (
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-neutral-500 mb-3 pb-2 border-b border-white/[0.06]">
          {GroupIcon && <GroupIcon className="w-3.5 h-3.5 text-neutral-400 stroke-[1.75]" />}
          <span>{group.title}</span>
        </div>
      )}
      <ul className="space-y-2">
        {group.items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              className="group inline-flex items-center text-[13.5px] leading-[1.45] text-neutral-300 hover:text-white transition-colors py-0.5 focus:outline-none focus-visible:ring-1 focus-visible:ring-white/50 rounded-[3px]"
            >
              <span className="group-hover:translate-x-0.5 transition-transform duration-150">
                {item.label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
