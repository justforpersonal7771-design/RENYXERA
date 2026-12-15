"use client";

/**
 * Study Library hub (v2, from the four design reports: Gemini x2, ChatGPT x2). "Warm Paper Press": paper canvas, matte
 * buckram cloth books with dark ink, a flat shelf lip (no wood photos). No skinny vertical slivers: wide spines carry the
 * full subject name horizontally in heavy Sora; the book with a ready chapter faces out; a shelf-end plaque fills any
 * remaining width so a shelf never shows empty space. Desktop hover lifts the book and shows a popover with honest
 * chapter status; phones open an inline drawer under the shelf row. A reading desk on top: continue or start here,
 * search across subjects and chapters, and an availability filter.
 */
import { BANK_SUBJECTS, BUNDLES, PACKS, packOfBook, rupees } from "@/lib/study/packs";
import { openStudyShop } from "@/store/use-study-shop-store";
import { useStudyAccess } from "@/lib/study/use-study-access";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BookOpen, Feather, Plus, Search, X } from "lucide-react";
import { loadBank } from "@/lib/study/bank";
import { readSeen } from "@/lib/study/progress";
import { CS_SHELF, type ShelfBook } from "@/lib/study/catalog";
import { getCurrentBranch } from "@/lib/branch/current";
import { useLibraryFocus, type Focus } from "@/lib/study/use-focus";
import { branchByCode } from "@/lib/branches";
import { RoadmapPanel, RoadmapPath, useRoadmap } from "@/components/study/study-roadmap";
import { StudyPlanner } from "@/components/study/study-planner";
import { PremiumCard } from "@/components/ui/premium-card";

const SHELVES: { id: string; title: string; note: string; tint: string; stacks: string[][] }[] = [
  { id: "core", title: "Core Computer Science", note: "Ten books in teaching order", tint: "rose", stacks: [["os", "dbms", "cn"], ["algo", "pds", "ds"], ["toc", "cd", "coa", "dl"]] },
  { id: "maths", title: "Engineering Mathematics", note: "Discrete maths, linear algebra, probability and calculus", tint: "sky", stacks: [["dm", "la"], ["prob", "calc"]] },
  { id: "apt", title: "General Aptitude", note: "15 marks, the same section in every GATE paper", tint: "peri", stacks: [["verbal", "quant"], ["analytical", "spatial"]] },
];
/** Bank subject names per book, for the marks preview. */
const BANK = BANK_SUBJECTS;
const slug = (t: string) => t.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
type Peek = { papers: number; perPaper: number; qs: number; two: number; top: [string, number][] };

/** Brief marks info for one book from the official CS bank; "See the full breakdown" opens the subject page. */
function MarksPeek({ b }: { b: ShelfBook }) {
  const [open, setOpen] = useState(false);
  const [d, setD] = useState<Peek | null>(null);
  useEffect(() => {
    if (!open || d) return;
    void loadBank().then((papers) => {
      const subs = BANK[b.id] ?? [];
      let marks = 0, qs = 0, two = 0; const top = new Map<string, number>();
      const own = papers.filter((p) => /^\d{4}-(FN|AN)$/.test(p.exam_metadata["year-shift"])); // the CS papers; shared papers of other branches are not CS papers
      for (const p of own) for (const q of p.questions) if (subs.includes(q.subject)) { marks += q.marks; qs++; if (q.marks === 2) two++; if (q.topic) top.set(q.topic, (top.get(q.topic) ?? 0) + 1); }
      setD({ papers: own.length, perPaper: own.length ? marks / own.length : 0, qs, two, top: [...top.entries()].sort((x, y) => y[1] - x[1]).slice(0, 3) });
    }).catch(() => setD({ papers: 0, perPaper: 0, qs: 0, two: 0, top: [] }));
  }, [open, d, b.id]);
  return (
    <div className="mt-4">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="text-sm font-bold underline underline-offset-4">How many marks this subject carries</button>
      {open && (
        <div className="mt-2 rounded-2xl bg-[var(--surface)] p-4 text-[var(--text-primary)] shadow-[0_8px_24px_-14px_rgba(0,0,0,.4)]">
          {!d ? <p className="text-sm text-[var(--text-secondary)]">Counting…</p> : d.qs === 0 ? <p className="text-sm text-[var(--text-secondary)]">No questions found in the bank for this subject yet.</p> : (
            <>
              <p className="font-display text-3xl font-extrabold">{d.perPaper.toFixed(1)} <span className="text-base font-bold text-[var(--text-secondary)]">marks per paper, on average</span></p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">{d.qs} questions across {d.papers} official GATE CS papers, {d.two} of them 2-mark.</p>
              {d.top.length > 0 && <p className="mt-2 text-sm"><b>Asked most: </b>{d.top.map(([t]) => t).join(", ")}</p>}
              <Link href={`/topics/${slug((BANK[b.id] ?? [b.title])[0])}`} className="mt-3 inline-flex text-sm font-bold underline underline-offset-4">See the full breakdown</Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}
const ready = (b: ShelfBook) => b.chapters.filter((c) => c.ready).length;

/** One book as an editorial cell: spine progress bar, title, short blurb of its state, three small stats. Fills with ink on hover. */
function BookCell({ b, onOpen, weight = 0, rank, next = false, pct = 0, dim = false }: { b: ShelfBook; onOpen: () => void; weight?: number; rank?: number; next?: boolean; pct?: number; dim?: boolean }) {
  const r = ready(b);
  const free = b.chapters.find((c) => c.ready);
  const state = pct >= 100 ? "Finished" : pct > 0 ? `${pct}% read` : r === 0 ? "Being written" : "Not started";
  return (
    <button type="button" onClick={onOpen} data-cur aria-label={`${b.title}. ${rank !== undefined ? `${next ? "Next on your roadmap, number" : "Number"} ${rank} on your roadmap. ` : ""}${b.chapters.length} chapters. ${state}.`}
      className={`ed-cell ed-book ${dim ? "opacity-40" : ""}`}>
      <div className="w-full">
        <div className="ed-spine"><i style={{ ["--p" as string]: `${pct}%` }} /></div>
        <div className="flex items-center justify-between gap-2">
          <small>{rank !== undefined ? <span className="ed-rank">{next ? "Read next · " : ""}#{String(rank).padStart(2, "0")}</span> : state}</small>
          {pct >= 100 ? <span className="ed-badge">✓ Read</span> : r === 0 ? <span className="ed-badge opacity-70">Being written</span> : free && pct === 0 ? <span className="ed-badge">Free chapter</span> : <small className="!text-current opacity-60">{rank !== undefined ? state : ""}</small>}
        </div>
        <h3 className="mid mt-6 !text-[clamp(22px,2vw,30px)]">{b.title}</h3>
      </div>
      <div className="ed-stats3 w-full">
        <div><b className="font-num">{b.chapters.length}</b><small>Chapters</small></div>
        <div><b className="font-num">{r}</b><small>Ready</small></div>
        <div><b className="font-num">{weight > 0 ? `${weight.toFixed(1)}%` : "·"}</b><small>Of paper</small></div>
      </div>
    </button>
  );
}

type Weight = { share: number; qs: number; inTarget: boolean; foundation?: boolean; tier: "high" | "mid" | "low" | "none" };

/** Chapters in syllabus (teaching) order, each marked by how much GATE weight it carries; hover for the numbers. */
function Contents({ b, focus }: { b: ShelfBook; focus?: Focus }) {
  const weights: Weight[] = useMemo(() => b.chapters.map((c) => { const f = focus?.chapter(b, c); return { share: f?.share ?? 0, qs: f?.qs ?? 0, inTarget: f?.inTarget ?? true, tier: "none" as Weight["tier"], foundation: f?.foundation ?? false }; }), [b, focus]);
  const topics = focus?.topicsOf(b) ?? [];
  const sorted = weights.map((w) => w.share).filter((x) => x > 0).sort((x, y) => y - x);
  const hiCut = sorted[Math.max(0, Math.ceil(sorted.length / 3) - 1)] ?? Infinity, midCut = sorted[Math.max(0, Math.ceil((sorted.length * 2) / 3) - 1)] ?? Infinity;
  weights.forEach((w) => { w.tier = w.share <= 0 ? "none" : w.share >= hiCut ? "high" : w.share >= midCut ? "mid" : "low"; });
  const ink = `var(--tint-${b.tint ?? "peri"}-ink)`;
  const [showAll, setShowAll] = useState(false);
  /** With a Focus Target, only the chapters that carry marks inside the target are listed; the rest wait behind one button. */
  const hide = (w: Weight) => !!focus?.active && !showAll && (w.qs === 0 || !w.inTarget);
  const hiddenCount = focus?.active ? weights.filter((w) => w.qs === 0 || !w.inTarget).length : 0;
  return (
    <>
    <ol>
      {b.chapters.map((c, i) => {
        const w = weights[i];
        if (hide(w)) return null;
        const mark = w.tier === "high" ? <span className="px-1.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-[.08em]" style={{ background: ink, color: "var(--surface)" }}>High weight</span>
          : w.tier === "mid" ? <span className="border px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[.08em]" style={{ borderColor: ink, color: ink }}>Medium</span> : null;
        const row = (
          <>
            <span className="font-num w-7 shrink-0 text-sm font-bold text-[var(--text-muted)]">{String(i + 1).padStart(2, "0")}</span>
            <span className="min-w-0 flex-1">
              <span className={`block ${c.href ? "font-bold text-[var(--text-primary)]" : w.tier === "high" ? "font-semibold text-[var(--text-primary)]" : "text-[var(--text-secondary)]"}`}>{c.title}</span>
              {w.qs === 0 && !c.href && topics.length > 0 && <span className="mt-1 block text-[11px] font-semibold text-[var(--text-secondary)]">Foundation: no past-paper question is tagged here</span>}
              {w.qs > 0 && <span className="mt-1 flex flex-wrap items-center gap-2">{mark}<span className="h-1 w-20 overflow-hidden bg-black/10 dark:bg-white/10"><span className="block h-full" style={{ width: `${Math.min(100, w.share * 12)}%`, background: ink }} /></span><span className="text-[11px] font-semibold text-[var(--text-secondary)]">{w.share.toFixed(1)}% of marks · {w.qs} PYQs{focus?.active && !w.inTarget ? " · outside your target" : ""}</span></span>}
            </span>
            <span className="flex shrink-0 flex-col items-end gap-1">
            {c.href ? <span className="flex items-center gap-1.5"><span className="border border-[var(--text-primary)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[.06em] text-[var(--text-primary)]">{c.ready}</span></span>
              : <span className="inline-flex items-center gap-1 border border-dashed border-[var(--border)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[.06em] text-[var(--text-muted)]"><Feather className="h-3 w-3" aria-hidden /> Being written</span>}</span>
          </>
        );
        const cls = `group relative flex items-center gap-x-3 border-b border-[var(--border)] px-3 py-3 transition-colors ${w.tier === "high" ? "border-l-4" : "border-l-4 border-l-transparent"} ${focus?.active && !w.inTarget ? "opacity-45" : ""}`;
        const style = w.tier === "high" ? { borderLeftColor: ink } : undefined;
        return (
          <li key={c.id}>
            {c.part && <p className="mb-1 mt-3 px-3 text-[11px] font-extrabold uppercase tracking-wide" style={{ color: ink }}>{c.part}</p>}
            {c.href ? <Link href={c.href} className={`${cls} sq-hover`} style={style}>{row}</Link>
              : <div tabIndex={0} className={cls} style={style}>{row}</div>}
          </li>
        );
      })}
    </ol>
    {hiddenCount > 0 && <p className="mt-2 flex flex-wrap items-center gap-2 px-3 text-xs text-[var(--text-secondary)]">{showAll ? "Showing every chapter." : `${hiddenCount} chapter${hiddenCount === 1 ? " is" : "s are"} outside your focus target and hidden.`}<button type="button" onClick={() => setShowAll((v) => !v)} className="font-bold underline underline-offset-4">{showAll ? "Hide them again" : "Show them"}</button></p>}
    </>
  );
}


function OpenBook({ b, onClose, focus }: { b: ShelfBook | null; onClose: () => void; focus: Focus }) {
  const reduce = useReducedMotion();
  const access = useStudyAccess();
  const pack = b ? packOfBook(b.id) : null;
  const owns = (id: string) => access.all || access.packs.includes(id);
  useEffect(() => {
    if (!b) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [b, onClose]);
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- the document exists only after mount
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {b && (
        <motion.div className="fixed inset-0 z-[400] grid place-items-center bg-[rgba(24,21,18,.42)] p-3 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:p-6" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div role="dialog" aria-modal="true" aria-label={b.title} onClick={(e) => e.stopPropagation()}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: reduce ? 0.12 : 0.28, ease: [0.23, 1, 0.32, 1] }}
            className="book-dialog grid max-h-[90dvh] w-full max-w-5xl overflow-y-auto overscroll-contain border border-[var(--text-primary)] bg-[var(--surface)] shadow-[8px_8px_0_var(--text-primary)] md:overflow-hidden md:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] md:grid-rows-[minmax(0,1fr)]"
            style={{ ["--bk" as string]: `var(--tint-${b.tint ?? "peri"}-ink)` }}>
            <div className="relative flex min-h-0 flex-col p-6 sm:p-8 md:overflow-y-auto md:border-r md:border-[var(--text-primary)]" style={{ borderTop: "6px solid var(--bk)" }}>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[.14em] text-[var(--text-secondary)]">RENYXERA GATE CS series</p>
              <h2 className="mt-3 text-4xl font-black leading-[.98] tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl">{b.title}</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">Every lesson has the idea, real figures, worked examples, traps, a lab to try it yourself, and the real GATE questions to finish.</p>
              <div className="mt-6 grid grid-cols-3 border-y border-[var(--text-primary)]">
                {[[String(b.chapters.length), "Chapters"], [String(ready(b)), "Ready"], [(() => { const w = (focus.topicsOf(b) ?? []).reduce((t, x) => t + x.marksShare, 0); return w > 0 ? `${w.toFixed(1)}%` : "·"; })(), "Of the paper"]].map(([n, l], i) => (
                  <div key={l} className={`py-3 ${i ? "border-l border-[var(--border)] pl-4" : ""}`}><b className="font-num block text-3xl font-black leading-none text-[var(--text-primary)]">{n}</b><small className="mt-1 block font-mono text-[10px] font-bold uppercase tracking-[.12em] text-[var(--text-secondary)]">{l}</small></div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {b.chapters.find((c) => c.href) && <Link href={b.chapters.find((c) => c.href)!.href!} className="btn-main inline-flex h-11 items-center gap-2 px-5">Read: {b.chapters.find((c) => c.href)!.title}</Link>}
                {pack && !owns(pack.id) && <button type="button" onClick={() => { onClose(); openStudyShop(`Unlock ${b.title}`); }} className="inline-flex h-11 items-center border border-[var(--text-primary)] px-5 text-xs font-extrabold uppercase tracking-[.09em] text-[var(--text-primary)] sq-hover">Get this book · {rupees(pack.pricePaise)}</button>}
              </div>
              <MarksPeek key={b.id} b={b} />
              <button type="button" onClick={onClose} aria-label="Close the book" className="absolute right-3 top-4 grid h-10 w-10 place-items-center border border-[var(--text-primary)] bg-[var(--surface)] md:hidden"><X className="h-5 w-5" /></button>
            </div>
            <div className="custom-scrollbar relative min-h-0 p-5 sm:p-7 md:overflow-y-auto md:overscroll-contain" data-tint={b.tint ?? "peri"}>
              <div className="mb-3 flex items-center justify-between border-b border-[var(--text-primary)] pb-3">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[.14em] text-[var(--text-primary)]">Contents · {b.chapters.length} chapters</p>
                <button type="button" onClick={onClose} aria-label="Close the book" className="hidden h-9 w-9 place-items-center border border-[var(--text-primary)] sq-hover md:grid"><X className="h-4 w-4" /></button>
              </div>
              <Contents b={b} focus={focus} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export function Bookshelf({ aside }: { aside?: React.ReactNode }) {
  const access = useStudyAccess();
  const [open, setOpen] = useState<ShelfBook | null>(null);
  const [drawer, setDrawer] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [onlyReady, setOnlyReady] = useState(false);
  const [paper, setPaper] = useState<string | null>(null);
  const [last, setLast] = useState<{ href: string; title: string } | null>(null);
  const [hideRead, setHideRead] = useState(true);
  const [readIds, setReadIds] = useState<string[]>([]);
  const [prog, setProg] = useState<Record<string, number>>({});
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- device-only reading progress, read once after mount */
    const seen = Object.values(readSeen());
    setProg(Object.fromEntries(CS_SHELF.map((b) => { const hrefs = b.chapters.filter((c) => c.href); const total = hrefs.reduce((t, c) => t + Number(/(\d+)\s+topics?/.exec(c.ready ?? "")?.[1] ?? 0), 0); const got = hrefs.reduce((t, c) => t + seen.filter((v) => v.ch === c.href).length, 0); return [b.id, total ? Math.min(100, Math.round((got / total) * 100)) : 0]; })));
    setReadIds(CS_SHELF.filter((b) => { const hrefs = b.chapters.filter((c) => c.href); return hrefs.length > 0 && hrefs.every((c) => { const n = Number(/(\d+)\s+topics?/.exec(c.ready ?? "")?.[1] ?? 0); return n > 0 && seen.filter((v) => v.ch === c.href).length >= n; }); }).map((b) => b.id));
    try { if (localStorage.getItem("renyxera.study.hideRead") === "0") setHideRead(false); } catch { /* storage off */ }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);
  const toggleRead = () => setHideRead((v) => { try { localStorage.setItem("renyxera.study.hideRead", v ? "0" : "1"); } catch { /* storage off */ } return !v; });
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- device-only values, read once after mount
    setPaper(branchByCode(getCurrentBranch())?.paper ?? null);
    try { const v = localStorage.getItem("renyxera.study.last"); if (v) setLast(JSON.parse(v)); } catch { /* storage off */ }
  }, []);
  const term = q.trim().toLowerCase();
  const match = useMemo(() => (b: ShelfBook) => (!term || b.title.replace(/­/g, "").toLowerCase().includes(term) || b.chapters.some((c) => c.title.toLowerCase().includes(term))) && (!onlyReady || ready(b) > 0), [term, onlyReady]);
  const free = CS_SHELF.find((b) => ready(b) > 0);
  const resume = last ?? (free ? { href: free.chapters.find((c) => c.href)!.href!, title: `${free.title}: ${free.chapters.find((c) => c.href)!.title}` } : null);
  const focus = useLibraryFocus();
  const rm = useRoadmap();
  const [showAll, setShowAll] = useState(false);
  const weightOf = (bs: ShelfBook[]) => bs.reduce((t, b) => t + focus.topicsOf(b).reduce((x, tp) => x + tp.marksShare, 0), 0);
  const readHidden = (b: ShelfBook) => hideRead && readIds.includes(b.id);
  const visible = (b: ShelfBook) => !rm.off.includes(b.id) && !readHidden(b) && (showAll || focus.bookIn(b));
  const hidden = CS_SHELF.filter((b) => !visible(b) && !readHidden(b)).length;
  const hits = CS_SHELF.filter((b) => visible(b) && match(b)).length;
  const isPhone = () => typeof window !== "undefined" && !window.matchMedia("(min-width: 1024px)").matches;

  return (
    <section aria-label="Study library" lang="en" className="ed space-y-0">
      {/* reading desk */}
      <div className="ed-hub">
        <RoadmapPanel resume={resume ? { ...resume, started: !!last } : null} />
        <div className="flex min-w-0 flex-col">
          {aside}
          {access.loading ? <div aria-hidden className="min-w-0" /> : PACKS.every((p) => access.packs.includes(p.id)) ? (
            <a href="#planner" data-cur className="ed-cell !min-h-0 flex-1 border-l border-t border-[var(--e-ink)]"><small>Study packs</small><div><div className="mid">Every book is unlocked</div><p>All {PACKS.length} subject packs are yours. Pick a book below or follow your roadmap.</p></div><span className="tail">Browse the books →</span></a>
          ) : (
            <button type="button" data-cur onClick={() => openStudyShop("Study packs and bundles")} className="ed-cell !min-h-0 flex-1 border-l border-t border-[var(--e-ink)]"><small>Study packs</small><div><div className="mid">Unlock every chapter</div><p>{`Core CS from ${rupees(BUNDLES.find((b) => b.id === "core")!.pricePaise)}, or the whole library for ${rupees(BUNDLES.find((b) => b.id === "everything")!.pricePaise)}.`}</p></div><span className="tail">Unlock books →</span></button>
          )}
        </div>
      </div>

      <div id="planner" className="scroll-mt-24">
        <StudyPlanner key={`${rm.mode}|${rm.off.join(",")}|${q}|${onlyReady}`} q={q} onlyReady={onlyReady} onApply={(nq, nr) => { setQ(nq); setOnlyReady(nr); }} />
      </div>

      {focus.active && (
        <div className="ed-count !normal-case !tracking-normal">
          <p className="min-w-0 flex-1 text-sm"><b>Focus target {focus.target}%.</b> {hidden ? `${hidden} subject${hidden === 1 ? " is" : "s are"} outside your target and hidden. ` : "Every subject has topics inside your target. "}Inside each book, the most important topics come first.</p>
          {hidden > 0 && <button type="button" onClick={() => setShowAll((x) => !x)} className="ed-mono underline underline-offset-4">{showAll ? "Hide them again" : "Show all subjects"}</button>}
        </div>
      )}
      {readIds.length > 0 && (
        <div className="ed-count">
          <span>{hideRead ? `${readIds.length} finished ${readIds.length === 1 ? "book is" : "books are"} hidden` : `${readIds.length} finished ${readIds.length === 1 ? "book" : "books"} shown`}</span>
          <button type="button" role="switch" aria-checked={hideRead} onClick={toggleRead} className="text-[var(--e-acc)] underline underline-offset-4">{hideRead ? "Show read books" : "Hide read books"}</button>
        </div>
      )}
      <RoadmapPath />
      {/* the shelves */}
      <div>
        {(() => { const shelves = SHELVES.map((sh) => {
          const books = CS_SHELF.filter((b) => sh.stacks.flat().includes(b.id) && visible(b) && match(b));
          if (!books.length) return null;
          const stacks0 = sh.stacks.map((st) => st.filter((id) => books.some((b) => b.id === id))).filter((st) => st.length);
          // maths and aptitude: one continuous stack of equal-height books so the two shelves line up
          const stacks = sh.id === "core" ? stacks0 : stacks0.length ? [stacks0.flat()] : [];
          const open1 = books.find((b) => b.id === drawer);
          const openIt = (b: ShelfBook) => setOpen(b);
          const byId = (id: string) => CS_SHELF.find((b) => b.id === id)!;
          return (
            <div key={sh.id} className="flex flex-col">
              <div className="ed-shelfhead">
                <div className="min-w-0"><span className="ed-mono opacity-60">{String(SHELVES.indexOf(sh) + 1).padStart(2, "0")} · {sh.note}</span><h2 className="mt-3">{sh.title}</h2></div>
                {weightOf(books) > 0 && <div className="shrink-0" aria-label={`${weightOf(books).toFixed(1)} percent of the GATE paper`}><div className="pc">{weightOf(books).toFixed(1)}%</div><span className="ed-mono block text-right opacity-60">of the paper</span></div>}
              </div>
              <div className="ed-books">
                {stacks.flat().map((id) => <BookCell key={id} b={byId(id)} dim={!match(byId(id))} weight={weightOf([byId(id)])} rank={rm.rank.get(id)} next={rm.next?.b.id === id} pct={prog[id] ?? 0} onOpen={() => openIt(byId(id))} />)}
              </div>
              <AnimatePresence>
                {open1 && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden lg:hidden">
                    <div className="mt-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
                      <div className="flex items-start justify-between gap-2"><p className="font-display text-lg font-extrabold text-[var(--text-primary)]">{open1.title}</p><button type="button" onClick={() => setDrawer(null)} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full border border-[var(--border)]"><X className="h-4 w-4" /></button></div>
                      <Contents b={open1} focus={focus} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        });
        // core books across the whole width; mathematics and aptitude side by side underneath
        return <>{shelves[0]}<div className="mt-8">{shelves.slice(1)}</div></>; })()}
        {hits === 0 && <p className="rounded-2xl bg-[var(--surface)] p-4 text-center text-[var(--text-secondary)]">No book matches “{q}”. <button type="button" onClick={() => { setQ(""); setOnlyReady(false); }} className="font-bold underline underline-offset-4">Clear the search</button> or <Link href="/topics/operating-systems-os" className="font-bold underline underline-offset-4">search the past-question bank</Link>.</p>}
      </div>
      <OpenBook b={open} onClose={() => setOpen(null)} focus={focus} />
    </section>
  );
}
