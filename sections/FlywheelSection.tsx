"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FLYWHEEL_STEPS } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

function PerformanceChartSvg() {
  return (
    <svg
      viewBox="0 0 560 360"
      className="w-full h-auto max-w-[540px] select-none overflow-visible"
      aria-label="Performance Over Time Exponential Improvement Chart"
    >
      {/* Faint grid lines */}
      <g stroke="rgba(0,0,0,0.06)" strokeWidth="1">
        {[80, 145, 210, 275].map((y) => (
          <line key={y} x1="60" y1={y} x2="500" y2={y} />
        ))}
        {[140, 240, 340, 440].map((x) => (
          <line key={x} x1={x} y1="45" x2={x} y2="305" />
        ))}
      </g>

      {/* Stepped baseline with 4 black dots */}
      <polyline
        points="82,298 188,298 188,274 316,274 316,246 446,246"
        fill="none"
        stroke="#262626"
        strokeWidth="1"
      />
      {[
        { x: 82, y: 298 },
        { x: 188, y: 274 },
        { x: 316, y: 246 },
        { x: 446, y: 246 },
      ].map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r="3.5" fill="#111111" />
      ))}

      {/* Exponential upward curve */}
      <path
        d="M 82,265 C 165,260 245,222 316,172 C 375,130 418,75 446,26"
        fill="none"
        stroke="#262626"
        strokeWidth="1.2"
      />

      {/* 4 Colored Square Nodes along the curve */}
      {[
        { x: 82, y: 265, bg: "#193823" },
        { x: 215, y: 229, bg: "#7590AA" },
        { x: 344, y: 150, bg: "#AA957D" },
        { x: 446, y: 26, bg: "#7C6396" },
      ].map((n, i) => (
        <g key={i} transform={`translate(${n.x - 10}, ${n.y - 10})`}>
          <rect width="20" height="20" rx="3" fill={n.bg} stroke="#111" strokeWidth="0.6" />
          <polygon points="7,7 13,7 10,13" fill="#111111" />
        </g>
      ))}
    </svg>
  );
}

function FlywheelLayerDiagram({ step }: { step: number }) {
  return (
    <svg
      viewBox="0 0 440 340"
      className="w-full h-auto max-w-[490px] select-none overflow-visible"
      aria-label={`Flywheel Step ${step + 1} Diagram`}
    >
      {step === 0 && (
        <g>
          {/* Back wireframe plane with scattered node squares */}
          <polygon
            points="95,120 195,62 195,155 95,213"
            fill="rgba(255,255,255,0.28)"
            stroke="#262626"
            strokeWidth="1"
          />
          {[
            [115, 130],
            [140, 102],
            [168, 95],
            [132, 165],
            [164, 145],
          ].map(([x, y], i) => (
            <g key={i} transform={`translate(${x}, ${y})`}>
              <rect width="14" height="14" rx="2" fill="none" stroke="#525252" strokeWidth="0.8" />
              <polygon points="4,7 10,4 10,10" fill="#7D6496" />
            </g>
          ))}

          {/* Center solid purple glass plane */}
          <polygon
            points="160,135 280,66 280,192 160,261"
            fill="#7D6496"
            fillOpacity="0.88"
            stroke="#262626"
            strokeWidth="1"
          />
          <polygon points="214,162 224,157 224,168" fill="#111111" />

          {/* Front wireframe plane */}
          <polygon
            points="250,185 350,127 350,220 250,278"
            fill="rgba(255,255,255,0.22)"
            stroke="#262626"
            strokeWidth="1"
          />
          {[
            [272, 195],
            [302, 165],
            [324, 152],
            [284, 232],
            [316, 206],
          ].map(([x, y], i) => (
            <g key={i} transform={`translate(${x}, ${y})`}>
              <rect width="14" height="14" rx="2" fill="none" stroke="#525252" strokeWidth="0.8" />
              <polygon points="4,7 10,4 10,10" fill="#7D6496" />
            </g>
          ))}
        </g>
      )}

      {step === 1 && (
        <g>
          {/* Back single node plate */}
          <polygon
            points="100,108 195,53 195,148 100,203"
            fill="rgba(255,255,255,0.26)"
            stroke="#262626"
            strokeWidth="1"
          />
          <rect x="138" y="118" width="16" height="16" rx="2" fill="none" stroke="#444" strokeWidth="0.9" />
          <polygon points="143,126 149,122 149,130" fill="#7D6496" />

          {/* Curved connector */}
          <path
            d="M 146,126 C 205,155 215,105 275,168"
            fill="none"
            stroke="#262626"
            strokeWidth="1"
          />

          {/* 3x3 Grid plate */}
          <polygon
            points="250,180 345,125 345,220 250,275"
            fill="rgba(255,255,255,0.25)"
            stroke="#262626"
            strokeWidth="1"
          />
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => {
              const x = 266 + c * 24;
              const y = 192 - c * 14 + r * 24;
              return (
                <g key={`${r}-${c}`} transform={`translate(${x}, ${y})`}>
                  <rect width="14" height="14" rx="2" fill="none" stroke="#525252" strokeWidth="0.8" />
                  <polygon points="4,7 9,4 9,10" fill="#444" />
                </g>
              );
            })
          )}

          {/* Floating warm-tan feedback card */}
          <g transform="translate(0, 0)">
            <polygon
              points="318,136 376,102 376,162 318,196"
              fill="#B29D87"
              stroke="#262626"
              strokeWidth="1"
            />
            <line x1="328" y1="146" x2="364" y2="125" stroke="#111" strokeWidth="1" />
            <line x1="328" y1="158" x2="360" y2="139" stroke="#111" strokeWidth="1" />
            <line x1="328" y1="170" x2="354" y2="155" stroke="#111" strokeWidth="1" />
          </g>
        </g>
      )}

      {step === 2 && (
        <g>
          {/* Left wireframe plate */}
          <polygon
            points="95,115 190,60 190,155 95,210"
            fill="rgba(255,255,255,0.28)"
            stroke="#262626"
            strokeWidth="1"
          />
          <rect x="134" y="125" width="16" height="16" rx="2" fill="none" stroke="#444" strokeWidth="0.9" />

          {/* Central Steel-Blue Glass Plane */}
          <polygon
            points="160,135 280,66 280,192 160,261"
            fill="#6E8BA5"
            fillOpacity="0.88"
            stroke="#262626"
            strokeWidth="1"
          />

          {/* Right wireframe plate */}
          <polygon
            points="250,185 345,130 345,225 250,280"
            fill="rgba(255,255,255,0.26)"
            stroke="#262626"
            strokeWidth="1"
          />
          <rect x="288" y="195" width="16" height="16" rx="2" fill="none" stroke="#444" strokeWidth="0.9" />

          {/* Straight axial line through all 3 planes */}
          <line x1="142" y1="133" x2="296" y2="203" stroke="#111111" strokeWidth="1.2" />
          <polygon points="214,162 224,159 221,169" fill="#111111" />
        </g>
      )}

      {step === 3 && (
        <g>
          {[
            { dx: -40, dy: 30, color: "#9CB2C9" },
            { dx: 30, dy: -10, color: "#7C6396" },
            { dx: 100, dy: -50, color: "#AA957D" },
            { dx: 170, dy: -90, color: "#193823" },
          ].map((layer, idx) => (
            <g key={idx} transform={`translate(${layer.dx}, ${layer.dy})`}>
              <polygon
                points="110,175 185,132 185,212 110,255"
                fill="rgba(255,255,255,0.28)"
                stroke="#404040"
                strokeWidth="0.9"
              />
              <polygon
                points="132,182 164,164 164,198 132,216"
                fill={layer.color}
                stroke="#262626"
                strokeWidth="0.7"
              />
              <polygon points="145,188 152,185 150,193" fill="#111111" />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

export function FlywheelSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [morphed, setMorphed] = useState(false);
  const [flywheelStep, setFlywheelStep] = useState(0);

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
        if (p < 0.28) {
          setMorphed(false);
        } else {
          setMorphed(true);
          const sub = (p - 0.28) / 0.72;
          const idx = Math.min(3, Math.max(0, Math.floor(sub * 4)));
          setFlywheelStep(idx);
        }
      },
    });

    return () => trigger.kill();
  }, []);

  const currentStep = FLYWHEEL_STEPS[flywheelStep];

  const handleStep = (next: number) => {
    const clamped = Math.max(0, Math.min(3, next));
    setMorphed(true);
    setFlywheelStep(clamped);
  };

  return (
    <section
      id="flywheel"
      ref={containerRef}
      className="relative bg-white text-[#111111] h-[240vh]"
    >
      <div className="sticky top-0 h-screen flex items-center justify-center px-6 lg:px-14 overflow-hidden">
        <div className="max-w-[1280px] w-full mx-auto relative flex items-center justify-end min-h-[540px]">
          {/* Phase A Left Editorial Copy (positioned absolutely so card expands cleanly to 100%) */}
          <motion.div
            animate={{
              opacity: morphed ? 0 : 1,
              x: morphed ? -30 : 0,
              pointerEvents: morphed ? "none" : "auto",
            }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block lg:absolute lg:left-0 lg:top-1/2 lg:-translate-y-1/2 lg:w-[35%] z-0"
          >
            <h2 className="text-[38px] xl:text-[42px] font-normal leading-[1.12] tracking-[-0.025em] text-[#111111]">
              The more you use it
              <br />
              the smarter it gets.
            </h2>
            <p className="mt-5 text-[14.5px] leading-[1.6] text-neutral-700 max-w-[360px]">
              SGP captures behavioral data from institutional knowledge, encodes
              expert judgement, continuously improves agent performance over
              time. The result: agents that make better outputs, without
              requiring manual retraining cycles.
            </p>
          </motion.div>

          {/* Expanding Morph Card */}
          <motion.div
            animate={{
              width: morphed ? "100%" : "60%",
            }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 ml-auto bg-[#EAEAEA] rounded-[14px] p-8 sm:p-10 lg:p-12 min-h-[590px] flex flex-col justify-between max-lg:!w-full"
          >
            {/* Card Header */}
            <div className="flex items-center justify-between">
              <div className="inline-block bg-white px-3.5 py-1.5 rounded-[4px] font-mono text-[11px] tracking-[0.08em] uppercase text-[#111111]">
                {morphed ? "THE FLYWHEEL PROCESS" : "PERFORMANCE OVER TIME"}
              </div>

              <motion.div
                animate={{ opacity: morphed ? 1 : 0 }}
                className="font-mono text-[12px] tracking-[0.08em] text-[#111111]"
              >
                {currentStep.counter}
              </motion.div>
            </div>

            {/* Card Body */}
            {!morphed ? (
              <div className="flex-1 flex items-center justify-center py-4">
                <PerformanceChartSvg />
              </div>
            ) : (
              <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-6">
                <div className="lg:col-span-5 flex flex-col justify-between h-full py-4">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={flywheelStep}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] uppercase text-neutral-600 mb-5">
                        <span
                          className="inline-block text-[10px]"
                          style={{ color: currentStep.accent }}
                        >
                          ▼
                        </span>
                        <span>{currentStep.label}</span>
                      </div>

                      <h3 className="text-[24px] sm:text-[28px] lg:text-[31px] font-normal leading-[1.22] tracking-[-0.02em] text-[#111111] max-w-[400px]">
                        {currentStep.headline}
                      </h3>
                    </motion.div>
                  </AnimatePresence>

                  {/* Controls */}
                  <div className="flex items-center gap-2 mt-10">
                    <button
                      type="button"
                      onClick={() => handleStep(flywheelStep - 1)}
                      disabled={flywheelStep === 0}
                      aria-label="Previous flywheel step"
                      className={`w-11 h-11 rounded-[6px] flex items-center justify-center transition-colors cursor-pointer ${
                        flywheelStep === 0
                          ? "bg-[#757575] text-white/70 cursor-not-allowed"
                          : "bg-black text-white hover:bg-neutral-800"
                      }`}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStep(flywheelStep + 1)}
                      disabled={flywheelStep === 3}
                      aria-label="Next flywheel step"
                      className={`w-11 h-11 rounded-[6px] flex items-center justify-center transition-colors cursor-pointer ${
                        flywheelStep === 3
                          ? "bg-[#757575] text-white/70 cursor-not-allowed"
                          : "bg-black text-white hover:bg-neutral-800"
                      }`}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7 flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={flywheelStep}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.3 }}
                      className="w-full flex justify-center"
                    >
                      <FlywheelLayerDiagram step={flywheelStep} />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
