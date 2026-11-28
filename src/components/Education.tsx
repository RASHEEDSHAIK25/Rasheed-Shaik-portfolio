"use client";

import { education } from "@/data/portfolio";
import { ScrollReveal } from "./effects/ScrollReveal";
import { SectionHeading } from "./SectionHeading";
import { useAccent } from "@/hooks/useAccent";

export function Education() {
  const accent = useAccent();

  return (
    <section className="border-t border-white/5 bg-[#0a0e17] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal>
          <SectionHeading
            id="education"
            label="Education"
            title="Academic background"
            subtitle="B.E. Data Science with a strong engineering foundation from prior diploma studies."
          />
        </ScrollReveal>

        <div className="space-y-5">
          {education.map((edu, i) => (
            <ScrollReveal key={edu.school} delay={i * 60}>
              <div className="rounded-xl border border-white/8 bg-[#1a2234] p-6 transition-colors hover:border-white/15">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-semibold text-white">{edu.school}</h3>
                    <p className={`mt-1 font-mono text-sm ${accent.text}`}>{edu.degree}</p>
                    <p className="mt-0.5 text-sm text-slate-500">{edu.location}</p>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <p className="font-mono text-sm text-slate-400">{edu.period}</p>
                    <p className={`mt-1 font-mono text-sm font-medium ${accent.text}`}>
                      GPA {edu.gpa}
                    </p>
                  </div>
                </div>
                {edu.highlights && edu.highlights.length > 0 && (
                  <ul className="mt-4 space-y-1">
                    {edu.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-slate-400">
                        <span className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${accent.dot}`} />
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
