"use client";

/**
 * Interview library, laid out like the Study section: tracks -> books -> chapters -> lesson.
 * The lesson has the outline on the left, the article in the middle and a tool rail on the right: your progress, highlights and notes
 * (select any text), practice doors (flashcards, code lab, mock interview) and the AI tutor.
 */
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createPortal } from "react-dom";
import { CustomDropdown } from "@/components/ui/custom-dropdown";
import { ArrowLeft, ArrowRight, BookOpenText, Search, Check, Clock, Lightbulb, MessageSquarePlus, NotebookPen, Sparkles, Star, Trash2, X } from "lucide-react";
import { ivPost, type IvDoc } from "@/components/interview/interview-gate";
import { useIvLibrary } from "@/components/interview/use-iv-library";
import { IvMarkdown, extractToc } from "@/components/interview/iv-markdown";
import { IvLesson } from "@/components/interview/iv-lesson";
import { HL_COLORS, paintHighlights, findRange, type HlColor } from "@/components/interview/iv-highlights";
import { TRACKS, trackOf, bookIdOf, KIND_GROUP } from "@/lib/interview/tracks";

type Full = IvDoc & { body: string };
type Note = { id: number; doc_id: string; quote: string; note: string; color: HlColor; created_at: string };
type Card = { id: string; type: string; ch: string; front: string; back: string; more: string };
const TINTS = ["lilac", "sky", "mint", "peach", "butter", "rose"] as const;
const norm = (s: string) => s.toLowerCase().replace(/^\d+[_\s-]*/, "").replace(/[^a-z0-9]+/g, "");
const scroller = () => document.getElementById("app-scroll");
const SWATCH: Record<HlColor, string> = { yellow: "#facc15", green: "#4ade80", pink: "#f472b6", blue: "#60a5fa" };

/* ---------- 1. library: every track and its books ---------- */
function Library({ track }: { track?: string }) {
  const { ready, docs, done } = useIvLibrary();
  const byBook = useMemo(() => { const m = new Map<string, IvDoc[]>(); for (const d of docs) m.set(d.book, [...(m.get(d.book) ?? []), d]); return m; }, [docs]);
  const [q, setQ] = useState("");
  const hits = useMemo(() => { const n = q.trim().toLowerCase(); return n.length < 2 ? [] : docs.filter((d) => (d.title + " " + d.book_title).toLowerCase().includes(n)).slice(0, 12); }, [q, docs]);
  if (!ready) return <div className="skeleton-shimmer h-64 rounded-3xl" aria-hidden />;
  const known = new Set(TRACKS.flatMap((t) => t.books));
  const extra = [...byBook.keys()].filter((b) => !known.has(b));
  const all0 = [...TRACKS, ...(extra.length ? [{ id: "more", title: "More", blurb: "", tint: "sky" as const, books: extra }] : [])];
  const groups = track ? all0.filter((g) => g.id === track) : all0;
  const one = track ? groups[0] : undefined;
  if (track && !one) return <p className="text-[var(--text-secondary)]">That track does not exist. <Link href="/interview/read" className="font-bold underline">Back to the books</Link></p>;
  const oneBooks = one ? one.books.filter((b) => byBook.has(b)) : [];
  const oneDocs = oneBooks.flatMap((b) => byBook.get(b)!);
  return (
    <div className="space-y-8">
      {one ? (
        <section className="card-pastel p-6 sm:p-8" data-tint={one.tint} aria-label={one.title}>
          <Link href="/interview/read" className="section-label"><ArrowLeft className="h-3.5 w-3.5" /> All tracks</Link>
          <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.1] text-[var(--text-primary)] sm:text-4xl">{one.title}</h1>
          <p className="mt-2 max-w-2xl text-[var(--text-secondary)]">{one.blurb}</p>
          <p className="mt-3 text-sm font-bold text-[var(--text-secondary)]">{oneBooks.length} books · {oneDocs.length} lessons · <span className="font-num">{oneDocs.filter((d) => done.has(d.id)).length}</span> read</p>
        </section>
      ) : (
      <section className="card-pastel p-6 sm:p-8" data-tint="butter" aria-label="Books">
        <span className="section-label"><BookOpenText className="h-3.5 w-3.5" /> Books</span>
        <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.1] text-[var(--text-primary)] sm:text-4xl">{byBook.size} books, {docs.length} lessons,<br />one path to the interview.</h1>
        <p className="mt-2 max-w-2xl text-[var(--text-secondary)]">Pick a track. Every lesson has an Interview Qs window, a code compiler and the Mentor beside it, and anything you select can be highlighted or noted.</p>
      </section>
      )}
      <section className="card-well p-4 sm:p-5" aria-label="Find a lesson">
        <label className="flex items-center gap-3 rounded-2xl bg-[var(--surface-secondary)] px-4 py-3"><Search className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search every lesson and book, for example: indexes, closures, CAP theorem" aria-label="Search lessons" className="w-full bg-transparent text-[15px] outline-none" /></label>
        {q.trim().length >= 2 && (hits.length === 0 ? <p className="mt-3 text-sm text-[var(--text-secondary)]">No lesson matches &quot;{q}&quot;.</p> : (
          <ul className="mt-3 grid gap-2 md:grid-cols-2">{hits.map((d) => (
            <li key={d.id}><Link href={`/interview/read?doc=${encodeURIComponent(d.id)}`} className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3"><span className="min-w-0 flex-1"><span className="block truncate text-[11px] font-extrabold uppercase tracking-wide text-[var(--text-secondary)]">{d.book_title}</span><span className="block truncate font-bold text-[var(--text-primary)]">{d.title}</span></span><ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" /></Link></li>))}</ul>))}
      </section>
      {groups.map((t) => {
        const books = t.books.filter((b) => byBook.has(b));
        if (!books.length) return null;
        const all = books.flatMap((b) => byBook.get(b)!), n = all.filter((d) => done.has(d.id)).length;
        return (
          <section key={t.id} aria-label={t.title}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              {one ? <span /> : <h2 className="font-display text-xl font-extrabold text-[var(--text-primary)]"><Link href={`/interview/read?track=${t.id}`} className="hover:underline">{t.title}</Link></h2>}
              <p className="text-sm text-[var(--text-muted)]"><span className="font-num font-bold text-[var(--text-secondary)]">{n}</span> of {all.length} read</p>
            </div>
            {t.blurb && <p className="text-sm text-[var(--text-secondary)]">{t.blurb}</p>}
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {books.map((b, i) => {
                const ds = byBook.get(b)!, d = ds.filter((x) => done.has(x.id)).length, mins = ds.reduce((a, x) => a + (x.meta?.minutes ?? 0), 0), pct = Math.round((d / ds.length) * 100);
                return (
                  <li key={b} className="min-w-0">
                    <Link href={`/interview/read?book=${encodeURIComponent(b)}`} className="card-pastel flex items-center gap-4 p-4" data-tint={t.tint}>
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl font-num text-lg font-extrabold" style={{ background: `var(--tint-${t.tint})`, color: `var(--tint-${t.tint}-ink)` }}>{i + 1}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-bold text-[var(--text-primary)]">{ds[0].book_title}</span>
                        <span className="mt-0.5 flex items-center gap-3 text-xs text-[var(--text-muted)]"><span>{ds.filter((x) => x.kind === "chapter").length} chapters</span>{mins > 0 && <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{Math.round(mins / 60 * 10) / 10}h</span>}</span>
                        <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-[var(--surface-secondary)]"><span className="block h-full rounded-full bg-[var(--ink)]" style={{ width: `${pct}%` }} /></span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

/* ---------- 2. one book: its chapters ---------- */
function Chapters({ book }: { book: string }) {
  const { ready, docs, done, progress } = useIvLibrary();
  const [star, setStar] = useState(false);
  const ds = useMemo(() => docs.filter((d) => d.book === book).sort((a, b) => (KIND_GROUP[a.kind]?.order ?? 9) - (KIND_GROUP[b.kind]?.order ?? 9) || a.ord - b.ord), [docs, book]);
  if (!ready) return <div className="skeleton-shimmer h-64 rounded-3xl" aria-hidden />;
  if (!ds.length) return <p className="text-[var(--text-secondary)]">That book is not available.</p>;
  const t = trackOf(book), chapters = ds.filter((d) => d.kind === "chapter"), back = ds.filter((d) => d.kind !== "chapter");
  const n = ds.filter((d) => done.has(d.id)).length;
  const last = [...progress].filter((p) => p.doc_id.startsWith(book + ":")).sort((a, b) => b.updated_at.localeCompare(a.updated_at))[0];
  const next = ds.find((d) => !done.has(d.id)) ?? ds[0];
  const resume = last && ds.find((d) => d.id === last.doc_id && !done.has(d.id)) || next;
  const rows = (list: IvDoc[], base: number) => list.filter((d) => !star || d.meta?.star || d.kind !== "chapter").map((d, i) => (
    <li key={d.id} className="min-w-0">
      <Link href={`/interview/read?doc=${encodeURIComponent(d.id)}`} className="card-pastel flex items-center gap-4 p-4" data-tint={done.has(d.id) ? "mint" : t.tint}>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl font-num text-base font-extrabold" style={{ background: `var(--tint-${done.has(d.id) ? "mint" : t.tint})`, color: `var(--tint-${done.has(d.id) ? "mint" : t.tint}-ink)` }}>{done.has(d.id) ? <Check className="h-5 w-5" /> : base + i + 1}</span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2"><span className="truncate font-bold text-[var(--text-primary)]">{d.title}</span>{d.meta?.star && <Star className="h-3.5 w-3.5 shrink-0 text-amber-500" aria-label="On the short path" />}</span>
          <span className="mt-0.5 flex items-center gap-3 text-xs text-[var(--text-muted)]">{d.meta?.minutes ? <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{d.meta.minutes} min</span> : null}{d.meta?.likelihood && <span>{d.meta.likelihood} chance in interviews</span>}</span>
        </span>
        <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
      </Link>
    </li>
  ));
  return (
    <div className="space-y-6">
      <section className="card-pastel p-6 sm:p-8" data-tint={t.tint} aria-label={ds[0].book_title}>
        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <Link href="/interview/read" className="section-label"><ArrowLeft className="h-3.5 w-3.5" /> {t.title}</Link>
            <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.1] text-[var(--text-primary)] sm:text-4xl">{ds[0].book_title}</h1>
            <p className="mt-2 text-[var(--text-secondary)]">{chapters.length} chapters, {back.length} back-matter pages. Short path shows the starred chapters only.</p>
            <label className="mt-3 inline-flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={star} onChange={(e) => setStar(e.target.checked)} />Short path only</label>
          </div>
          <div className="card-inset space-y-3 p-5">
            <p className="text-sm font-semibold text-[var(--text-secondary)]">{n} of {ds.length} read</p>
            <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-secondary)]"><div className="h-full rounded-full bg-[var(--ink)]" style={{ width: `${(n / ds.length) * 100}%` }} /></div>
            <Link href={`/interview/read?doc=${encodeURIComponent(resume.id)}`} className="btn-main inline-flex">{n ? `Continue: ${resume.title.slice(0, 28)}` : "Start reading"}</Link>
            <div className="flex flex-wrap gap-2"><Link href={`/interview-cards?book=${encodeURIComponent(book)}`} className="pill-soft">Flashcards</Link><Link href="/interview/lab" className="pill-soft">Code lab</Link><Link href={`/interview/tutor?track=${t.id}`} className="pill-soft">Mock interview</Link></div>
          </div>
        </div>
      </section>
      <ul className="grid gap-3 md:grid-cols-2">{rows(chapters, 0)}</ul>
      {back.length > 0 && <><h2 className="font-display text-xl font-extrabold text-[var(--text-primary)]">Back matter</h2><ul className="grid gap-3 md:grid-cols-2">{rows(back, chapters.length)}</ul></>}
    </div>
  );
}

function Reader() {
  const sp = useSearchParams();
  const doc = sp.get("doc"), book = sp.get("book"), track = sp.get("track");
  return doc ? <IvLesson key={doc} id={doc} /> : book ? <Chapters book={book} /> : track ? <Library track={track} /> : <Library />;
}
export default function ReadPage() { return <Suspense fallback={null}><Reader /></Suspense>; }
