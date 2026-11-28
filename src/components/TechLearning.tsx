"use client";

import { useState } from "react";
import { aiDevTools, techFocusAreas } from "@/data/portfolio";
import type { TechFocus, TechFocusStatus } from "@/types/portfolio";
import { useAccent } from "@/hooks/useAccent";
import { ScrollReveal } from "./effects/ScrollReveal";
import { SectionHeading } from "./SectionHeading";
import { ViewMore } from "./ViewMore";

const INITIAL_TECH = 4;
const INITIAL_TOOLS = 4;

const statusLabel: Record<TechFocusStatus, { text: string; className: string }> =
  {
    building: {
      text: "Building",
      className: "text-emerald-400",
    },
    learning: {
      text: "Learning now",
      className: "text-amber-400",
    },
    exploring: {
      text: "Exploring",
      className: "text-slate-400",
    },
  };

function TechCard({ tech }: { tech: TechFocus }) {
  const accent = useAccent();
  const status = statusLabel[tech.status];
  return (
    <article className="flex h-full flex-col rounded-xl border border-white/8 bg-[#1a2234] p-6 transition-colors hover:border-white/15">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-base font-medium text-white">{tech.name}</h3>
        <span className={`font-mono text-xs ${status.className}`}>
          {status.text}
        </span>
      </div>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
        {tech.description}
      </p>
      <div className="mt-5">
        <div className="mb-1.5 flex justify-between font-mono text-xs text-slate-500">
          <span>Progress</span>
          <span className={accent.text}>{tech.progress}%</span>
        </div>
        <div className="h-1 overflow-hidden rounded-full bg-white/5">
          <div
            className={`h-full rounded-full ${accent.dot}`}
            style={{ width: `${tech.progress}%` }}
          />
        </div>
      </div>
    </article>
  );
}

export function TechLearning() {
  const accent = useAccent();
  const [toolsExpanded, setToolsExpanded] = useState(false);
  const visibleTools = toolsExpanded
    ? aiDevTools
    : aiDevTools.slice(0, INITIAL_TOOLS);

  return (
    <section className="border-t border-white/5 bg-[#0a0e17] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal>
          <SectionHeading
            id="tech-stack"
            label="Tech radar"
            title="Always learning — always building"
            subtitle="Core focus areas below — expand for the full picture."
          />
        </ScrollReveal>

        <ViewMore total={techFocusAreas.length} initial={INITIAL_TECH}>
          {(visible) => (
            <div className="grid gap-5 sm:grid-cols-2">
              {techFocusAreas.slice(0, visible).map((tech, i) => (
                <ScrollReveal key={tech.id} delay={i * 40}>
                  <TechCard tech={tech} />
                </ScrollReveal>
              ))}
            </div>
          )}
        </ViewMore>

        <ScrollReveal delay={80}>
          <div className="mt-14">
            <h3 className="font-mono text-xs text-slate-500">
              AI &amp; dev tools I use
            </h3>
            <div className="mt-6 flex flex-wrap gap-2">
              {visibleTools.map((tool) => (
                <div
                  key={tool.name}
                  className="rounded-lg border border-white/8 bg-[#1a2234] px-4 py-3"
                >
                  <p className="text-sm font-medium text-white">{tool.name}</p>
                  <p className="font-mono text-xs text-slate-500">
                    {tool.category}
                  </p>
                </div>
              ))}
            </div>
            {aiDevTools.length > INITIAL_TOOLS && (
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => setToolsExpanded((e) => !e)}
                  className="rounded-md border border-white/10 px-5 py-2 text-sm text-slate-400 transition-colors hover:border-white/20 hover:text-slate-200"
                >
                  {toolsExpanded
                    ? "Show fewer tools"
                    : `View more tools (${aiDevTools.length - INITIAL_TOOLS} more)`}
                </button>
              </div>
            )}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className={`mt-10 rounded-xl border ${accent.border} p-6 sm:p-8`}>
            <p className={`font-mono text-xs ${accent.text}`}>
              What&apos;s next
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              <strong className="font-medium text-white">Databricks + Spark</strong>,{" "}
              <strong className="font-medium text-white">production RAG</strong>, and deeper{" "}
              <strong className="font-medium text-white">LLM work</strong> — learning in public
              on LinkedIn and shipping on GitHub.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
