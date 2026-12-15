"use client";

import { useSyncExternalStore } from "react";
import { useAuthStore } from "@/store/use-auth-store";
import { availableBranches, branchByCode } from "@/lib/branches";
import { getCurrentBranch } from "@/lib/branch/current";
import { openBranchModal } from "@/components/branch/branch-modal";

/** Header branch chip (docs/done/MULTI_BRANCH_DESIGN.md §3, §7): opens the branch modal for guests
 *  and accounts alike. Hidden while only one branch is available. */
const noopSubscribe = () => () => {};

export function BranchChip({ variant = "chip", compact = false }: { variant?: "chip" | "row"; compact?: boolean }) {
  const loading = useAuthStore((s) => s.loading);
  const code = useSyncExternalStore(noopSubscribe, getCurrentBranch, () => null);
  if (loading || !code || availableBranches().length < 2) return null;
  const info = branchByCode(code);
  if (variant === "row" && compact) return null;
  if (variant === "row") return (
    <button type="button" onClick={openBranchModal} aria-haspopup="dialog" className="branch-row">GATE {info?.paper ?? code} <u>Change</u></button>
  );
  return (
    <button type="button" onClick={openBranchModal} aria-haspopup="dialog" title={`Your GATE paper: ${info?.name ?? code} (click to change)`}
      className="group relative inline-flex items-center h-7 px-2.5 ml-0.5 whitespace-nowrap rounded-lg text-[11px] font-black tracking-wide text-[#0f6b4a] dark:text-[#4af5bf] bg-gradient-to-br from-[#0f6b4a]/10 to-[#067f58]/10 ring-1 ring-[#0f6b4a]/25 transition duration-200 hover:ring-[#0f6b4a]/60 hover:from-[#0f6b4a]/20 hover:to-[#067f58]/20 hover:-translate-y-px hover:shadow-[0_4px_12px_-4px_rgba(14,26,20,0.5)] active:translate-y-0 active:scale-95 cursor-pointer">
      GATE {info?.paper ?? code}
    </button>
  );
}
