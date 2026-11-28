"use client";

import { useEffect, useState, type ReactNode } from "react";

export function ViewMore({
  total,
  initial = 4,
  children,
  className = "",
  resetKey,
}: {
  total: number;
  initial?: number;
  children: (visibleCount: number) => ReactNode;
  className?: string;
  resetKey?: string | number;
}) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    setExpanded(false);
  }, [resetKey]);
  const visible = expanded ? total : Math.min(initial, total);
  const hidden = total - initial;

  if (total <= initial) {
    return <div className={className}>{children(total)}</div>;
  }

  return (
    <div className={className}>
      {children(visible)}
      <div className="mt-8 flex justify-center">
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="rounded-md border border-white/10 px-6 py-2.5 text-sm text-slate-400 transition-colors hover:border-white/20 hover:text-slate-200"
        >
          {expanded
            ? "Show less ↑"
            : `View more (${hidden} more)`}
        </button>
      </div>
    </div>
  );
}
