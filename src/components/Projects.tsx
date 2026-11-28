"use client";

import { useState, useMemo } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import type { Project } from "@/types/portfolio";
import { ScrollReveal } from "./effects/ScrollReveal";
import { SectionHeading } from "./SectionHeading";
import { ViewMore } from "./ViewMore";
import { useAccent } from "@/hooks/useAccent";

const INITIAL_COUNT = 4;

export function Projects() {
  const { role, projectsForRole } = usePortfolio();
  const accent = useAccent();

  const ordered = useMemo(() => {
    const slugs = new Set(role.featuredProjectSlugs);
    const featured = projectsForRole.filter(
      (p) => slugs.has(p.slug) || p.featured
    );
    const rest = projectsForRole.filter(
      (p) => !slugs.has(p.slug) && !p.featured
    );
    return [...featured, ...rest];
  }, [projectsForRole, role.featuredProjectSlugs]);

  return (
    <section className="border-t border-white/5 bg-[#0d1220] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal>
          <SectionHeading
            id="projects"
            label="Projects"
            title={role.projectsTitle}
            subtitle={role.projectsSubtitle}
          />
        </ScrollReveal>

        <ViewMore total={ordered.length} initial={INITIAL_COUNT} resetKey={role.id}>
          {(visible) => (
            <div className="grid gap-5 md:grid-cols-2">
              {ordered.slice(0, visible).map((project, i) => (
                <ScrollReveal key={project.slug} delay={i * 50}>
                  <ProjectCard project={project} accent={accent} />
                </ScrollReveal>
              ))}
            </div>
          )}
        </ViewMore>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  accent,
}: {
  project: Project;
  accent: ReturnType<typeof useAccent>;
}) {
  const [expanded, setExpanded] = useState(false);
  const hasCaseStudy = !!(project.problem || project.solution);

  return (
    <article className="group flex h-full flex-col rounded-xl border border-white/8 bg-[#1a2234] p-6 transition-colors hover:border-white/15">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold text-white">{project.title}</h3>
        <span className={`shrink-0 font-mono text-xs ${accent.text}`}>
          {project.metrics}
        </span>
      </div>

      {/* Description */}
      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
        {project.description}
      </p>

      {/* Expanded case study */}
      {expanded && hasCaseStudy && (
        <div className="mt-5 space-y-4 border-t border-white/8 pt-5 text-sm">
          {project.problem && (
            <div>
              <p className={`font-mono text-xs ${accent.text} mb-1`}>Problem</p>
              <p className="text-slate-400 leading-relaxed">{project.problem}</p>
            </div>
          )}
          {project.solution && (
            <div>
              <p className={`font-mono text-xs ${accent.text} mb-1`}>Approach</p>
              <p className="text-slate-400 leading-relaxed">{project.solution}</p>
            </div>
          )}
        </div>
      )}

      {/* Tech stack */}
      <ul className="mt-4 flex flex-wrap gap-3">
        {project.tech.map((t) => (
          <li key={t} className="font-mono text-xs text-slate-500">
            {t}
          </li>
        ))}
      </ul>

      {/* Actions row */}
      <div className="mt-5 flex items-center gap-4">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-slate-400 transition-colors hover:text-slate-200"
        >
          GitHub →
        </a>
        {hasCaseStudy && (
          <button
            onClick={() => setExpanded((v) => !v)}
            className={`text-sm transition-colors ${accent.text} hover:opacity-80`}
          >
            {expanded ? "Hide details" : "Case study ↓"}
          </button>
        )}
      </div>
    </article>
  );
}
