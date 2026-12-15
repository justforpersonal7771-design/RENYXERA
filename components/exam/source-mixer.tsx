"use client";

/**
 * Question source for a test (Exam Setup tabs: GATE PYQs, Forge, Spark (AI), Blend). Blend mixes all three by
 * the shares the student sets, limited by what is actually available (Forge is 0 until it ships; Spark is the
 * AI questions saved on this device). Saved per device. Official year papers are always the real paper.
 */
import { useState } from "react";
import Link from "next/link";
import { Anvil, ScrollText, Leaf as Sparkles } from "lucide-react";
import { UPCOMING } from "@/lib/preview/features";
import { FORGE } from "@/lib/billing/plans";
import { useEntitlements } from "@/lib/billing/use-entitlements";
import { barShares, planBlend } from "@/lib/exam/blend-plan";

export type SourceMix = { mode: "pyq" | "forge" | "mix"; forgePct: number; aiPct: number };
const KEY = "renyxera_source_mix";

export function useSourceMix(force?: string | null): [SourceMix, (m: SourceMix) => void] {
  // Read once on first render (client component; the setup screen renders after mount). A ?source= link wins.
  const [mix, setMix] = useState<SourceMix>(() => {
    let v: Partial<SourceMix> | null = null;
    try { v = typeof window !== "undefined" ? JSON.parse(localStorage.getItem(KEY) ?? "null") : null; } catch { /* private mode */ }
    // Shares are remembered; the source itself always opens on GATE PYQs unless a ?source= link says otherwise.
    const base: SourceMix = { forgePct: 30, aiPct: 20, ...(v ?? {}), mode: "pyq" };
    return force === "forge" || force === "mix" || force === "pyq" ? { ...base, mode: force } : base;
  });
  const save = (m: SourceMix) => { setMix(m); try { localStorage.setItem(KEY, JSON.stringify(m)); } catch { /* ignore */ } };
  return [mix, save];
}

/** Whether this account can put Forge questions in a test: the plan includes them and Forge is live. */
export function useForgeOk() {
  const { tier } = useEntitlements();
  return FORGE[tier].questions && UPCOMING.forge === "live";
}

// Fixed, clearly different hues: the theme tints can map to near-identical colours, which hid the split in the bar.
const COLORS = { pyq: "#3b82f6", forge: "#f59e0b", ai: "#a855f7" };

export function SourceMixer({ mix, onChange, total, yearPaper, available, loading = false, capped }: {
  mix: SourceMix; onChange: (m: SourceMix) => void; total: number; yearPaper?: boolean;
  /** Questions that exist for the chosen subject, topic or section (not the whole bank). */
  available: { pyq: number; forge: number; ai: number };
  loading?: boolean;
  /** A guest practises with at most this many questions per test; the plan is built for that size. */
  capped?: number;
}) {
  const { tier } = useEntitlements();
  const forgeOk = useForgeOk();
  const f = mix.forgePct, a = mix.aiPct;
  const plan = planBlend({ total: capped ? Math.min(total, capped) : total, forgePct: f, aiPct: a, avail: available, forgeOk });
  const bar = barShares(plan);
  const set = (k: "forgePct" | "aiPct", v: number) => {
    const other = k === "forgePct" ? a : f;
    onChange({ ...mix, [k]: Math.min(v, 100 - other) });
  };
  const rows = [
    { label: "GATE PYQs", Icon: ScrollText, col: COLORS.pyq, n: plan.pyq, have: available.pyq },
    { label: "Forge", Icon: Anvil, col: COLORS.forge, n: plan.forge, have: forgeOk ? available.forge : 0 },
    { label: "Spark (AI)", Icon: Sparkles, col: COLORS.ai, n: plan.ai, have: available.ai },
  ];
  return (
    <div className="card-well space-y-3 !p-3.5" data-tint="mint">
      <div>
        <p className="font-bold text-[var(--text-primary)]">Blend: GATE PYQs, Forge and Spark in one test</p>
        {yearPaper && <p className="mt-1 text-sm text-[var(--text-secondary)]">An official year paper is always the real paper. Pick Subject, Topic, Section or Custom to blend sources.</p>}
      </div>
      {/* The bar shows the test that will really be built: each part is its real share of the questions, an empty source takes no room. */}
      <div className="flex h-3 gap-0.5 overflow-hidden rounded-full bg-[var(--surface)]" role="img"
        aria-label={`Test of ${plan.size}: ${plan.pyq} PYQs, ${plan.forge} Forge, ${plan.ai} Spark`}>
        <span style={{ width: `${bar.pyq}%`, background: COLORS.pyq }} /><span style={{ width: `${bar.forge}%`, background: COLORS.forge }} /><span style={{ width: `${bar.ai}%`, background: COLORS.ai }} />
      </div>
      <p className="text-xs font-semibold text-[var(--text-secondary)]">
        {plan.size === 0 ? "No questions for this choice yet." : <>A test of <b className="font-num text-[var(--text-primary)]">{plan.size}</b>: {plan.pyq} PYQ{plan.pyq === 1 ? "" : "s"}, {plan.forge} Forge, {plan.ai} Spark</>}
      </p>
      <div className="grid gap-3 sm:grid-cols-2 empty:hidden">
        {/* A share slider only appears for a source that actually has questions to give. */}
        {([["forgePct", "Forge", Anvil, COLORS.forge, f, forgeOk && available.forge > 0], ["aiPct", "Spark (AI)", Sparkles, COLORS.ai, a, available.ai > 0]] as const).filter((x) => x[5]).map(([k, label, Icon, col, v]) => (
          <label key={k} className="block rounded-2xl bg-[var(--surface)] p-3">
            <span className="flex items-center justify-between text-sm font-semibold text-[var(--text-primary)]"><span className="inline-flex items-center gap-1.5"><Icon className="h-4 w-4" style={{ color: col }} /> {label}</span><span className="font-num">{v}%</span></span>
            <input type="range" min={0} max={100} step={10} value={v} onChange={(e) => set(k, Number(e.target.value))}
              aria-label={`Share of ${label} questions`} className="mix-range mt-2 w-full" style={{ ["--pct" as string]: `calc(11px + (100% - 22px) * ${v / 100})`, ["--fill" as string]: col }} />
          </label>
        ))}
      </div>
      <div className="grid gap-2 lg:grid-cols-3">
        {rows.map(({ label, Icon, col, n, have }) => (
          <div key={label} className="flex items-center gap-2 rounded-xl bg-[var(--surface)] px-3 py-2 text-sm">
            <Icon className="h-4 w-4 shrink-0" style={{ color: col }} />
            <span className="font-semibold text-[var(--text-primary)]">{label}</span>
            <span className="ml-auto text-[var(--text-secondary)]"><b className="font-num text-[var(--text-primary)]">{n}</b> used · {loading && label === "Forge" ? "checking…" : `${have} available`}</span>
          </div>
        ))}
      </div>
      <p className="text-sm text-[var(--text-secondary)]" aria-live="polite">
        {!FORGE[tier].questions ? <>Forge comes with Rank and Topper. <Link href="/plans" className="font-semibold underline underline-offset-2">See plans</Link>{" "}</> : null}
        {UPCOMING.forge !== "live" ? "Forge is in preview, so its share is filled with PYQs for now. " : ""}
        {capped && total > capped ? `Guests get up to ${capped} questions per test; sign in for the full volume. ` : ""}
        {plan.notes.filter((x) => !(!FORGE[tier].questions && /Forge is not open/.test(x))).join(" ")}
      </p>
    </div>
  );
}
