"use client";

import React, { useState } from "react";
import { Check, X, Minus } from "lucide-react";
import {
  DIFFERENTIATOR_COLUMNS,
  DIFFERENTIATOR_ROWS,
  DiffProviderKey,
} from "@/lib/content";

export function DifferentiatorsSection() {
  const [hoveredCell, setHoveredCell] = useState<{
    rowIdx: number;
    colKey: DiffProviderKey;
  } | null>(null);

  return (
    <section
      id="differentiators"
      className="bg-white text-[#111111] pt-20 pb-28"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
        {/* Right-aligned Title */}
        <div className="grid grid-cols-12 mb-14">
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <h2 className="text-[44px] sm:text-[52px] font-normal leading-[1.06] tracking-[-0.03em] text-[#111111]">
              SGP
              <br />
              Differentiators
            </h2>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto pb-8">
          <div className="min-w-[840px]">
            {/* Header Row */}
            <div className="grid grid-cols-12 items-center pb-5 px-2">
              <div className="col-span-6 text-[13.5px] text-neutral-600">
                Capabilities
              </div>
              <div className="col-span-6 grid grid-cols-4 gap-3">
                {DIFFERENTIATOR_COLUMNS.map((col) => (
                  <div key={col.key} className="flex justify-center">
                    <span
                      className={`px-4 py-2 rounded-[6px] text-[13px] font-medium whitespace-nowrap ${
                        col.primary
                          ? "bg-black text-white"
                          : "bg-[#EDEDED] text-[#111111]"
                      }`}
                    >
                      {col.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Matrix Rows */}
            <div className="border-t border-[#E5E5E5]">
              {DIFFERENTIATOR_ROWS.map((row, rowIdx) => (
                <div
                  key={row.capability}
                  className={`grid grid-cols-12 items-center py-8 px-2 border-b border-[#E5E5E5] ${
                    rowIdx % 2 === 1 ? "bg-[#F5F5F5]" : "bg-white"
                  }`}
                >
                  <div className="col-span-6 text-[18px] sm:text-[19px] font-normal tracking-[-0.015em] text-[#111111]">
                    {row.capability}
                  </div>

                  <div className="col-span-6 grid grid-cols-4 gap-3">
                    {DIFFERENTIATOR_COLUMNS.map((col) => {
                      const cell = row.cells[col.key];
                      const isHovered =
                        hoveredCell?.rowIdx === rowIdx &&
                        hoveredCell?.colKey === col.key;

                      return (
                        <div
                          key={col.key}
                          className="relative flex justify-center items-center"
                          onMouseEnter={() =>
                            setHoveredCell({ rowIdx, colKey: col.key })
                          }
                          onMouseLeave={() => setHoveredCell(null)}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setHoveredCell((prev) =>
                                prev?.rowIdx === rowIdx &&
                                prev?.colKey === col.key
                                  ? null
                                  : { rowIdx, colKey: col.key }
                              )
                            }
                            aria-label={`${row.capability} - ${col.label}: ${
                              cell.supported ? "Supported" : "Not supported"
                            }`}
                            className="p-2 cursor-pointer focus:outline-none"
                          >
                            {cell.supported ? (
                              <span
                                className={`w-[22px] h-[22px] rounded-[4px] flex items-center justify-center transition-transform ${
                                  col.primary
                                    ? "bg-[#193823] text-white"
                                    : "bg-[#D4D4D4] text-[#111111]"
                                }`}
                              >
                                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                              </span>
                            ) : (
                              <span className="w-[22px] h-[22px] flex items-center justify-center text-neutral-500">
                                <X className="w-3.5 h-3.5" />
                              </span>
                            )}
                          </button>

                          {/* Floating Hover Popover matching 01:49 - 01:53 */}
                          {isHovered && (
                            <div
                              className={`absolute z-30 w-[215px] rounded-[8px] bg-[#E8E8E8] border border-black/10 p-4 shadow-[0_14px_32px_rgba(0,0,0,0.12)] text-left pointer-events-none ${
                                rowIdx >= 3 ? "bottom-0" : "-top-2"
                              }`}
                            >
                              <div className="mb-3">
                                <span
                                  className={`w-[22px] h-[22px] rounded-[4px] inline-flex items-center justify-center ${
                                    col.primary
                                      ? "bg-[#193823] text-white"
                                      : col.key === "inHouse"
                                      ? "bg-[#111111] text-white"
                                      : "bg-white text-neutral-500"
                                  }`}
                                >
                                  <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
                                </span>
                              </div>
                              <p className="text-[12.5px] leading-[1.48] text-[#111111]">
                                {cell.note}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
