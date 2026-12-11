"use client";

/**
 * Review, fix list: what you got wrong and have not yet got right, five at a time so it never feels like a backlog;
 * then weak skills (share answered right per book, lowest first), practice by kind, and reading by role.
 */
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { useIvLibrary } from "@/components/interview/use-iv-library";
import { TRACKS, bookIdOf, trackOf } from "@/lib/interview/tracks";
import { ReviewHead } from "@/components/interview/review-head";
import { accent, Bar } from "@/components/interview/studio-ui";

type Att = { item_kind: string; item_id: string; ok: boolean; detail: { err?: string; note?: string; q?: string } | null; created_at: string };
type Mistake = { kind: string; id: string; fails: number; tries: number; why: string; q: string; solved: boolean; last: string };
const KIND: Record<string, string> = { lab: "Book labs", sql: "SQL", code: "Code runs", card: "Flashcards", mock: "Mock answers" };
const KIND_ONE: Record<string, string> = { lab: "Book lab", sql: "SQL", code: "Code run", card: "Flashcard", mock: "Mock answer" };
const KIND_ORDER = ["card", "mock", "sql", "lab", "code"];
const retryHref = (m: { kind: string; id: string }) => (m.kind === "sql" ? "/interview/sql" : m.kind === "card" ? `/interview-cards?book=${encodeURIComponent(bookIdOf(m.id))}` : m.kind === "mock" ? "/interview/tutor?mode=mock" : "/interview/lab");
const when = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short" });
const label = (m: Mistake, bookTitle: (b: string) => string | undefined) => {
  if (m.q) return m.q;
  if (m.id.startsWith("open:")) return m.id.split(":").slice(2).join(":") || "Open question";
  const b = bookTitle(bookIdOf(m.id));
  return b ? `A question from ${b}` : m.id.replace(/^[^:]+:/, "");
};

export default function ReviewFixPage() {
  const { docs, done } = useIvLibrary();
  const [att, setAtt] = useState<Att[] | null>(null);
  const [all, setAll] = useState(false);
  useEffect(() => { void fetch("/api/interview/progress", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).then((d: { attempts: Att[] } | null) => setAtt(d?.attempts ?? [])); }, []);
  const bookTitle = useMemo(() => { const m = new Map(docs.map((d) => [d.book, d.book_title])); return (b: string) => m.get(b); }, [docs]);

  const mistakes = useMemo(() => {
    const m = new Map<string, Mistake>();
    for (const a of [...(att ?? [])].reverse()) {
      const k = a.item_kind + ":" + a.item_id;
      const e = m.get(k) ?? { kind: a.item_kind, id: a.item_id, fails: 0, tries: 0, why: "", q: "", solved: false, last: a.created_at };
      e.tries++; e.last = a.created_at; if (a.detail?.q) e.q = a.detail.q;
      if (!a.ok) { e.fails++; e.why = a.detail?.err || a.detail?.note || e.why; }
      e.solved = a.ok; m.set(k, e);
    }
    return [...m.values()].filter((e) => e.fails > 0 && !e.id.startsWith("free:"));
  }, [att]);
  const open = mistakes.filter((m) => !m.solved).sort((a, b) => b.fails - a.fails || b.last.localeCompare(a.last));
  const fixed = mistakes.filter((m) => m.solved);
  const weak = useMemo(() => {
    const m = new Map<string, { n: number; ok: number }>();
    for (const a of att ?? []) { if (!["card", "mock", "lab"].includes(a.item_kind) || a.item_id.startsWith("open:")) continue; const b = bookIdOf(a.item_id); const e = m.get(b) ?? { n: 0, ok: 0 }; e.n++; if (a.ok) e.ok++; m.set(b, e); }
    return [...m.entries()].map(([b, e]) => ({ b, title: bookTitle(b) ?? b, n: e.n, pct: Math.round((e.ok / e.n) * 100) })).sort((a, b) => a.pct - b.pct).slice(0, 6);
  }, [att, bookTitle]);
  const kinds = useMemo(() => { const m = new Map<string, { n: number; ok: number }>(KIND_ORDER.map((k) => [k, { n: 0, ok: 0 }])); for (const a of att ?? []) { const e = m.get(a.item_kind) ?? { n: 0, ok: 0 }; e.n++; if (a.ok) e.ok++; m.set(a.item_kind, e); } return [...m.entries()]; }, [att]);
  const roles = useMemo(() => TRACKS.map((t) => { const ds = docs.filter((d) => d.kind === "chapter" && t.books.includes(d.book)); const n = ds.filter((d) => done.has(d.id)).length; return { t, n, total: ds.length }; }).filter((r) => r.total), [docs, done]);
  const shown = all ? open : open.slice(0, 5);

  return (
    <div className="space-y-3">
      <ReviewHead on="fix" mistakes={open.length} summary={att === null ? "Loading your answers…" : open.length ? `${open.length} ${open.length === 1 ? "answer is" : "answers are"} still wrong. Fix five today; the rest can wait.` : mistakes.length ? "Everything you got wrong, you have since got right." : "Nothing to fix yet. Wrong flashcards, mock answers and code runs collect here."} />

      <div className="grid grid-cols-[minmax(0,1fr)] gap-3 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <section className="ivs-sheet min-w-0 self-start" aria-label="Fix these first">
          <div className="flex flex-wrap items-baseline justify-between gap-2 px-5 pb-3 pt-4"><h2 className="ivs-h !text-[17px]">Fix these first</h2>{open.length > 5 && <button type="button" onClick={() => setAll((x) => !x)} className="text-sm font-medium underline underline-offset-4">{all ? "Show five" : `Show all ${open.length}`}</button>}</div>
          {open.length === 0 ? <p className="border-t border-[var(--iv-rule)] px-5 py-4 text-sm text-[var(--iv-ink-2)]">{att === null ? "Loading…" : "Nothing open. Take a mock round or a deck of flashcards to find the next gap."}</p> : (
            <ol>{shown.map((m, i) => (
              <li key={m.kind + m.id} className="border-t border-[var(--iv-rule)]" style={accent(trackOf(bookIdOf(m.id)).tint)}>
                <div className="grid grid-cols-[1.75rem_minmax(0,1fr)_auto] items-start gap-x-4 px-5 py-3.5">
                  <span className="ivs-stamp mt-0.5">{i + 1}</span>
                  <span className="min-w-0">
                    <span className="block text-[15px] font-medium leading-snug">{label(m, bookTitle)}</span>
                    {m.why && <span className="mt-0.5 block text-sm text-[var(--iv-ink-2)] [overflow-wrap:anywhere]">{m.why.length > 160 ? m.why.slice(0, 160) + "…" : m.why}</span>}
                    <span className="mt-1 block text-xs text-[var(--iv-ink-3)]">{KIND_ONE[m.kind] ?? m.kind} · wrong <span className="iv-num">{m.fails}</span> of <span className="iv-num">{m.tries}</span> · last {when(m.last)}</span>
                  </span>
                  <Link href={retryHref(m)} className="pill-soft !h-9 !px-3 text-sm">Retry</Link>
                </div>
              </li>))}</ol>
          )}
          {fixed.length > 0 && <p className="flex items-center gap-2 border-t border-[var(--iv-rule)] bg-[var(--iv-rail)] px-5 py-2.5 text-sm text-[var(--iv-ink-2)]"><Check className="h-4 w-4 text-[var(--iv-ready)]" aria-hidden /><span className="iv-num">{fixed.length}</span> you got wrong earlier and have since got right.</p>}
        </section>

        <div className="min-w-0 space-y-3">
          <section className="ivs-sheet" aria-label="Weak skills">
            <div className="flex items-baseline justify-between gap-2 px-5 pb-3 pt-4"><h2 className="ivs-h !text-[17px]">Weak skills</h2><span className="ivs-label">answered right</span></div>
            {weak.length === 0 ? <p className="border-t border-[var(--iv-rule)] px-5 py-4 text-sm text-[var(--iv-ink-2)]">Shows once you have answered a few flashcards or mock questions.</p> : (
              <ul>{weak.map((w) => (
                <li key={w.b} className="border-t border-[var(--iv-rule)]" style={accent(trackOf(w.b).tint)}>
                  <Link href={`/interview/read?book=${encodeURIComponent(w.b)}`} className="ivs-row block px-5 py-2.5">
                    <span className="flex items-baseline justify-between gap-3"><span className="truncate text-sm font-medium">{w.title}</span><span className="iv-num shrink-0 text-xs text-[var(--iv-ink-3)]">{w.pct}% of {w.n}</span></span>
                    <span className="mt-1.5 block"><Bar pct={w.pct} label={`${w.title}: ${w.pct}% right`} /></span>
                  </Link>
                </li>))}</ul>
            )}
          </section>

          <section className="ivs-sheet" aria-label="Practice by kind">
            <div className="px-5 pb-2 pt-4"><h2 className="ivs-h !text-[17px]">Practice by kind</h2></div>
            <table className="w-full text-sm"><tbody>{kinds.map(([k, e]) => (
              <tr key={k} className="border-t border-[var(--iv-rule)]"><td className="px-5 py-2.5">{KIND[k] ?? k}</td><td className="iv-num px-5 py-2.5 text-right text-[var(--iv-ink-2)]">{e.n ? `${e.ok} of ${e.n} right` : "not tried"}</td></tr>
            ))}</tbody></table>
          </section>

          <section className="ivs-sheet" aria-label="Reading by role">
            <div className="flex items-baseline justify-between gap-2 px-5 pb-2 pt-4"><h2 className="ivs-h !text-[17px]">Reading by role</h2><Link href="/interview/read" className="text-sm font-medium underline underline-offset-4">Library</Link></div>
            <ul className="pb-2">{roles.map(({ t, n, total }) => (
              <li key={t.id} style={accent(t.tint)}><Link href={`/interview/read?track=${t.id}`} className="ivs-row flex items-center gap-3 px-5 py-2 text-sm"><span className="min-w-0 flex-1 truncate">{t.title}</span><span className="w-20"><Bar pct={(n / total) * 100} label={`${t.title}: ${n} of ${total} read`} /></span><span className="iv-num w-14 text-right text-xs text-[var(--iv-ink-3)]">{n}/{total}</span><ArrowRight className="h-3.5 w-3.5 text-[var(--iv-ink-3)]" aria-hidden /></Link></li>
            ))}</ul>
          </section>
        </div>
      </div>
    </div>
  );
}
