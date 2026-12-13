"use client";

/**
 * Study planner (owner request, 29 Nov 2026): the one place where the reader's choices are set. Search, order, subjects and "ready to read" are staged as a draft
 * and take effect only when Apply is pressed (batch filtering with an Apply button, as Nielsen Norman Group advises when a change reshapes a whole page).
 * Apply is disabled until something changed, names how many books will show, and on a phone it stays at the foot of the screen. Reset returns everything to the defaults at once.
 * Layout research: Baymard (apply buttons on mobile, result counts beside options), NN/g "Applying filters", Maersk design system (apply at the end of the options).
 */
import { useMemo, useState } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { CS_SHELF } from "@/lib/study/catalog";
import { MODES } from "@/components/study/study-roadmap";
import { useRoadmapPrefs, type RoadmapMode } from "@/lib/study/roadmap-prefs";

const sameSet = (a: string[], b: string[]) => a.length === b.length && a.every((x) => b.includes(x));

export function StudyPlanner({ q, onlyReady, onApply }: { q: string; onlyReady: boolean; onApply: (q: string, onlyReady: boolean) => void }) {
  const prefs = useRoadmapPrefs();
  // the draft starts from what is applied; the parent remounts this component (key) after an apply or reset, so no syncing effect is needed
  const [mode, setMode] = useState<RoadmapMode>(prefs.mode);
  const [off, setOff] = useState<string[]>(prefs.off);
  const [draftQ, setDraftQ] = useState(q);
  const [ready, setReady] = useState(onlyReady);
  const [open, setOpen] = useState(false);

  const term = draftQ.trim().toLowerCase();
  const dirty = mode !== prefs.mode || !sameSet(off, prefs.off) || draftQ.trim() !== q.trim() || ready !== onlyReady;
  const changes = Number(mode !== prefs.mode) + Number(!sameSet(off, prefs.off)) + Number(draftQ.trim() !== q.trim()) + Number(ready !== onlyReady);
  const shows = (b: (typeof CS_SHELF)[number]) => !off.includes(b.id) && (!ready || b.chapters.some((c) => c.ready)) && (!term || b.title.replace(/­/g, "").toLowerCase().includes(term) || b.chapters.some((c) => c.title.toLowerCase().includes(term)));
  const count = useMemo(() => CS_SHELF.filter(shows).length, [off, ready, term]); // eslint-disable-line react-hooks/exhaustive-deps
  const hits = useMemo(() => (term ? CS_SHELF.flatMap((b) => b.chapters.filter((c) => b.title.toLowerCase().includes(term) || c.title.toLowerCase().includes(term)).map((c) => ({ b, c }))).slice(0, 6) : []), [term]);
  const defaults = prefs.mode === "balanced" && prefs.off.length === 0 && !q.trim() && !onlyReady;
  const included = CS_SHELF.length - off.length;

  const apply = () => { if (!dirty) return; prefs.apply(mode, off); onApply(draftQ.trim(), ready); };
  const reset = () => { prefs.reset(); onApply("", false); };
  const toggle = (id: string) => setOff((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  return (
    <section aria-label="Plan your study" className="ed">
      <form onSubmit={(e) => { e.preventDefault(); apply(); }} className="ed-tools">
        <div className="ed-trow">
          <span className="lb">Search</span>
          <input value={draftQ} onChange={(e) => setDraftQ(e.target.value)} placeholder="Search subjects and chapters" aria-label="Search subjects and chapters" className="ed-search search-bare" />
          {draftQ && <button type="button" onClick={() => setDraftQ("")} aria-label="Clear search" className="ed-chips !mt-0 ml-3"><span className="ed-chip">Clear</span></button>}
        </div>
        {hits.length > 0 && (
          <ul aria-label="Matching chapters" className="m-0 grid list-none gap-0 p-0 sm:grid-cols-2">
            {hits.map(({ b, c }) => (
              <li key={b.id + c.id}>{c.href
                ? <Link href={c.href} data-cur className="ed-row"><span className="min-w-0 flex-1 truncate"><b>{c.title}</b> <span className="opacity-60">· {b.title}</span></span><span className="ed-mono">Read</span></Link>
                : <span className="ed-row !cursor-default opacity-60"><span className="min-w-0 flex-1 truncate"><b>{c.title}</b> · {b.title}</span><span className="ed-mono">Being written</span></span>}</li>
            ))}
          </ul>
        )}
        <div className="ed-trow">
          <span className="lb">Order</span>
          <div role="radiogroup" aria-label="Roadmap order" className="ed-chips !mt-0">
            {MODES.map((x) => (
              <button key={x.id} type="button" role="radio" aria-checked={mode === x.id} onClick={() => setMode(x.id)} className={`ed-chip ${mode === x.id ? "on" : ""}`}>{x.label}</button>
            ))}
          </div>
        </div>
        <div className="ed-trow">
          <span className="lb">Show</span>
          <div className="ed-chips !mt-0">
            <button type="button" aria-pressed={ready} onClick={() => setReady((v) => !v)} className={`ed-chip ${ready ? "on" : ""}`}>Ready to read only</button>
            <button type="button" aria-expanded={open} aria-controls="planner-subjects" onClick={() => setOpen((v) => !v)} className={`ed-chip ${open ? "on" : ""}`}>Subjects <span className="font-num opacity-70">{included}/{CS_SHELF.length}</span></button>
          </div>
        </div>
        {open && (
          <div className="ed-trow">
            <span className="lb" />
            <div id="planner-subjects" role="group" aria-label="Subjects to show" className="ed-chips !mt-0">
              {CS_SHELF.map((b) => { const on = !off.includes(b.id); return <button key={b.id} type="button" aria-pressed={on} onClick={() => toggle(b.id)} className={`ed-chip ${on ? "on" : "line-through opacity-60"}`}>{b.title}</button>; })}
              <button type="button" onClick={() => setOff([])} className="ed-chip">Select all</button>
            </div>
          </div>
        )}
        <div className="sticky bottom-24 z-20 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--e-ink)] bg-[var(--rx-bg,var(--surface))] py-3 lg:static">
          <p role="status" aria-live="polite" className="ed-mono !normal-case !tracking-normal opacity-80">{dirty ? <><b>{changes} change{changes === 1 ? "" : "s"}</b> not applied yet</> : <>Showing <b className="font-num">{count}</b> of {CS_SHELF.length} books · {MODES.find((m) => m.id === prefs.mode)?.label} order</>}</p>
          <div className="flex items-center gap-3">
            <button type="button" onClick={reset} disabled={defaults && !dirty} className="ed-btn !h-11 !bg-transparent !text-[var(--e-ink)] border border-[var(--e-ink)] disabled:cursor-not-allowed disabled:opacity-40"><RotateCcw className="h-3.5 w-3.5" aria-hidden /><span>Reset</span></button>
            <button type="submit" disabled={!dirty} className="ed-btn green !h-11 disabled:cursor-not-allowed disabled:opacity-40"><span>Apply{dirty ? ` · ${count} book${count === 1 ? "" : "s"}` : ""}</span></button>
          </div>
        </div>
      </form>
    </section>
  );
}
