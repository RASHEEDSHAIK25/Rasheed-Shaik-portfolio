"use client";

import { careerRoles } from "@/data/portfolio";
import { usePortfolio } from "@/context/PortfolioContext";
import type { CareerRoleId } from "@/types/portfolio";

export function RoleSwitcher({ compact = false }: { compact?: boolean }) {
  const { roleId, setRoleId } = usePortfolio();

  return (
    <div
      className={`flex flex-wrap gap-1 ${compact ? "" : "rounded-xl border border-white/8 bg-[#111827]/80 p-1 backdrop-blur"}`}
      role="tablist"
      aria-label="Career focus"
    >
      {careerRoles.map((r) => {
        const active = roleId === r.id;
        return (
          <button
            key={r.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => setRoleId(r.id as CareerRoleId)}
            className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              active
                ? "bg-white/10 text-white"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {compact ? r.shortLabel : r.label}
          </button>
        );
      })}
    </div>
  );
}
