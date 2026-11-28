"use client";

import { deTopics } from "@/data/portfolio";
import { ScrollReveal } from "./effects/ScrollReveal";
import { SectionHeading } from "./SectionHeading";
import { useAccent } from "@/hooks/useAccent";
import type { DETopicStatus } from "@/types/portfolio";

const STATUS_LABELS: Record<DETopicStatus, string> = {
  demonstrated: "Demonstrated",
  studying: "Studying",
  planned: "Planned",
};

const STATUS_STYLES: Record<DETopicStatus, string> = {
  demonstrated:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  studying:
    "border-sky-500/30 bg-sky-500/10 text-sky-400",
  planned:
    "border-slate-500/30 bg-slate-500/10 text-slate-400",
};

export function DataEngineering() {
  const accent = useAccent();

  const demonstrated = deTopics.filter((t) => t.status === "demonstrated");
  const studying = deTopics.filter((t) => t.status === "studying");
  const planned = deTopics.filter((t) => t.status === "planned");

  return (
    <section className="border-t border-white/5 bg-[#0d1220] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal>
          <SectionHeading
            id="data-engineering"
            label="DE Journey"
            title="Data Engineering — Learning & Building"
            subtitle="Extending my AI/ML background into data engineering. Clear distinctions between what I've used, what I'm actively studying, and what's planned next."
          />
        </ScrollReveal>

        {/* Status legend */}
        <div className="mb-8 flex flex-wrap gap-3">
          {(["demonstrated", "studying", "planned"] as DETopicStatus[]).map((s) => (
            <span
              key={s}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1 font-mono text-xs ${STATUS_STYLES[s]}`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
              {STATUS_LABELS[s]}
            </span>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {deTopics.map((topic, i) => (
            <ScrollReveal key={topic.id} delay={i * 40}>
              <div className="flex h-full flex-col rounded-xl border border-white/8 bg-[#1a2234] p-5 transition-colors hover:border-white/15">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="font-medium text-white text-sm leading-snug">
                    {topic.name}
                  </h3>
                  <span
                    className={`shrink-0 rounded border px-2 py-0.5 font-mono text-xs ${STATUS_STYLES[topic.status]}`}
                  >
                    {STATUS_LABELS[topic.status]}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-500 flex-1">
                  {topic.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Callout — future projects placeholder */}
        <ScrollReveal>
          <div className={`mt-10 rounded-xl border ${accent.border} ${accent.bg} p-6`}>
            <p className={`font-mono text-xs ${accent.text} mb-2`}>Coming Soon</p>
            <p className="text-sm text-slate-300 leading-relaxed">
              Data Engineering projects (PySpark pipelines, ETL workflows, Databricks notebooks) will be added here as they are completed. Follow my{" "}
              <a
                href="https://www.linkedin.com/in/sk-rasheed-baba-72067a253"
                target="_blank"
                rel="noopener noreferrer"
                className={`underline underline-offset-2 ${accent.text}`}
              >
                LinkedIn
              </a>{" "}
              for updates on my learning journey.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
