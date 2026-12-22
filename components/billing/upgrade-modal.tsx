"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import { Leaf as Sparkles, X } from "lucide-react";
import { useUpgradeModalStore } from "@/store/use-upgrade-modal-store";
import { track } from "@/lib/growth/track";
import { PLANS } from "@/lib/billing/plans";

// "₹0.97/day": the monthly price spread over its 30 days, so a small number is shown honestly next to the real one.
const perDay = (id: string) => { const p = PLANS.find((x) => x.id === id); return p?.pricePaise ? `₹${(p.pricePaise / 100 / p.periodDays).toFixed(2)}` : null; };
const slug = (s: string | null) => (s ?? "menu").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 40);

const PlansContent = dynamic(() => import("@/components/billing/plans-content").then((m) => m.PlansContent), { ssr: false, loading: () => <div className="skeleton-shimmer h-72 rounded-2xl" /> });

/** The Plans window, shown over whatever page you're on. Buying works here exactly as on the Plans page. */
export function UpgradeModalHost() {
  const { open, reason, close } = useUpgradeModalStore();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open, close]);
  // Which locked thing opened the sheet (counts in upgrade_clicks_by_surface as lock:modal_<reason>).
  useEffect(() => { if (open) track("upgrade_clicked", null, `modal_${slug(reason)}`); }, [open, reason]);
  if (!open || typeof document === "undefined") return null;
  const plus = perDay("plus_monthly"), pro = perDay("pro_monthly");
  return createPortal(
    <div className="fixed inset-0 z-[250] grid place-items-center p-3 sm:p-6">
      <button type="button" aria-label="Close" className="absolute inset-0 bg-black/55 backdrop-blur-sm" onClick={close} />
      <div role="dialog" aria-modal="true" aria-label="Choose a plan" className="plan-modal relative flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden border-2 border-[var(--text-primary)] bg-[var(--background)] shadow-[8px_8px_0_var(--text-primary)]">
        <span aria-hidden className="block h-2 shrink-0" style={{ background: "var(--rx-acc, #0f6b4a)" }} />
        <div className="flex items-center justify-between gap-3 border-b-2 border-[var(--text-primary)] bg-[var(--surface)] px-5 py-3">
          <p className="inline-flex min-w-0 items-start sm:items-center gap-2.5 font-mono text-[12px] font-extrabold uppercase tracking-[0.16em] text-[var(--text-primary)]"><Sparkles className="h-4 w-4 shrink-0 text-[var(--rx-acc,#0f6b4a)]" aria-hidden /> <span className="min-w-0 break-words leading-snug">{reason ?? "Choose your plan"}</span></p>
          <button type="button" onClick={close} aria-label="Close" className="plan-x grid h-9 w-9 shrink-0 cursor-pointer place-items-center"><X className="h-4 w-4" /></button>
        </div>
        {plus && pro && <p className="plan-kicker bg-[var(--text-primary)] px-5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--background)]">Rank is about {plus} a day · Topper about {pro} a day</p>}
        <div className="overflow-y-auto overscroll-contain p-4 sm:p-6 custom-scrollbar"><PlansContent inModal onDone={close} /></div>
      </div>
    </div>,
    document.body,
  );
}
