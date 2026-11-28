"use client";

import Image from "next/image";
import { usePortfolio } from "@/context/PortfolioContext";
import { useAccent } from "@/hooks/useAccent";
import { heroTechLines } from "@/data/portfolio";
import { TypingText } from "./effects/TypingText";
import { RoleSwitcher } from "./RoleSwitcher";
import { ResumePicker } from "./ResumePicker";

export function Hero() {
  const { profile, role } = usePortfolio();
  const accent = useAccent();

  return (
    <section className="relative min-h-screen overflow-hidden pt-28 pb-20">
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">View portfolio as:</p>
          <RoleSwitcher />
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <p
              className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-xs ${accent.border} ${accent.bg} ${accent.text}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
              {role.badge}
            </p>

            <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {profile.shortName} Baba
              <br />
              <span key={role.id} className={`text-3xl font-normal sm:text-4xl lg:text-5xl ${accent.text}`}>
                {role.title}
              </span>
            </h1>

            <p
              key={`tag-${role.id}`}
              className="max-w-xl text-base leading-relaxed text-slate-400"
            >
              {role.tagline}
            </p>

            <p className="font-mono text-sm text-slate-500">
              <TypingText texts={heroTechLines} />
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className={`rounded-md ${accent.btn} px-6 py-2.5 text-sm font-medium text-[#0a0e17] transition-colors`}
              >
                View Projects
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

            <ResumePicker />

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
              <div
                className={`absolute -bottom-4 -left-4 rounded-xl border ${accent.border} bg-[#111827]/95 px-4 py-3`}
              >
                <p className={`font-mono text-xs ${accent.text}`}>Currently</p>
                <p className="text-sm font-medium text-white">{role.statusCard}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
