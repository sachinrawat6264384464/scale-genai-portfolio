"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PROCESS_STEPS } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

/**
 * Generates an SVG rounded-corner path for a 4-point isometric quad
 */
function roundedQuadPath(
  pts: [[number, number], [number, number], [number, number], [number, number]],
  radius = 12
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

    if (i === 0) {
      parts.push(`M ${p1x.toFixed(1)},${p1y.toFixed(1)}`);
    } else {
      parts.push(`L ${p1x.toFixed(1)},${p1y.toFixed(1)}`);
    }
    parts.push(
      `Q ${curr[0].toFixed(1)},${curr[1].toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}`
    );
  }
  parts.push("Z");
  return parts.join(" ");
}

/**
 * Isometric 5-plane pipeline SVG with rounded-corner wireframe panels
 * matching frames 00:28, 00:32, 00:35, 00:38.
 */
function ProcessPipelineDiagram({ activeStep }: { activeStep: number }) {
  const accent = PROCESS_STEPS[activeStep].accentColor;

  const nodes = {
    dataLeft: { x: 220, y: 175 },
    dataRight: { x: 470, y: 98 },
    orchCenter: { x: 345, y: 248 },
    execCenter: { x: 495, y: 334 },
    evalBottom: { x: 710, y: 256 },
    learnCenter: { x: 585, y: 168 },
  };

  return (
    <svg
      viewBox="0 0 820 470"
      className="w-full h-auto max-w-[820px] select-none overflow-visible"
      aria-label="Kavya AI 4-Step Pipeline Isometric Architecture"
    >
      <defs>
        <filter id="nodeGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Plane 1: DATA */}
      <g>
        <path
          d={roundedQuadPath(
            [
              [90, 175],
              [555, 32],
              [555, 130],
              [90, 273],
            ],
            14
          )}
          fill="rgba(255,255,255,0.015)"
          stroke={
            activeStep === 0 || activeStep === 3
              ? "rgba(255,255,255,0.52)"
              : "rgba(255,255,255,0.18)"
          }
          strokeWidth="1"
        />
        <g transform="translate(520, 58) skewY(-17.2)">
          <text
            x="0"
            y="0"
            fill="rgba(255,255,255,0.45)"
            fontSize="8.5"
            fontFamily="monospace"
          >
            DATA
          </text>
        </g>
      </g>

      {/* Plane 5: LEARN */}
      <g>
        <path
          d={roundedQuadPath(
            [
              [495, 146],
              [670, 92],
              [670, 212],
              [495, 266],
            ],
            12
          )}
          fill="rgba(255,255,255,0.012)"
          stroke={
            activeStep === 3
              ? "rgba(255,255,255,0.55)"
              : "rgba(255,255,255,0.18)"
          }
          strokeWidth="1"
        />
        <g transform="translate(626, 120) skewY(-17.2)">
          <text
            x="0"
            y="0"
            fill="rgba(255,255,255,0.45)"
            fontSize="8.5"
            fontFamily="monospace"
          >
            LEARN
          </text>
        </g>
      </g>

      {/* Plane 2: ORCHESTRATE */}
      <g>
        <path
          d={roundedQuadPath(
            [
              [225, 224],
              [435, 158],
              [435, 290],
              [225, 356],
            ],
            12
          )}
          fill="rgba(255,255,255,0.018)"
          stroke={
            activeStep === 0 || activeStep === 1
              ? "rgba(255,255,255,0.72)"
              : "rgba(255,255,255,0.2)"
          }
          strokeWidth={activeStep === 0 || activeStep === 1 ? "1.25" : "1"}
        />
        <g transform="translate(360, 196) skewY(-17.5)">
          <text
            x="0"
            y="0"
            fill="rgba(255,255,255,0.6)"
            fontSize="8.5"
            fontFamily="monospace"
          >
            ORCHESTRATE
          </text>
        </g>
      </g>

      {/* Plane 3: AGENT EXECUTE */}
      <g>
        <path
          d={roundedQuadPath(
            [
              [370, 302],
              [595, 232],
              [595, 366],
              [370, 436],
            ],
            12
          )}
          fill="rgba(255,255,255,0.02)"
          stroke={
            activeStep === 1 || activeStep === 2
              ? "rgba(255,255,255,0.72)"
              : "rgba(255,255,255,0.2)"
          }
          strokeWidth={activeStep === 1 || activeStep === 2 ? "1.25" : "1"}
        />
        <g transform="translate(506, 274) skewY(-17.5)">
          <text
            x="0"
            y="0"
            fill="rgba(255,255,255,0.62)"
            fontSize="8.5"
            fontFamily="monospace"
          >
            AGENT EXECUTE
          </text>
        </g>
      </g>

      {/* Plane 4: EVALUATE */}
      <g>
        <path
          d={roundedQuadPath(
            [
              [620, 218],
              [795, 162],
              [795, 294],
              [620, 350],
            ],
            12
          )}
          fill="rgba(255,255,255,0.018)"
          stroke={
            activeStep === 2 || activeStep === 3
              ? "rgba(255,255,255,0.72)"
              : "rgba(255,255,255,0.2)"
          }
          strokeWidth={activeStep === 2 || activeStep === 3 ? "1.25" : "1"}
        />
        <g transform="translate(734, 196) skewY(-17.5)">
          <text
            x="0"
            y="0"
            fill="rgba(255,255,255,0.6)"
            fontSize="8.5"
            fontFamily="monospace"
          >
            EVALUATE
          </text>
        </g>
      </g>

      {/* Base inactive loop edges */}
      <g stroke="rgba(255,255,255,0.22)" strokeWidth="1" fill="none">
        <line
          x1={nodes.dataLeft.x}
          y1={nodes.dataLeft.y}
          x2={nodes.orchCenter.x}
          y2={nodes.orchCenter.y}
        />
        <line
          x1={nodes.orchCenter.x}
          y1={nodes.orchCenter.y}
          x2={nodes.execCenter.x}
          y2={nodes.execCenter.y}
        />
        <line
          x1={nodes.execCenter.x}
          y1={nodes.execCenter.y}
          x2={nodes.evalBottom.x}
          y2={nodes.evalBottom.y}
        />
        <line
          x1={nodes.evalBottom.x}
          y1={nodes.evalBottom.y}
          x2={nodes.learnCenter.x}
          y2={nodes.learnCenter.y}
        />
        <line
          x1={nodes.learnCenter.x}
          y1={nodes.learnCenter.y}
          x2={nodes.dataRight.x}
          y2={nodes.dataRight.y}
        />
      </g>

      {/* Node sockets */}
      {Object.values(nodes).map((pt, i) => (
        <rect
          key={i}
          x={pt.x - 8}
          y={pt.y - 8}
          width="16"
          height="16"
          rx="2.5"
          fill="#050505"
          stroke="rgba(255,255,255,0.24)"
          strokeWidth="1"
        />
      ))}

      {/* Active Step Glows */}
      {activeStep === 0 && (
        <g>
          <line
            x1={nodes.dataLeft.x}
            y1={nodes.dataLeft.y}
            x2={nodes.orchCenter.x}
            y2={nodes.orchCenter.y}
            stroke="#ffffff"
            strokeWidth="1.6"
          />
          <line
            x1={nodes.dataLeft.x}
            y1={nodes.dataLeft.y}
            x2={nodes.orchCenter.x}
            y2={nodes.orchCenter.y}
            stroke={accent}
            strokeWidth="2.5"
            strokeDasharray="6 10"
            className="animate-dash-flow"
          />
          <polygon points="282,208 292,216 280,217" fill="#ffffff" />
          {[nodes.dataLeft, nodes.orchCenter].map((pt, i) => (
            <rect
              key={i}
              x={pt.x - 9}
              y={pt.y - 9}
              width="18"
              height="18"
              rx="3"
              fill={accent}
              filter="url(#nodeGlow)"
            />
          ))}
        </g>
      )}

      {activeStep === 1 && (
        <g>
          <line
            x1={nodes.orchCenter.x}
            y1={nodes.orchCenter.y}
            x2={nodes.execCenter.x}
            y2={nodes.execCenter.y}
            stroke="#ffffff"
            strokeWidth="1.6"
          />
          <line
            x1={nodes.orchCenter.x}
            y1={nodes.orchCenter.y}
            x2={nodes.execCenter.x}
            y2={nodes.execCenter.y}
            stroke={accent}
            strokeWidth="2.5"
            strokeDasharray="6 10"
            className="animate-dash-flow"
          />
          <polygon points="418,287 428,296 416,297" fill="#ffffff" />
          {[nodes.orchCenter, nodes.execCenter].map((pt, i) => (
            <rect
              key={i}
              x={pt.x - 9}
              y={pt.y - 9}
              width="18"
              height="18"
              rx="3"
              fill={accent}
              filter="url(#nodeGlow)"
            />
          ))}
        </g>
      )}

      {activeStep === 2 && (
        <g>
          <line
            x1={nodes.execCenter.x}
            y1={nodes.execCenter.y}
            x2={nodes.evalBottom.x}
            y2={nodes.evalBottom.y}
            stroke="#ffffff"
            strokeWidth="1.6"
          />
          <line
            x1={nodes.execCenter.x}
            y1={nodes.execCenter.y}
            x2={nodes.evalBottom.x}
            y2={nodes.evalBottom.y}
            stroke={accent}
            strokeWidth="2.5"
            strokeDasharray="6 10"
            className="animate-dash-flow"
          />
          <polygon points="600,295 612,293 604,302" fill="#ffffff" />
          {[nodes.execCenter, nodes.evalBottom].map((pt, i) => (
            <rect
              key={i}
              x={pt.x - 9}
              y={pt.y - 9}
              width="18"
              height="18"
              rx="3"
              fill={accent}
              filter="url(#nodeGlow)"
            />
          ))}
        </g>
      )}

      {activeStep === 3 && (
        <g>
          <polyline
            points={`${nodes.evalBottom.x},${nodes.evalBottom.y} ${nodes.learnCenter.x},${nodes.learnCenter.y} ${nodes.dataRight.x},${nodes.dataRight.y}`}
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.6"
          />
          <polyline
            points={`${nodes.evalBottom.x},${nodes.evalBottom.y} ${nodes.learnCenter.x},${nodes.learnCenter.y} ${nodes.dataRight.x},${nodes.dataRight.y}`}
            fill="none"
            stroke={accent}
            strokeWidth="2.5"
            strokeDasharray="6 10"
            className="animate-dash-flow"
          />
          <polygon points="650,213 640,210 645,220" fill="#ffffff" />
          <polygon points="530,134 520,132 525,142" fill="#ffffff" />
          {[nodes.evalBottom, nodes.learnCenter, nodes.dataRight].map(
            (pt, i) => (
              <rect
                key={i}
                x={pt.x - 9}
                y={pt.y - 9}
                width="18"
                height="18"
                rx="3"
                fill={accent}
                filter="url(#nodeGlow)"
              />
            )
          )}
        </g>
      )}
    </svg>
  );
}

export function ProcessShowcaseSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        setProgress(p);
        const stepIdx = Math.min(3, Math.floor(p * 4));
        setActiveStep(stepIdx);
      },
    });

    return () => trigger.kill();
  }, []);

  const jumpToStep = (index: number) => {
    const clamped = Math.max(0, Math.min(3, index));
    setActiveStep(clamped);
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetY = docTop + scrollable * ((clamped + 0.12) / 4);
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const step = PROCESS_STEPS[activeStep];

  return (
    <section
      id="process"
      ref={containerRef}
      className="relative bg-black text-white h-[320vh]"
    >
      <div className="sticky top-0 h-screen flex flex-col justify-between py-10 lg:py-14 overflow-hidden">
        <div className="h-4" />

        <div className="max-w-[1440px] w-full mx-auto px-6 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4 relative min-h-[260px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
              >
                <div
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] font-mono text-[11px] font-medium tracking-[0.08em] uppercase mb-5"
                  style={{
                    backgroundColor: step.badgeBg,
                    color: step.badgeText,
                  }}
                >
                  <span className="text-[9px] leading-none">▼</span>
                  <span>{step.badge}</span>
                </div>

                <h2 className="text-[36px] sm:text-[42px] lg:text-[46px] font-normal leading-[1.1] tracking-[-0.025em] text-white">
                  {step.title}
                </h2>

                <p className="mt-5 text-[15px] leading-[1.6] text-neutral-300 max-w-[385px]">
                  {step.description}
                  {step.highlight && (
                    <span className="text-[#78B08E]">{step.highlight}</span>
                  )}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-8 flex items-center justify-center">
            <ProcessPipelineDiagram activeStep={activeStep} />
          </div>
        </div>

        <div className="max-w-[1440px] w-full mx-auto px-6 lg:px-14 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => jumpToStep(activeStep - 1)}
                disabled={activeStep === 0}
                aria-label="Previous step"
                className="w-10 h-10 rounded-[4px] bg-[#161616] border border-white/10 hover:border-white/30 disabled:opacity-35 transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => jumpToStep(activeStep + 1)}
                disabled={activeStep === 3}
                aria-label="Next step"
                className="w-10 h-10 rounded-[4px] bg-[#161616] border border-white/10 hover:border-white/30 disabled:opacity-35 transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <span className="font-mono text-[10.5px] tracking-[0.12em] uppercase text-neutral-500">
              SCROLL TO EXPLORE
            </span>
          </div>

          <div className="grid grid-cols-4 gap-5">
            {PROCESS_STEPS.map((s, idx) => {
              const segStart = idx * 0.25;
              const segFill = Math.max(
                0,
                Math.min(1, (progress - segStart) / 0.25)
              );
              const displayFill =
                idx < activeStep
                  ? 1
                  : idx === activeStep
                  ? Math.max(0.2, segFill)
                  : 0;

              return (
                <button
                  key={s.badge}
                  type="button"
                  onClick={() => jumpToStep(idx)}
                  aria-label={`Jump to ${s.title}`}
                  className="h-[2px] w-full bg-white/25 overflow-hidden cursor-pointer relative"
                >
                  <span
                    className="block h-full bg-white transition-all duration-150"
                    style={{ width: `${displayFill * 100}%` }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
