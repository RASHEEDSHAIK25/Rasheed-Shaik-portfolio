"use client";

import { useState } from "react";
import { navLinks } from "@/data/portfolio";
import { usePortfolio } from "@/context/PortfolioContext";
import { useAccent } from "@/hooks/useAccent";
import { RoleSwitcher } from "./RoleSwitcher";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { profile, activeResume } = usePortfolio();
  const accent = useAccent();

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#0a0e17]/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a
          href="#"
          className={`font-mono text-sm font-medium ${accent.text}`}
        >
          SRB<span className="text-slate-500">.</span>dev
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-slate-400 transition-colors hover:text-slate-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <RoleSwitcher compact />
          <a
            href={activeResume.path}
            download
            className={`rounded-md ${accent.btn} px-4 py-1.5 text-sm font-medium text-[#0a0e17] transition-colors`}
          >
            Resume
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden text-slate-400 hover:text-slate-200 transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/5 bg-[#0a0e17] px-6 py-4 lg:hidden">
          <div className="mb-4">
            <RoleSwitcher compact />
          </div>
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-slate-300 hover:text-white transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={activeResume.path}
                download
                className={`inline-block rounded-md ${accent.btn} px-4 py-2 text-sm font-medium text-[#0a0e17] transition-colors`}
              >
                Download Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
