"use client";

import { careerJourney } from "@/data/portfolio";
import { usePortfolio } from "@/context/PortfolioContext";
import { useAccent } from "@/hooks/useAccent";
import { ScrollReveal } from "./effects/ScrollReveal";
import { SectionHeading } from "./SectionHeading";
import { ViewMore } from "./ViewMore";

export function CareerJourney() {
  const { roleId } = usePortfolio();
  const accent = useAccent();
  const activeIndex =
    roleId === "data-analyst" ? 2 : roleId === "data-science" ? 3 : 4;

  return (
    <section className="border-t border-white/5 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal>
          <SectionHeading
            id="journey"
            label="Career path"
            title="From foundation → internship → graduate & AI builder"
            subtitle="Academic rigor, practical internship impact, and production AI projects — ready for full-time roles."
          />
        </ScrollReveal>

        <div className="relative mt-4">
          <div className="absolute left-4 top-0 hidden h-full w-px bg-white/8 md:left-1/2 md:block md:-translate-x-1/2" />

          <ViewMore total={careerJourney.length} initial={4} resetKey={roleId}>
            {(visible) => (
          <ol className="space-y-8">
            {careerJourney.slice(0, visible).map((step, i) => {
              const active = i <= activeIndex;
              const isCurrent = i === activeIndex;
              return (
                <ScrollReveal key={step.year} delay={i * 80}>
                  <li
                    className={`relative flex flex-col gap-4 md:flex-row md:items-center ${
                      i % 2 === 0 ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    <div className="md:w-1/2" />
                    <div
                      className={`absolute left-4 z-10 flex h-7 w-7 items-center justify-center rounded-full border md:left-1/2 md:-translate-x-1/2 ${
                        isCurrent
                          ? `${accent.border} ${accent.bg}`
                          : active
                            ? "border-white/20 bg-white/5"
                            : "border-white/10 bg-[#1a2234]"
                      }`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${isCurrent ? accent.dot : active ? "bg-slate-500" : "bg-slate-700"}`} />
                    </div>
                    <article
                      className={`ml-14 rounded-xl border p-6 transition-colors md:ml-0 md:w-1/2 ${
                        isCurrent
                          ? `${accent.border} ${accent.bg}`
                          : active
                            ? "border-white/8 bg-[#1a2234]"
                            : "border-white/5 bg-[#1a2234]/40 opacity-50"
                      }`}
                    >
                      <span className={`font-mono text-xs ${accent.text}`}>{step.year}</span>
                      <h3 className="mt-1 text-base font-medium text-white">{step.title}</h3>
                      <p className="mt-2 text-sm text-slate-400">{step.detail}</p>
                      {isCurrent && (
                        <p className={`mt-3 font-mono text-xs ${accent.text}`}>
                          ● Selected role
                        </p>
                      )}
                    </article>
                  </li>
                </ScrollReveal>
              );
            })}
          </ol>
            )}
          </ViewMore>
        </div>
      </div>
    </section>
  );
}
