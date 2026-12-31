"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { TopNavCategory } from "./navigation-data";

interface MobileAccordionProps {
  category: TopNavCategory;
  isExpanded: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}

export function MobileAccordion({
  category,
  isExpanded,
  onToggle,
  onNavigate,
}: MobileAccordionProps) {
  const [openGroupId, setOpenGroupId] = useState<string | null>(
    category.groups[0]?.id ?? null
  );

  const hasMultipleNamedGroups =
    category.groups.length > 1 && Boolean(category.groups[0]?.title);

  return (
    <div className="border-b border-white/[0.08]">
      <button
        type="button"
        aria-expanded={isExpanded}
        onClick={onToggle}
        className="w-full py-4 flex items-center justify-between text-left text-[16px] font-normal text-white hover:text-neutral-200 transition-colors cursor-pointer"
      >
        <span>{category.label}</span>
        <ChevronDown
          className={`w-4 h-4 text-neutral-400 transition-transform duration-200 ${
            isExpanded ? "rotate-180 text-white" : ""
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="pb-5 space-y-3">
              {hasMultipleNamedGroups ? (
                category.groups.map((group) => {
                  const isGroupOpen = openGroupId === group.id;
                  const GroupIcon = group.icon;
                  return (
                    <div
                      key={group.id}
                      className="rounded-[8px] bg-[#181818] border border-white/[0.06] overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isGroupOpen}
                        onClick={() =>
                          setOpenGroupId((prev) =>
                            prev === group.id ? null : group.id
                          )
                        }
                        className="w-full px-3.5 py-2.5 flex items-center justify-between text-left text-[13px] font-medium text-neutral-200 cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2">
                          {GroupIcon && (
                            <GroupIcon className="w-3.5 h-3.5 text-neutral-400" />
                          )}
                          <span>{group.title}</span>
                        </span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-neutral-500 transition-transform duration-200 ${
                            isGroupOpen ? "rotate-180 text-neutral-200" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isGroupOpen && (
                          <motion.ul
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.16 }}
                            className="px-3.5 pb-3 pt-1 space-y-2 border-t border-white/[0.05] overflow-hidden"
                          >
                            {group.items.map((link) => (
                              <li key={link.href}>
                                <Link
                                  href={link.href}
                                  onClick={onNavigate}
                                  className="block py-1 text-[13.5px] text-neutral-300 hover:text-white"
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })
              ) : (
                <ul className="space-y-2.5 pl-1">
                  {category.groups
                    .flatMap((g) => g.items)
                    .map((link) => {
                      const Icon = link.icon;
                      return (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            onClick={onNavigate}
                            className="flex items-start gap-3 py-1.5 text-neutral-200 hover:text-white"
                          >
                            {Icon && (
                              <Icon className="w-4 h-4 text-neutral-500 mt-0.5 shrink-0" />
                            )}
                            <span>
                              <span className="block text-[14px]">
                                {link.label}
                              </span>
                              {link.description && (
                                <span className="block text-[12px] text-neutral-400 leading-snug mt-0.5">
                                  {link.description}
                                </span>
                              )}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                </ul>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
