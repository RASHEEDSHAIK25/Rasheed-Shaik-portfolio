"use client";

import { skillGroups } from "@/data/portfolio";
import { ScrollReveal } from "./effects/ScrollReveal";
import { SectionHeading } from "./SectionHeading";
import { useAccent } from "@/hooks/useAccent";

export function Skills() {
  const accent = useAccent();

  const demonstrated = skillGroups.filter((g) => !g.isLearning);
  const learning = skillGroups.filter((g) => g.isLearning);

  return (
    <section className="border-t border-white/5 bg-[#0a0e17] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal>
          <SectionHeading
            id="skills"
            label="Skills"
            title="Technical skills"
            subtitle="Demonstrated skills and technologies currently being learned — no arbitrary proficiency ratings."
          />
        </ScrollReveal>

        {/* Demonstrated skills */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {demonstrated.map((group, i) => (
            <ScrollReveal key={group.label} delay={i * 40}>
              <div className="rounded-xl border border-white/8 bg-[#1a2234] p-6 transition-colors hover:border-white/15 h-full">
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

        {/* Learning section */}
        {learning.length > 0 && (
          <div className="mt-10">
            {learning.map((group) => (
              <ScrollReveal key={group.label}>
                <div className="rounded-xl border border-white/8 bg-[#1a2234] p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <h3 className={`font-mono text-xs ${accent.text}`}>
                      {group.label}
                    </h3>
                    <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-xs text-amber-400">
                      In Progress
                    </span>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-md border border-amber-500/20 bg-amber-500/5 px-3 py-1 text-sm text-amber-200/70"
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
      </div>
    </section>
  );
}
