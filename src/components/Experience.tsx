"use client";

import { experience } from "@/data/portfolio";
import { useAccent } from "@/hooks/useAccent";
import { ScrollReveal } from "./effects/ScrollReveal";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  const accent = useAccent();
  return (
    <section className="border-t border-white/5 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal>
          <SectionHeading
            id="experience"
            label="Experience"
            title="Real-world impact"
          />
        </ScrollReveal>

        <div className="space-y-6">
          {experience.map((job, i) => (
            <ScrollReveal key={job.company} delay={i * 80}>
              <article className="relative rounded-xl border border-white/8 bg-[#1a2234] p-8 pl-10 transition-colors hover:border-white/15">
                <div className={`absolute left-0 top-6 bottom-6 w-0.5 rounded-full ${accent.dot}`} />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-white">{job.role}</h3>
                    <p className={`text-sm ${accent.text}`}>{job.company}</p>
                  </div>
                  <time className="font-mono text-sm text-slate-500">
                    {job.period}
                  </time>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {job.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm text-slate-400 before:mt-2 before:h-1 before:w-1 before:shrink-0 before:rounded-full before:bg-slate-600"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
