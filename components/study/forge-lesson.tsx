"use client";

/**
 * Forge practice inside a lesson: the original GATE-level (and harder) questions tied to this chapter (forge_items.study_chapter,
 * migration 0069), listed under the past-year questions in the PYQs window. One opens in a dialog, is answered and checked there.
 * Free accounts get the fixed taster only, with a count of the rest and a link to Plus (tease, never a hard lock).
 */
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Flame, Loader2, Lock, X } from "lucide-react";
import { ForgeText } from "@/components/forge/forge-text";
import { NatInput } from "@/components/exam/nat-input";
import { getCurrentBranch } from "@/lib/branch/current";
import { Loading } from "@/components/ui/states";

export type ForgeItem = { id: string; subject: string; topic: string; difficulty: "E" | "M" | "H" | "X"; question_type: "MCQ" | "MSQ" | "NAT"; marks: number; question_text: string; options: { option_id: string; text: string }[] };
type Key = { c: string[]; n: [number, number][] | null; s?: { steps?: string[]; shortcut?: string; trap?: string } };

const LEVEL: Record<string, string> = { E: "Easy", M: "GATE level", H: "Hard", X: "Beyond GATE" };

/** Loads the chapter's Forge items once the window is opened. `null` while loading; the branch gate keeps other branches out. */
export function useForgeChapter(key: { book: string; chapter: string } | null, enabled: boolean) {
  const [state, setState] = useState<{ items: ForgeItem[]; locked: number; signedIn: boolean } | null>(null);
  const k = key ? `${key.book}/${key.chapter}` : "";
  useEffect(() => {
    if (!enabled || !key || state) return;
    let live = true;
    if (getCurrentBranch() !== "CSE") { Promise.resolve().then(() => live && setState({ items: [], locked: 0, signedIn: true })); return () => { live = false; }; }
    fetch(`/api/forge/items?set=chapter&book=${encodeURIComponent(key.book)}&chapter=${encodeURIComponent(key.chapter)}`)
      .then(async (r) => (r.ok ? ((await r.json()) as { items: ForgeItem[]; locked: number }) : Promise.reject(r.status)))
      .then((j) => { if (live) setState({ items: j.items ?? [], locked: j.locked ?? 0, signedIn: true }); })
      .catch((e) => { if (live) setState({ items: [], locked: 0, signedIn: e !== 401 }); });
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, k]);
  return state;
}

const plain = (t: string) => t.replace(/```[\s\S]*?```/g, " code ").replace(/\\\(|\\\)|\\\[|\\\]|\$\$/g, "").replace(/\\[a-zA-Z]+/g, " ").replace(/[{}^_]/g, "").replace(/\s+/g, " ").trim();

export function ForgeSection({ data, onOpen }: { data: ReturnType<typeof useForgeChapter>; onOpen: (q: ForgeItem) => void }) {
  if (!data) return <Loading label="Loading Forge questions" rows={3} className="p-2" />;
  if (!data.signedIn) return <p className="p-2 text-sm text-[var(--text-secondary)]">Sign in to see the Forge questions for this chapter.</p>;
  if (!data.items.length && !data.locked) return null;
  return (
    <div className="mt-3 border-t border-[var(--border)] pt-3">
      <p className="flex items-center gap-2 px-3 pb-1 text-xs font-extrabold uppercase tracking-wide text-[var(--text-secondary)]"><Flame className="h-4 w-4" aria-hidden /> Forge practice · GATE level and harder</p>
      <ul className="space-y-1">
        {data.items.map((x) => (
          <li key={x.id}><button type="button" onClick={() => onOpen(x)} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-[var(--surface-secondary)]">
            <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-xs font-extrabold ${x.difficulty === "H" || x.difficulty === "X" ? "bg-[var(--tint-rose)] text-[var(--tint-rose-ink)]" : "bg-[var(--tint-butter)] text-[var(--tint-butter-ink)]"}`}>{x.difficulty === "X" ? "X" : x.difficulty}</span>
            <span className="min-w-0 flex-1"><span className="line-clamp-2 block text-sm font-semibold text-[var(--text-primary)]">{plain(x.question_text).slice(0, 140)}</span><span className="block text-xs text-[var(--text-secondary)]">{LEVEL[x.difficulty]} · {x.question_type} · {x.marks}M</span></span>
          </button></li>
        ))}
      </ul>
      {data.locked > 0 && (
        <Link href="/plans" className="mt-2 flex items-center gap-2 rounded-xl border border-dashed border-[var(--border)] px-3 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-secondary)]">
          <Lock className="h-4 w-4 shrink-0" aria-hidden /> {data.locked} more Forge question{data.locked > 1 ? "s" : ""} for this chapter with Rank
        </Link>
      )}
    </div>
  );
}

export function ForgeModal({ q, onClose }: { q: ForgeItem | null; onClose: () => void }) {
  const [sel, setSel] = useState<string[]>([]);
  const [nat, setNat] = useState("");
  const [state, setState] = useState<"idle" | "checking" | "right" | "wrong" | "offline">("idle");
  const [key, setKey] = useState<Key | null>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!q) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { e.stopPropagation(); onClose(); } };
    window.addEventListener("keydown", k, true);
    return () => window.removeEventListener("keydown", k, true);
  }, [q, onClose]);
  const shown = state === "right" || state === "wrong";
  const pick = (id: string) => { if (shown || !q) return; setSel((s) => (q.question_type === "MSQ" ? (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]) : [id])); };
  const check = async () => {
    if (!q) return;
    setState("checking");
    try {
      const r = await fetch("/api/answers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question_ids: [q.id] }) });
      const a = ((await r.json()) as { answers?: Record<string, Key> }).answers?.[q.id];
      if (!r.ok || !a) { setState("offline"); return; }
      setKey(a);
      if (q.question_type === "NAT") {
        const v = Number(nat), ok = (a.n ?? []).some(([lo, hi]) => v >= lo - 1e-9 && v <= hi + 1e-9);
        setState(ok ? "right" : "wrong");
      } else {
        const want = [...a.c].sort().join(","), got = [...sel].sort().join(",");
        setState(want === got ? "right" : "wrong");
      }
    } catch { setState("offline"); }
  };
  return (
    <AnimatePresence>
      {q && (
        <motion.div className="fixed inset-0 z-[400] flex items-end justify-center bg-black/45 sm:items-center sm:p-6" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }}>
          <motion.div role="dialog" aria-modal="true" aria-label="Forge question" onClick={(e) => e.stopPropagation()}
            initial={reduce ? { opacity: 0 } : { y: 30, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={reduce ? { opacity: 0 } : { y: 20, opacity: 0 }} transition={{ type: "spring", stiffness: 400, damping: 34 }}
            className="no-scrollbar flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_30px_80px_-20px_rgba(0,0,0,.5)] sm:rounded-3xl">
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-5 py-3">
              <Flame className="h-5 w-5 text-[var(--text-primary)]" aria-hidden />
              <p className="min-w-0 flex-1 text-sm font-bold text-[var(--text-primary)]">Forge · {LEVEL[q.difficulty]} <span className="font-semibold text-[var(--text-secondary)]">· {q.marks} mark{q.marks > 1 ? "s" : ""} · {q.question_type}</span></p>
              <button type="button" onClick={onClose} aria-label="Close question" className="grid h-9 w-9 place-items-center rounded-full hover:bg-[var(--surface-secondary)]"><X className="h-4 w-4" /></button>
            </div>
            <div className="no-scrollbar flex-1 space-y-4 overflow-y-auto p-5">
              <div className="text-[16px] leading-relaxed text-[var(--text-primary)]"><ForgeText text={q.question_text} /></div>
              {q.question_type === "NAT" ? <NatInput value={nat} onChange={setNat} /> : (
                <ul className="grid gap-2">
                  {q.options.map((o, i) => {
                    const on = sel.includes(o.option_id);
                    const right = !!key?.c.includes(o.option_id);
                    const tone = shown ? (right ? "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40" : on ? "border-rose-600 bg-rose-50 dark:bg-rose-950/40" : "border-[var(--border)]") : on ? "border-[var(--text-primary)] bg-[var(--surface-secondary)]" : "border-[var(--border)]";
                    return (
                      <li key={o.option_id}><button type="button" onClick={() => pick(o.option_id)} aria-pressed={on} className={`flex w-full items-start gap-3 rounded-2xl border-2 p-3 text-left ${tone}`}>
                        <span className={`grid h-7 w-7 shrink-0 place-items-center ${q.question_type === "MSQ" ? "rounded-md" : "rounded-full"} border-2 border-current text-xs font-bold`}>{on ? <Check className="h-4 w-4" /> : String.fromCharCode(65 + i)}</span>
                        <span className="min-w-0 flex-1 text-[var(--text-primary)]"><ForgeText text={o.text} inline /></span>
                      </button></li>
                    );
                  })}
                </ul>
              )}
              {state === "right" && <p role="status" className="rounded-2xl bg-emerald-700 px-4 py-3 font-bold text-white">Right.</p>}
              {state === "wrong" && <p role="status" className="rounded-2xl bg-rose-600 px-4 py-3 font-bold text-white">Not quite.{q.question_type === "NAT" && key?.n?.[0] ? ` Accepted: ${key.n[0][0]}${key.n[0][1] !== key.n[0][0] ? ` to ${key.n[0][1]}` : ""}.` : ""}</p>}
              {state === "offline" && <p role="status" className="rounded-2xl bg-[var(--surface-secondary)] px-4 py-3 text-sm text-[var(--text-primary)]">Couldn&apos;t check right now. Try again when you are online.</p>}
              {shown && key?.s && (key.s.steps?.length || key.s.shortcut || key.s.trap) && (
                <div className="rounded-2xl border border-[var(--border)] p-4 text-sm leading-relaxed text-[var(--text-primary)]">
                  {key.s.steps?.length ? <ol className="space-y-1">{key.s.steps.map((st, i) => <li key={i}><b>{i + 1}.</b> <ForgeText text={st} inline /></li>)}</ol> : null}
                  {key.s.shortcut ? <p className="mt-2"><b>Shortcut:</b> <ForgeText text={key.s.shortcut} inline /></p> : null}
                  {key.s.trap ? <p className="mt-1"><b>Trap:</b> <ForgeText text={key.s.trap} inline /></p> : null}
                </div>
              )}
            </div>
            <div className="flex gap-2 border-t border-[var(--border)] p-3">
              {shown ? <button type="button" onClick={() => { setSel([]); setNat(""); setState("idle"); }} className="pill-soft">Try again</button> : null}
              <span className="flex-1" />
              {!shown && <button type="button" onClick={() => void check()} disabled={state === "checking" || (q.question_type === "NAT" ? !nat.trim() : !sel.length)} className="pill-ink disabled:opacity-40">{state === "checking" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : "Check"}</button>}
              {shown && <button type="button" onClick={onClose} className="pill-ink">Back to the lesson</button>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
