"use client";

import React from "react";
import { motion } from "framer-motion";
import { STACK_CARDS } from "@/lib/content";

function roundedQuadPath(
  pts: [[number, number], [number, number], [number, number], [number, number]],
  radius = 10
) {
  const parts: string[] = [];
  for (let i = 0; i < 4; i++) {
    const prev = pts[(i + 3) % 4];
    const curr = pts[i];
    const next = pts[(i + 1) % 4];
    const v1x = prev[0] - curr[0];
    const v1y = prev[1] - curr[1];
    const l1 = Math.hypot(v1x, v1y) || 1;
    const v2x = next[0] - curr[0];
    const v2y = next[1] - curr[1];
    const l2 = Math.hypot(v2x, v2y) || 1;
    const r1 = Math.min(radius, l1 * 0.35);
    const r2 = Math.min(radius, l2 * 0.35);
    const p1x = curr[0] + (v1x / l1) * r1;
    const p1y = curr[1] + (v1y / l1) * r1;
    const p2x = curr[0] + (v2x / l2) * r2;
    const p2y = curr[1] + (v2y / l2) * r2;
    parts.push(
      i === 0
        ? `M ${p1x.toFixed(1)},${p1y.toFixed(1)}`
        : `L ${p1x.toFixed(1)},${p1y.toFixed(1)}`
    );
    parts.push(
      `Q ${curr[0].toFixed(1)},${curr[1].toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}`
    );
  }
  return parts.join(" ") + " Z";
}

function StackIsometricDiagram() {
  return (
    <svg
      viewBox="0 0 620 480"
      className="w-full h-auto max-w-[600px] select-none overflow-visible"
      aria-label="Stack Agnostic Integration Architecture"
    >
      {/* Large tilted rounded base loop */}
      <path
        d={roundedQuadPath(
          [
            [82, 326],
            [362, 164],
            [564, 280],
            [284, 442],
          ],
          18
        )}
        fill="none"
        stroke="rgba(255,255,255,0.48)"
        strokeWidth="1"
      />

      {/* Leftmost origin small rounded card */}
      <g>
        <path
          d={roundedQuadPath(
            [
              [40, 355],
              [92, 325],
              [92, 382],
              [40, 412],
            ],
            8
          )}
          fill="#161616"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="1"
        />
        <rect
          x="59"
          y="360"
          width="14"
          height="14"
          rx="2.5"
          fill="#222"
          stroke="rgba(255,255,255,0.65)"
          strokeWidth="1"
        />
      </g>

      {/* Inner rounded platform outline */}
      <path
        d={roundedQuadPath(
          [
            [115, 255],
            [305, 145],
            [440, 222],
            [250, 332],
          ],
          14
        )}
        fill="none"
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="1"
      />

      {/* Three parallel vertical square plates with rounded corners */}
      {[
        { dx: 0, dy: 0 },
        { dx: 54, dy: 31 },
        { dx: 108, dy: 62 },
      ].map((off, idx) => (
        <g key={idx} transform={`translate(${off.dx}, ${off.dy})`}>
          <path
            d={roundedQuadPath(
              [
                [112, 215],
                [168, 183],
                [168, 245],
                [112, 277],
              ],
              8
            )}
            fill="rgba(255,255,255,0.025)"
            stroke="rgba(255,255,255,0.58)"
            strokeWidth="1"
          />
          <rect
            x="133"
            y="222"
            width="13"
            height="13"
            rx="2.5"
            fill="#161616"
            stroke="rgba(255,255,255,0.52)"
            strokeWidth="1"
          />
        </g>
      ))}

      {/* Wide middle 3-node bar plate */}
      <g>
        <path
          d={roundedQuadPath(
            [
              [210, 120],
              [426, 244],
              [426, 294],
              [210, 170],
            ],
            8
          )}
          fill="rgba(255,255,255,0.03)"
          stroke="rgba(255,255,255,0.62)"
          strokeWidth="1"
        />
        {[
          { x: 248, y: 162 },
          { x: 318, y: 202 },
          { x: 388, y: 242 },
        ].map((n, idx) => (
          <rect
            key={idx}
            x={n.x - 6}
            y={n.y - 6}
            width="12"
            height="12"
            rx="2.5"
            fill="#161616"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1"
          />
        ))}
      </g>

      {/* Back large rounded wall plate */}
      <path
        d={roundedQuadPath(
          [
            [375, 22],
            [564, 130],
            [564, 232],
            [375, 124],
          ],
          10
        )}
        fill="rgba(255,255,255,0.02)"
        stroke="rgba(255,255,255,0.58)"
        strokeWidth="1"
      />

      {/* S-curved connecting conduits */}
      <g fill="none" stroke="rgba(255,255,255,0.48)" strokeWidth="1">
        <path d="M248,162 C302,132 365,144 422,82" />
        <path d="M318,202 C372,172 422,178 475,112" />
        <path d="M388,242 C440,214 480,212 526,144" />
        <path d="M66,368 L280,245 L438,154" />
      </g>

      {/* Animated dashed pulse streams */}
      <g
        fill="none"
        stroke="rgba(255,255,255,0.85)"
        strokeWidth="1.4"
        strokeDasharray="4 16"
        className="animate-dash-flow"
      >
        <path d="M248,162 C302,132 365,144 422,82" />
        <path d="M318,202 C372,172 422,178 475,112" />
        <path d="M388,242 C440,214 480,212 526,144" />
        <path d="M284,442 L564,280" />
      </g>

      {/* Hollow triangle directional flow markers matching f_047_0.png */}
      <g fill="#161616" stroke="rgba(255,255,255,0.82)" strokeWidth="1">
        <polygon points="348,136 357,131 354,140" />
        <polygon points="396,172 405,167 402,176" />
        <polygon points="462,202 471,197 468,206" />
        <polygon points="384,384 393,379 390,388" />
        <polygon points="434,355 443,350 440,359" />
        <polygon points="484,326 493,321 490,330" />
      </g>
    </svg>
  );
}

export function StackOwnershipSection() {
  return (
    <section id="stack" className="bg-black text-white px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-[1440px] mx-auto bg-[#161616] rounded-[16px] border border-white/[0.06] px-6 sm:px-10 lg:px-14 py-14 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Sticky Left Header + Isometric Diagram */}
          <div className="lg:col-span-8 lg:sticky lg:top-24 grid grid-cols-1 lg:grid-cols-8 gap-6 items-center">
            <div className="lg:col-span-3 self-start">
              <h2 className="text-[34px] sm:text-[40px] lg:text-[44px] font-normal leading-[1.08] tracking-[-0.025em] text-white">
                You own the stack.
                <br />
                Scale works inside it.
              </h2>
              <p className="mt-5 text-[14.5px] leading-[1.6] text-neutral-400 max-w-[270px]">
                SGP works agnostically across your current tools, frameworks and
                models. No migrating. No switch in providers.
              </p>
            </div>

            <div className="lg:col-span-5 flex items-center justify-center">
              <StackIsometricDiagram />
            </div>
          </div>

          {/* Right Stacked Cards */}
          <div className="lg:col-span-4 space-y-5">
            {STACK_CARDS.map((card, i) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-[#212121] hover:bg-[#262626] border border-white/[0.06] hover:border-white/[0.14] transition-colors rounded-[10px] p-8 min-h-[260px] flex flex-col justify-between"
              >
                <div className="flex items-start justify-between">
                  <h3 className="text-[21px] font-normal tracking-[-0.015em] text-white">
                    {card.title}
                  </h3>
                  <span
                    className="inline-block w-3.5 h-3.5"
                    style={{
                      backgroundColor: card.color,
                      clipPath: "polygon(0 0, 100% 0, 100% 100%)",
                    }}
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-12 text-[14px] leading-[1.6] text-neutral-300">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
