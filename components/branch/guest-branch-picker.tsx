"use client";

import { useSyncExternalStore } from "react";
import { ChevronDown, GraduationCap } from "lucide-react";
import { useAuthStore } from "@/store/use-auth-store";
import { availableBranches, branchByCode } from "@/lib/branches";
import { getCurrentBranch } from "@/lib/branch/current";
import { openBranchModal } from "@/components/branch/branch-modal";

const noopSubscribe = () => () => {};

/** Guests can pick the GATE paper they practise for right where they build a test. Signed-in accounts have one
 *  paper (set during setup, changeable once from Profile), so nothing shows for them. */
export function GuestBranchPicker() {
  const loading = useAuthStore((s) => s.loading);
  const user = useAuthStore((s) => s.user);
  const code = useSyncExternalStore(noopSubscribe, getCurrentBranch, () => null);
  if (loading || user || !code || availableBranches().length < 2) return null;
  const info = branchByCode(code);
  return (
    <button type="button" onClick={openBranchModal} aria-haspopup="dialog" aria-label={`GATE paper: ${info?.name ?? code}. Change paper`}
      className="inline-flex h-11 cursor-pointer items-center gap-2 border-2 border-[var(--text-primary)] bg-[var(--surface)] px-3.5 text-[var(--text-primary)] shadow-[3px_3px_0_var(--text-primary)] transition-[transform,box-shadow] duration-150 hover:-translate-x-px hover:-translate-y-px hover:shadow-[4px_4px_0_var(--text-primary)] active:translate-x-px active:translate-y-px active:shadow-none">
      <GraduationCap className="h-4 w-4 text-[#0f6b4a] dark:text-[#4af5bf]" aria-hidden="true" />
      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)]">Paper</span>
      <span className="text-sm font-extrabold">GATE {info?.paper ?? code}</span>
      <ChevronDown className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
