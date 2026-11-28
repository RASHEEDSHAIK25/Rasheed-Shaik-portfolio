"use client";

import { usePortfolio } from "@/context/PortfolioContext";
import { useAccent } from "@/hooks/useAccent";
import { ScrollReveal } from "./effects/ScrollReveal";
import { ResumePicker } from "./ResumePicker";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  const { profile, role } = usePortfolio();
  const accent = useAccent();

  return (
    <section className="border-t border-white/5 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal>
          <SectionHeading
            id="contact"
            label="Contact"
            title="Let's build something together"
            subtitle={role.contactSubtitle}
          />
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <div
            className={`rounded-2xl border bg-[#1a2234] p-10 text-center sm:p-14 ${accent.border}`}
          >
            <p className="text-2xl font-semibold text-white sm:text-3xl">
              Hiring for{" "}
              <span className={accent.text}>{role.label}</span>?
            </p>
            <p className="mx-auto mt-4 max-w-lg text-slate-400">
              Pick the resume that matches the role — each PDF is tailored for
              different job applications.
            </p>

            <div className="mt-8">
              <ResumePicker variant="cards" />
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${profile.email}`}
                className={`rounded-md ${accent.btn} px-8 py-3 text-sm font-medium text-[#0a0e17] transition-colors`}
              >
                {profile.email}
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="rounded-md border border-white/15 px-8 py-3 text-sm text-slate-300 transition-colors hover:border-white/30 hover:text-white"
              >
                {profile.phone}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 transition-colors hover:text-slate-200"
              >
                GitHub
              </a>
              <span className="text-slate-700">·</span>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 transition-colors hover:text-slate-200"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
