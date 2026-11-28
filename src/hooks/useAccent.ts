import { usePortfolio } from "@/context/PortfolioContext";

const accentMap = {
  cyan: {
    text: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    btn: "bg-cyan-500 hover:bg-cyan-400",
    dot: "bg-cyan-400",
  },
  violet: {
    text: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
    btn: "bg-violet-500 hover:bg-violet-400",
    dot: "bg-violet-400",
  },
  amber: {
    text: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    btn: "bg-amber-400 hover:bg-amber-300",
    dot: "bg-amber-400",
  },
};

export function useAccent() {
  const { role } = usePortfolio();
  return accentMap[role.accent];
}
