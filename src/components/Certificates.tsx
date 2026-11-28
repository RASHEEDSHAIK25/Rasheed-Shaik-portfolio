"use client";

import { useMemo, useState } from "react";
import { certificates } from "@/data/portfolio";
import type { Certificate, CertificateCategory } from "@/types/portfolio";
import { useAccent } from "@/hooks/useAccent";
import { ScrollReveal } from "./effects/ScrollReveal";
import { SectionHeading } from "./SectionHeading";
import { ViewMore } from "./ViewMore";

const INITIAL_COUNT = 4;

const categories: { id: CertificateCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "award", label: "Awards" },
  { id: "cloud", label: "Cloud" },
  { id: "analytics", label: "Analytics" },
  { id: "hackathon", label: "Hackathons" },
  { id: "simulation", label: "Simulations" },
];

const categoryLabel: Record<CertificateCategory, string> = {
  award: "Award",
  cloud: "Cloud",
  analytics: "Analytics",
  hackathon: "Hackathon",
  simulation: "Simulation",
};

function CertCard({ cert }: { cert: Certificate }) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-white/8 bg-[#1a2234] p-6 transition-colors hover:border-white/15">
      <div className="flex items-start justify-between gap-3">
        <span className="font-mono text-xs text-slate-500">
          {categoryLabel[cert.category]}
        </span>
        <span className="font-mono text-xs text-slate-500">{cert.date}</span>
      </div>
      <h3 className="mt-3 font-medium text-white">{cert.name}</h3>
      <p className="mt-1 text-sm text-slate-400">{cert.issuer}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-500">
        {cert.detail}
      </p>
      {cert.verifyUrl && (
        <a
          href={cert.verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1 text-sm text-slate-400 transition-colors hover:text-slate-200"
        >
          Verify credential →
        </a>
      )}
    </article>
  );
}

export function Certificates() {
  const accent = useAccent();
  const [filter, setFilter] = useState<CertificateCategory | "all">("all");

  const filtered = useMemo(
    () =>
      filter === "all"
        ? certificates
        : certificates.filter((c) => c.category === filter),
    [filter]
  );

  return (
    <section className="border-t border-white/5 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal>
          <SectionHeading
            id="certificates"
            label="Certificates & awards"
            title="Verified credentials"
            subtitle="Top highlights below — expand to see all certifications."
          />
        </ScrollReveal>

        <ScrollReveal delay={50}>
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`rounded-md px-4 py-1.5 text-sm transition-colors ${
                  filter === cat.id
                    ? `${accent.bg} ${accent.text}`
                    : "border border-white/8 text-slate-500 hover:border-white/15 hover:text-slate-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <ViewMore total={filtered.length} initial={INITIAL_COUNT} resetKey={filter}>
          {(visible) => (
            <div className="grid gap-4 sm:grid-cols-2">
              {filtered.slice(0, visible).map((cert, i) => (
                <ScrollReveal key={cert.id} delay={i * 40}>
                  <CertCard cert={cert} />
                </ScrollReveal>
              ))}
            </div>
          )}
        </ViewMore>
      </div>
    </section>
  );
}
