"use client";

import { skillGroups } from "@/data/portfolio";
import { ScrollReveal } from "./effects/ScrollReveal";
import { SectionHeading } from "./SectionHeading";
import { ViewMore } from "./ViewMore";
import { useAccent } from "@/hooks/useAccent";

const INITIAL_COUNT = 4;

export function Skills() {
  const accent = useAccent();
  return (
    <section className="border-t border-white/5 bg-[#0d1220] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal>
          <SectionHeading
            id="skills"
            label="Skills"
            title="Full stack — from BI to deep learning"
            subtitle="Main skill groups first — view more for the complete list."
          />
        </ScrollReveal>

        <ViewMore total={skillGroups.length} initial={INITIAL_COUNT}>
          {(visible) => (
            <div className="grid gap-5 sm:grid-cols-2">
              {skillGroups.slice(0, visible).map((group, i) => (
                <ScrollReveal key={group.label} delay={i * 40}>
                  <div className="rounded-xl border border-white/8 bg-[#1a2234] p-6 transition-colors hover:border-white/15">
                    <h3 className={`font-mono text-xs ${accent.text}`}>
                      {group.label}
                    </h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-md border border-white/8 bg-white/4 px-3 py-1 text-sm text-slate-300"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          )}
        </ViewMore>
      </div>
    </section>
  );
}
