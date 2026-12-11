"use client";

/**
 * One interview lesson, shown in the Study lesson shell: the tab strip, the outline rail with its progress, numbered headings,
 * highlights and notes, and focus mode all come from components/study/lesson-renderer.tsx. This file supplies what is specific to the
 * interview library: the document, its book's chapter list, the practice doors and tutor, the check-yourself cards and the read mark.
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { CustomDropdown } from "@/components/ui/custom-dropdown";
import { LessonRenderer, type XNode } from "@/components/study/lesson-renderer";
import { ivPost, type IvDoc } from "@/components/interview/interview-gate";
import { useIvLibrary } from "@/components/interview/use-iv-library";
import { IvMarkdown } from "@/components/interview/iv-markdown";
import { IvCodePanel } from "@/components/interview/iv-code-panel";
import { studioFonts } from "@/components/interview/studio-fonts";
import { LESSON_SELECTION_EVENT } from "@/components/study/lesson-highlights";
import { docToChapter } from "@/lib/interview/to-study";
import { trackOf, bookIdOf, KIND_GROUP } from "@/lib/interview/tracks";

type Full = IvDoc & { body: string };
type Card = { id: string; type: string; ch: string; front: string; back: string; more: string };
const norm = (s: string) => s.toLowerCase().replace(/^\d+[_\s-]*/, "").replace(/[^a-z0-9]+/g, "");
const linkOf = (id: string) => `/interview/read?doc=${encodeURIComponent(id)}`;

export function IvLesson({ id }: { id: string }) {
  const router = useRouter();
  const { docs, done, mark } = useIvLibrary();
  const [doc, setDoc] = useState<Full | null>(null);
  const [cards, setCards] = useState<Card[]>([]);
  const [shown, setShown] = useState<Record<string, boolean>>({});
  const [seed, setSeed] = useState<{ lang: string; code: string; key: string } | null>(null);
  const book = bookIdOf(id), t = trackOf(book);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset when a different lesson opens
    setDoc(null); setShown({});
    void fetch(`/api/interview/docs?id=${encodeURIComponent(id)}`, { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).then((d: Full | null) => { if (d) { setDoc(d); void ivPost({ doc: { id, status: "reading" } }); mark(id, "reading"); } });
  }, [id, mark]);
  useEffect(() => { void fetch(`/api/interview/cards?book=${encodeURIComponent(book)}`, { cache: "no-store" }).then((r) => (r.ok ? r.json() : [])).then((d: Card[]) => setCards(d)); }, [book]);

  const siblings = useMemo(() => docs.filter((d) => d.book === book).sort((a, b) => (KIND_GROUP[a.kind]?.order ?? 9) - (KIND_GROUP[b.kind]?.order ?? 9) || a.ord - b.ord), [docs, book]);
  const idx = siblings.findIndex((d) => d.id === id);
  const prev = siblings[idx - 1], next = siblings[idx + 1];
  const termCount = useMemo(() => (doc ? cards.filter((c) => norm(c.ch).includes(norm(doc.title).slice(0, 24))).length : 0), [cards, doc]);
  const checks = useMemo(() => (doc ? cards.filter((c) => c.type !== "Term" && (norm(c.ch).includes(norm(doc.title).slice(0, 24)) || norm(doc.title).includes(norm(c.ch).slice(0, 24)))).slice(0, 40) : []), [cards, doc]);
  const bookQs = useMemo(() => cards.filter((c) => c.type !== "Term").slice(0, 15), [cards]);
  const list = checks.length ? checks : bookQs;
  const chapter = useMemo(() => (doc ? docToChapter({ ...doc, ord: Math.max(idx, 0) }, { before: [{ t: "x", kind: "tools" }], after: [{ t: "x", kind: "done" }] }) : null), [doc, idx]);

  const askMentor = useCallback((text: string) => { window.dispatchEvent(new CustomEvent(LESSON_SELECTION_EVENT, { detail: text.slice(0, 600) })); window.dispatchEvent(new Event("iv:open-mentor")); }, []);
  const runInLab = (lang: string, code: string) => { setSeed({ lang, code, key: `${Date.now()}` }); window.dispatchEvent(new Event("iv:open-code")); };
  const finish = (goNext: boolean) => { void ivPost({ doc: { id, status: "done" } }); mark(id, "done"); if (goNext && next) router.push(linkOf(next.id)); };
  const grade = (c: Card, ok: boolean) => { setShown((s) => ({ ...s, [c.id]: true })); void ivPost({ attempt: { kind: "card", id: c.id, ok, detail: { q: c.front.slice(0, 200) } } }); };

  const renderX = (n: XNode) => {
    if (!doc) return null;
    if (n.kind === "md") return <IvMarkdown body={n.text ?? ""} onRun={runInLab} onAsk={askMentor} />;
    if (n.kind === "tools") return (
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2.5" role="group" aria-label="Practise this chapter">
        <span className="px-2 text-xs font-extrabold uppercase tracking-[.12em] text-[var(--st-accent)]">Practise this</span>
        <Link href={`/interview-cards?book=${encodeURIComponent(book)}`} className="pill-soft !h-8">Flashcards{termCount ? ` (${termCount})` : ""}</Link>
        <Link href={`/interview/tutor?track=${t.id}`} className="pill-soft !h-8">Mock interview</Link>
        <Link href="/interview/lab" className="pill-soft !h-8">Full code lab</Link>
      </div>
    );
    if (n.kind === "done") return (
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
        <button type="button" onClick={() => finish(false)} className="btn-main !h-11"><Check className="h-4 w-4" />{done.has(id) ? "Read" : "Mark as read"}</button>
        {next && <button type="button" onClick={() => finish(true)} className="btn-soft !h-11">Done, next: {next.title.slice(0, 28)}<ArrowRight className="h-4 w-4" /></button>}
      </div>
    );
    return null;
  };

  const questions = (
    <div className="space-y-2">
      {list.length === 0 ? <p className="p-2 text-sm text-[var(--text-secondary)]">No question cards exist for this book yet.</p> : <p className="px-1 text-xs font-semibold text-[var(--text-secondary)]">{checks.length ? "Questions from this chapter" : "No cards are tagged to this chapter, so these come from the whole book"}</p>}
      {list.map((c) => (
        <div key={c.id} className="rounded-xl border border-[var(--border)] p-3">
          <p className="text-sm font-bold text-[var(--text-primary)]">{c.front}</p>
          {shown[c.id] ? <div className="mt-2 rounded-lg bg-[var(--surface-secondary)] p-2.5 text-sm"><IvMarkdown body={c.back + (c.more ? `\n\n${c.more}` : "")} /></div>
            : <div className="mt-2 flex flex-wrap gap-2"><button type="button" onClick={() => grade(c, true)} className="pill-ink !h-8">I knew it</button><button type="button" onClick={() => grade(c, false)} className="pill-soft !h-8">Show answer</button></div>}
        </div>))}
      <Link href={`/interview/tutor?track=${t.id}`} className="btn-main !h-10 w-full justify-center text-sm">Start a mock interview on this track</Link>
    </div>
  );
  const btn = "grid h-8 w-8 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] aria-disabled:pointer-events-none aria-disabled:opacity-35";
  const nav = (
    <div className="relative mt-2 flex items-center gap-1.5">
      <Link href={prev ? linkOf(prev.id) : linkOf(id)} aria-disabled={!prev} aria-label={prev ? `Previous: ${prev.title}` : "No previous chapter"} className={btn}><ChevronLeft className="h-4 w-4" /></Link>
      <div className="min-w-0 flex-1" aria-label="Jump to another chapter">
        <CustomDropdown listWidth={440} value={id} onChange={(v) => router.push(linkOf(v))} options={siblings.map((d, i) => ({ label: `${i + 1}. ${d.title}`, value: d.id }))} />
      </div>
      <Link href={next ? linkOf(next.id) : linkOf(id)} aria-disabled={!next} aria-label={next ? `Next: ${next.title}` : "No next chapter"} className={btn}><ChevronRight className="h-4 w-4" /></Link>
    </div>
  );

  const header = (
    <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 pb-1 text-sm font-bold">
      <Link href={`/interview/read?track=${t.id}`} className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[var(--text-primary)]"><ChevronLeft className="h-4 w-4" aria-hidden />Library</Link>
      <span className="text-[var(--text-secondary)]">{t.title}</span>
      <span aria-hidden className="text-[var(--text-muted)]">/</span>
      <Link href={`/interview/read?book=${encodeURIComponent(book)}`} className="min-w-0 truncate text-[var(--text-secondary)] hover:underline">{doc?.book_title ?? book}</Link>
      {idx >= 0 && <span className="ml-auto rounded-full bg-[var(--surface)] px-3 py-1 font-num text-xs text-[var(--text-secondary)]">Lesson {idx + 1} of {siblings.length}</span>}
    </div>
  );
  if (!chapter) return <div className="skeleton-shimmer h-96 rounded-3xl" aria-hidden />;
  return (
    <div style={{ ["--lesson-chrome" as string]: "15.5rem" }}>
      <LessonRenderer chapter={chapter} href={linkOf(id)} backHref={`/interview/read?book=${encodeURIComponent(book)}`} header={header} tint={t.tint} nav={nav} renderX={renderX} dock={{ questions, count: list.length, code: <IvCodePanel seed={seed} />, className: `iv-tokens ${studioFonts}` }} />
    </div>
  );
}
