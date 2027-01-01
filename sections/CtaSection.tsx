"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function CtaSection() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 6, y: -ny * 5 });
  };

  return (
    <section
      id="cta"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative bg-black text-white pt-28 pb-24 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left CTA Copy */}
        <div className="lg:col-span-5 z-10">
          <h2 className="text-[38px] sm:text-[46px] lg:text-[52px] font-normal leading-[1.08] tracking-[-0.025em] text-white max-w-[460px]">
            See what Kavya AI Solution can build for your business
          </h2>

          <p className="mt-5 text-[15px] leading-[1.6] text-neutral-400 max-w-[380px]">
            We will map your SaaS platform, agentic workflows, or RAG knowledge
            architecture around your real APIs and operational stack.
          </p>

          <Link
            href="/demo"
            className="group mt-8 inline-flex items-center bg-white hover:bg-[#B8B8B8] text-black rounded-[6px] p-[3px] pl-5 gap-4 transition-colors duration-200"
          >
            <span className="text-[14px] font-medium tracking-[-0.01em]">
              Let&apos;s Talk
            </span>
            <span className="w-9 h-9 rounded-[4px] bg-black text-white flex items-center justify-center">
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </Link>
        </div>

        {/* Right 3 Perspective-Stacked Kavya AI App Mockups */}
        <div
          className="lg:col-span-7 relative h-[460px] sm:h-[520px] flex items-center justify-end"
          style={{ perspective: "1300px" }}
        >
          <div
            className="relative w-full h-full transition-transform duration-300 ease-out"
            style={{
              transform: `rotateY(${-20 + tilt.x}deg) rotateX(${7 + tilt.y}deg) skewY(6.5deg)`,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Back Card: Analytics */}
            <div className="absolute right-[-30px] top-[-36px] w-[460px] h-[380px] rounded-[12px] bg-[#0B0B0D]/90 border border-white/10 p-5 text-[10px] text-neutral-400 shadow-2xl">
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-[#121215] border border-white/10 rounded p-2.5">
                  <div className="text-[8px] text-neutral-500">Active Users</div>
                  <div className="text-[18px] font-medium text-neutral-200 mt-1">
                    1,234
                  </div>
                </div>
                <div className="bg-[#121215] border border-white/10 rounded p-2.5">
                  <div className="text-[8px] text-neutral-500">
                    Satisfaction Rate
                  </div>
                  <div className="text-[18px] font-medium text-neutral-200 mt-1">
                    98.7%
                  </div>
                </div>
                <div className="bg-[#121215] border border-white/10 rounded p-2.5">
                  <div className="text-[8px] text-neutral-500">Revenue Impact</div>
                  <div className="text-[18px] font-medium text-neutral-200 mt-1">
                    $1.2M
                  </div>
                </div>
              </div>
              <div className="text-[9px] text-neutral-400 mb-2">
                Recent Interaction Flow
              </div>
              <div className="space-y-2 opacity-60">
                <div className="h-6 rounded bg-white/[0.03] border border-white/[0.05]" />
                <div className="h-6 rounded bg-white/[0.03] border border-white/[0.05]" />
                <div className="h-6 rounded bg-white/[0.03] border border-white/[0.05]" />
              </div>
            </div>

            {/* Middle Card: Merger Agreement Document Review */}
            <div className="absolute right-[135px] top-[34px] w-[460px] h-[380px] rounded-[12px] bg-[#0B0B0D]/95 border border-white/15 p-5 text-[10px] text-neutral-300 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3">
                <span className="font-medium text-neutral-200">
                  Merger Agreement - TechCorp and InnovateInc
                </span>
                <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-[8px]">
                  Needs Review
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-[8px] text-neutral-400">
                <div className="space-y-1.5">
                  <div>Generated on 8/15/2023, 8:30:00 AM</div>
                  <div>Location: /contracts/mergers/2023/</div>
                  <div>Customer: TechCorp</div>
                  <div className="pt-2 text-neutral-500">
                    File Name: TechCorp_InnovateInc_Merger_v2.docx
                  </div>
                </div>
                <div className="bg-[#121216] border border-white/10 rounded p-2 space-y-1.5">
                  <div className="text-neutral-200 font-medium">Team Comments:</div>
                  <div className="text-[7.5px] text-neutral-400">
                    Alice Johnson: &ldquo;Non-compete clause needs immediate
                    revision.&rdquo;
                  </div>
                  <div className="text-[7.5px] text-neutral-400">
                    Bob Smith: &ldquo;Drafted clearer language for IP transfer
                    clause.&rdquo;
                  </div>
                </div>
              </div>
              <div className="mt-28 flex justify-end gap-2">
                <span className="px-2 py-1 rounded border border-white/15 text-[8px]">
                  View
                </span>
                <span className="px-2 py-1 rounded border border-white/15 text-[8px]">
                  Export
                </span>
                <span className="px-2 py-1 rounded border border-white/15 text-[8px]">
                  Chat
                </span>
              </div>
            </div>

            {/* Front Card: GP Build Graph Editor */}
            <div className="absolute right-[285px] sm:right-[315px] top-[92px] w-[450px] h-[380px] rounded-[12px] bg-[#08080A] border border-white/20 overflow-hidden shadow-[0_28px_70px_rgba(0,0,0,0.85)] grid grid-cols-12">
              {/* Left Sidebar */}
              <div className="col-span-4 border-r border-white/10 p-3 text-[8px] text-neutral-400 space-y-2 bg-[#0D0D10]">
                <div className="text-[11px] font-semibold text-white pb-2 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-xs bg-indigo-400 inline-block" />
                  <span>GP</span>
                </div>
                <div className="text-neutral-200">Applications</div>
                <div>Traces</div>
                <div className="text-neutral-200 pt-1">Components</div>
                <div className="pl-2 space-y-1 text-neutral-500 text-[7.5px]">
                  <div>Models</div>
                  <div>Data Sources</div>
                  <div>Knowledge Bases</div>
                  <div>Training Datasets</div>
                  <div>Evaluation Datasets</div>
                  <div>Rubrics</div>
                </div>
                <div className="pt-1">Annotations</div>
              </div>

              {/* Main Build Canvas */}
              <div className="col-span-8 p-3.5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="text-[11px] font-medium text-white">
                      Build
                    </span>
                    <span className="px-2 py-0.5 rounded bg-white/10 text-[7.5px] text-neutral-200">
                      Publish Variant
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[7.5px] text-neutral-500 mt-2">
                    <span>Draft · var1</span>
                    <span className="flex gap-2">
                      <span>YAML</span>
                      <span className="text-white border-b border-purple-400">
                        Graph
                      </span>
                    </span>
                  </div>
                </div>

                {/* Vertical Node Chain */}
                <div className="my-4 flex flex-col items-center gap-2 text-[7.5px] font-mono text-neutral-300">
                  {["get_last_message", "retrieve", "prompt", "llm"].map(
                    (node, idx) => (
                      <React.Fragment key={node}>
                        <div className="w-[110px] py-1 px-2 rounded border border-white/15 bg-[#121216] text-center">
                          &lt;/&gt; {node}
                        </div>
                        {idx < 3 && <div className="w-[1px] h-2 bg-white/25" />}
                      </React.Fragment>
                    )
                  )}
                </div>

                <div className="flex items-center justify-between text-[7px] text-neutral-400 border-t border-white/10 pt-2">
                  <span>▷ Test</span>
                  <span>Templates</span>
                  <span>Assistant</span>
                  <span>+ Add New Node</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
