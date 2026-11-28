"use client";

import Image from "next/image";
import { usePortfolio } from "@/context/PortfolioContext";
import { useAccent } from "@/hooks/useAccent";
import { profile as staticProfile } from "@/data/portfolio";
import { TypingText } from "./effects/TypingText";
import { RoleSwitcher } from "./RoleSwitcher";
import { ResumePicker } from "./ResumePicker";
import { heroTechLines } from "@/data/portfolio";

export function Hero() {
  const { profile, role } = usePortfolio();
  const accent = useAccent();

  return (
    <section className="relative min-h-screen overflow-hidden pt-24 pb-20">
      <div className="relative mx-auto max-w-6xl px-6">
        {/* Role switcher row */}
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">View portfolio as:</p>
          <RoleSwitcher />
        </div>

        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Left — text */}
          <div className="space-y-8">
            {/* Open to work badge */}
            <p
              className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-xs ${accent.border} ${accent.bg} ${accent.text}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
              {role.badge}
            </p>

            {/* Name + title */}
            <div>
              <h1 className="text-5xl font-semibold leading-[1.1] tracking-tight text-white sm:text-6xl">
                {profile.shortName} Baba
              </h1>
              <p
                key={role.id}
                className={`mt-2 text-2xl font-normal sm:text-3xl ${accent.text}`}
              >
                {role.title}
              </p>
            </div>

            {/* Tagline */}
            <p className="max-w-xl text-base leading-relaxed text-slate-400">
              {role.tagline}
            </p>

            {/* Typing tech lines */}
            <p className="font-mono text-sm text-slate-500">
              <TypingText texts={heroTechLines} />
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className={`rounded-md ${accent.btn} px-6 py-2.5 text-sm font-medium text-[#0a0e17] transition-colors`}
              >
                View Projects
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-white/15 px-6 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-white/30 hover:text-white"
              >
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-white/15 px-6 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-white/30 hover:text-white"
              >
                LinkedIn
              </a>
            </div>

            {/* Resume picker */}
            <ResumePicker />

            {/* Stats strip */}
            <dl className="grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
              {role.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-xs text-slate-500">{stat.label}</dt>
                  <dd className={`mt-1 font-mono text-2xl font-medium ${accent.text}`}>
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right — photo */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#1a2234] p-2 shadow-xl">
                <Image
                  src={profile.image}
                  alt={profile.name}
                  width={420}
                  height={520}
                  className="rounded-xl object-cover"
                  priority
                />
              </div>
              {/* Status card */}
              <div
                className={`absolute -bottom-4 -left-4 rounded-xl border ${accent.border} bg-[#111827]/95 px-4 py-3`}
              >
                <p className={`font-mono text-xs ${accent.text}`}>Status</p>
                <p className="text-sm font-medium text-white">{role.statusCard}</p>
              </div>
              {/* Location card */}
              <div className="absolute -top-4 -right-4 rounded-xl border border-white/10 bg-[#111827]/95 px-4 py-3">
                <p className="font-mono text-xs text-slate-500">Location</p>
                <p className="text-sm font-medium text-white">Hyderabad, India</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
