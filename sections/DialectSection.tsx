"use client";

import React, { useMemo, useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface TreeNode {
  id: number;
  x: number;
  y: number;
  depth: number;
  color: string;
  hasSquare: boolean;
  parentId: number | null;
}

const NODE_COLORS = ["#7590AA", "#7C6396", "#AA957D"];

/**
 * Deterministic organic branching decision map replicating the Scale Dialect
 * animation seen at 01:29–01:42 in the recording (grows outward from center).
 */
function buildDecisionTree(): TreeNode[] {
  const nodes: TreeNode[] = [
    {
      id: 0,
      x: 560,
      y: 230,
      depth: 0,
      color: "#7590AA",
      hasSquare: true,
      parentId: null,
    },
  ];

  // Deterministic pseudo-random helper
  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  // Primary directional branches from center
  const baseAngles = [-2.6, -1.35, -0.45, 0.72, 2.05];
  let nextId = 1;

  const grow = (
    parentId: number,
    px: number,
    py: number,
    angle: number,
    depth: number
  ) => {
    if (depth > 4 || nodes.length > 98) return;

    const baseLen = depth === 1 ? 92 : depth === 2 ? 78 : depth === 3 ? 62 : 48;
    const nx = Math.max(55, Math.min(1005, px + Math.cos(angle) * baseLen * 1.42));
    const ny = Math.max(38, Math.min(452, py + Math.sin(angle) * baseLen * 0.92));

    const id = nextId++;
    nodes.push({
      id,
      x: nx,
      y: ny,
      depth,
      color: NODE_COLORS[(id + depth) % NODE_COLORS.length],
      hasSquare: depth <= 3 || rand() > 0.35,
      parentId,
    });

    const childCount = depth === 1 ? 3 : depth === 2 ? 2 : rand() > 0.38 ? 2 : 1;
    for (let i = 0; i < childCount; i++) {
      const spread = (i - (childCount - 1) / 2) * (0.58 + rand() * 0.28);
      const jitter = (rand() - 0.5) * 0.32;
      grow(id, nx, ny, angle + spread + jitter, depth + 1);
    }
  };

  baseAngles.forEach((a) => grow(0, 560, 230, a, 1));
  return nodes;
}

export function DialectSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.35 });
  const nodes = useMemo(() => buildDecisionTree(), []);
  const nodeMap = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);

  return (
    <section id="dialect" className="bg-white text-[#111111] py-16 lg:py-24 px-6 lg:px-14">
      <div className="max-w-[1280px] mx-auto">
        {/* Organic Branching Decision Map Container */}
        <div
          ref={containerRef}
          className="bg-[#EAEAEA] rounded-[14px] h-[440px] sm:h-[520px] w-full overflow-hidden flex items-center justify-center relative"
        >
          <svg
            viewBox="0 0 1060 490"
            className="w-full h-full select-none"
            aria-label="Scale AI Dialect Decision Map"
          >
            {/* Curved Bezier Edges */}
            {nodes.map((node) => {
              if (node.parentId === null) return null;
              const parent = nodeMap.get(node.parentId);
              if (!parent) return null;

              const mx = (parent.x + node.x) / 2;
              const my = (parent.y + node.y) / 2;
              const dx = node.x - parent.x;
              const dy = node.y - parent.y;
              const cx = mx - dy * 0.22;
              const cy = my + dx * 0.22;

              const pathD = `M ${parent.x} ${parent.y} Q ${cx} ${cy} ${node.x} ${node.y}`;
              const delay = node.depth * 0.38;

              // Arrowhead near 65% of quadratic Bezier
              const t = 0.65;
              const ax =
                (1 - t) * (1 - t) * parent.x +
                2 * (1 - t) * t * cx +
                t * t * node.x;
              const ay =
                (1 - t) * (1 - t) * parent.y +
                2 * (1 - t) * t * cy +
                t * t * node.y;
              const angleDeg =
                (Math.atan2(node.y - parent.y, node.x - parent.x) * 180) /
                Math.PI;

              return (
                <g key={`edge-${node.id}`}>
                  <motion.path
                    d={pathD}
                    fill="none"
                    stroke="#262626"
                    strokeWidth="0.95"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={
                      inView
                        ? { pathLength: 1, opacity: 0.78 }
                        : { pathLength: 0, opacity: 0 }
                    }
                    transition={{
                      duration: 0.55,
                      delay,
                      ease: "easeOut",
                    }}
                  />
                  <motion.polygon
                    points="-4,-3 5,0 -4,3"
                    fill="#111111"
                    transform={`translate(${ax}, ${ay}) rotate(${angleDeg})`}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={
                      inView
                        ? { opacity: 0.9, scale: 1 }
                        : { opacity: 0, scale: 0 }
                    }
                    transition={{ duration: 0.2, delay: delay + 0.3 }}
                  />
                </g>
              );
            })}

            {/* Colored Rounded-Square Decision Nodes */}
            {nodes.map((node) => {
              if (!node.hasSquare) return null;
              const size = node.depth === 0 ? 24 : node.depth === 1 ? 21 : 18;
              const delay = node.depth * 0.38;

              return (
                <motion.g
                  key={`node-${node.id}`}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={
                    inView
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0 }
                  }
                  transition={{
                    duration: 0.35,
                    delay: delay + 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    transformOrigin: `${node.x}px ${node.y}px`,
                  }}
                  className="cursor-pointer hover:brightness-110 transition-all"
                >
                  <rect
                    x={node.x - size / 2}
                    y={node.y - size / 2}
                    width={size}
                    height={size}
                    rx="3.5"
                    fill={node.color}
                  />
                  <polygon
                    points="-3.5,-2.5 3.5,-2.5 0,3.5"
                    fill="#111111"
                    transform={`translate(${node.x}, ${node.y}) rotate(${
                      (node.id * 45) % 360
                    })`}
                  />
                </motion.g>
              );
            })}
          </svg>
        </div>

        {/* Bottom 2-Column Editorial Text */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <h2 className="text-[30px] sm:text-[36px] font-normal leading-[1.18] tracking-[-0.02em] text-[#111111] max-w-[560px]">
              Your Dialect emerges from the feedback loop. Shaping AI to think
              like your best employees.
            </h2>

            <Link
              href="/demo"
              className="group inline-flex items-center gap-2 mt-6 text-[14px] font-medium text-[#111111] hover:text-black"
            >
              <span>Learn more</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-[14.5px] leading-[1.6] text-neutral-700">
              At its core, Scale AI Dialect is a decision map that sets you
              apart from the competition. It doesn’t just track how data flows,
              but how decisions are made. As your decision layer improves, the
              ‘why’ is learned and encoded by expert judgements, eventually
              becoming as autonomous as your guardrails allow it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
