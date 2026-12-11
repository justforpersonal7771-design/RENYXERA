"use client";

/** Interview home: what to do today (practise, test, fix, ask), where you stopped, and how each track is going. All numbers are yours. */
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Brain, Check, Mic, Wrench } from "lucide-react";
import { useIvLibrary } from "@/components/interview/use-iv-library";
import { TRACKS, bookIdOf } from "@/lib/interview/tracks";
import { InterviewDatePlan } from "@/components/interview/interview-date-plan";

type Att = { item_kind: string; item_id: string; ok: boolean; created_at: string };
const SR_KEY = "renyxera_interview_sr";
const dueCards = () => { try { const sr = JSON.parse(localStorage.getItem(SR_KEY) ?? "{}") as Record<string, { due: number }>; const now = Date.now(); return Object.values(sr).filter((x) => x.due <= now).length; } catch { return 0; } };

export default function InterviewHome() {
  const { ready, docs, done, progress } = useIvLibrary();
  const [att, setAtt] = useState<Att[]>([]);
  const [due, setDue] = useState(0);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the due-card count from this device after mount
    setDue(dueCards());
    void fetch("/api/interview/progress", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).then((d: { attempts: Att[] } | null) => setAtt(d?.attempts ?? []));
  }, []);

  const last = useMemo(() => [...progress].sort((a, b) => b.updated_at.localeCompare(a.updated_at))[0], [progress]);
  const lastDoc = docs.find((d) => d.id === last?.doc_id);
  const nextDoc = lastDoc && !done.has(lastDoc.id) ? lastDoc : docs.find((d) => !done.has(d.id) && d.kind === "chapter");
  const open = useMemo(() => { const m = new Map<string, { fails: number; last: string; ok: boolean }>(); for (const a of [...att].reverse()) { const k = a.item_kind + ":" + a.item_id; const e = m.get(k) ?? { fails: 0, last: a.created_at, ok: true }; if (!a.ok) e.fails++; e.ok = a.ok; m.set(k, e); } return [...m.values()].filter((e) => e.fails > 0 && !e.ok).length; }, [att]);
  const weak = useMemo(() => {
    const m = new Map<string, { n: number; f: number }>();
    for (const a of att) { if (a.item_kind !== "card" && a.item_kind !== "mock" && a.item_kind !== "lab") continue; const b = bookIdOf(a.item_id); const e = m.get(b) ?? { n: 0, f: 0 }; e.n++; if (!a.ok) e.f++; m.set(b, e); }
    return [...m.entries()].filter(([, e]) => e.f > 0).sort((a, b) => b[1].f / b[1].n - a[1].f / a[1].n).slice(0, 3).map(([b, e]) => ({ book: b, title: docs.find((d) => d.book === b)?.book_title ?? b, pct: Math.round((e.f / e.n) * 100) }));
  }, [att, docs]);
  const upNext = useMemo(() => docs.filter((d) => !done.has(d.id) && d.kind === "chapter" && d.id !== nextDoc?.id).slice(0, 4), [docs, done, nextDoc]);
  const mocks = useMemo(() => { const m = att.filter((a) => a.item_kind === "mock"); return { n: m.length, pct: m.length ? Math.round((m.filter((a) => a.ok).length / m.length) * 100) : 0 }; }, [att]);
  const total = docs.length, read = docs.filter((d) => done.has(d.id)).length;

  const tasks = [
    { done: read > 0 && !!nextDoc && done.has(nextDoc.id), label: nextDoc ? `Read: ${nextDoc.title}` : "Read your next lesson", href: nextDoc ? `/interview/read?doc=${encodeURIComponent(nextDoc.id)}` : "/interview/learn" },
    { done: due === 0, label: due ? `Review ${due} due flashcards` : "No flashcards due", href: "/interview-cards" },
    { done: mocks.n > 0, label: mocks.n ? "Do one more mock round" : "Take your first mock round", href: "/interview/tutor?mode=mock" },
  ];
  const skills = TRACKS.map((t) => { const ds = docs.filter((d) => t.books.includes(d.book)), n = ds.filter((d) => done.has(d.id)).length; return { t, n, total: ds.length, pct: ds.length ? Math.round((n / ds.length) * 100) : 0 }; });

  return (
    <div className="space-y-5">
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <section aria-label="Today" className="rounded-[2rem] bg-[var(--ink)] p-6 text-[var(--background)] sm:p-8">
          <p className="text-sm font-bold opacity-75">{read ? "Pick up where you stopped" : "Start here"}</p>
          <h1 className="mt-1 max-w-3xl font-display text-3xl font-extrabold leading-[1.08] sm:text-4xl">{nextDoc ? nextDoc.title : ready ? "You have read everything" : "Loading your plan…"}</h1>
          {nextDoc && <p className="mt-2 text-sm opacity-75">{nextDoc.book_title}{nextDoc.meta?.minutes ? ` · ${nextDoc.meta.minutes} min` : ""} · {read} of {total} lessons read</p>}
          <div className="mt-4 flex flex-wrap gap-3">
            {nextDoc && <Link href={`/interview/read?doc=${encodeURIComponent(nextDoc.id)}`} className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--background)] px-6 font-extrabold text-[var(--ink)]">{read ? "Continue" : "Start"}<ArrowRight className="h-4 w-4" aria-hidden /></Link>}
            <Link href="/interview/learn" className="inline-flex h-12 items-center rounded-full border border-white/30 px-5 font-bold">Browse the library</Link>
          </div>
          <h2 className="mt-7 text-xs font-extrabold uppercase tracking-[.14em] opacity-70">Today in three steps</h2>
          <ol className="mt-2 grid gap-2 md:grid-cols-3">
            {tasks.map((k, i) => (
              <li key={i}><Link href={k.href} className="flex h-full items-start gap-3 rounded-2xl bg-white/10 p-3.5 text-sm font-bold">
                <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${k.done ? "bg-emerald-400 text-slate-900" : "border border-white/40"}`}>{k.done ? <Check className="h-3.5 w-3.5" aria-hidden /> : <span className="font-num text-xs">{i + 1}</span>}</span>
                <span className="min-w-0">{k.label}</span></Link></li>
            ))}
          </ol>
        </section>
        <div className="space-y-5">
          {ready && <InterviewDatePlan chaptersLeft={docs.filter((d) => d.kind === "chapter" && !done.has(d.id)).length} due={due} />}
          <section className="card-pastel p-5" data-tint="mint" aria-label="Mock Room">
            <p className="flex items-center gap-2 font-display text-lg font-extrabold text-[var(--text-primary)]"><Mic className="h-5 w-5" aria-hidden />Mock Room</p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">{mocks.n ? `${mocks.n} answers scored, ${mocks.pct}% passed.` : "Technical, behavioural and HR rounds. Each answer is scored."}</p>
            <Link href="/interview/tutor?mode=mock" className="btn-main mt-3 !h-10 text-sm">{mocks.n ? "Another round" : "Start a round"}<ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </section>
        </div>
      </div>

      <section aria-label="Readiness by role" className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2"><h2 className="font-display text-xl font-extrabold text-[var(--text-primary)]">Readiness by role</h2><Link href="/interview/learn" className="text-sm font-bold text-[var(--text-secondary)] underline">Open the library</Link></div>
        <ul className="mt-4 grid gap-x-8 gap-y-4 md:grid-cols-2 xl:grid-cols-3">
          {skills.map(({ t, n, total: tt, pct }) => (
            <li key={t.id}>
              <Link href={`/interview/read?track=${t.id}`} className="block">
                <span className="flex items-baseline justify-between gap-2"><span className="font-bold text-[var(--text-primary)]">{t.title}</span><span className="font-num text-sm font-bold text-[var(--text-secondary)]">{pct}%</span></span>
                <span className="mt-1.5 block h-2.5 overflow-hidden rounded-full bg-[var(--surface-secondary)]"><span className="block h-full rounded-full" style={{ width: `${pct}%`, background: `var(--tint-${t.tint}-ink)` }} /></span>
                <span className="mt-1 block text-xs text-[var(--text-secondary)]">{n} of {tt} lessons · {t.blurb}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="card-pastel p-5" data-tint="lilac" aria-label="Flashcards">
          <p className="flex items-center gap-2 font-display text-lg font-extrabold text-[var(--text-primary)]"><Brain className="h-5 w-5" aria-hidden />Drill</p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">{due ? `${due} flashcards are due.` : "Flashcards, a code lab and SQL exercises."}</p>
          <div className="mt-3 flex flex-wrap gap-2"><Link href="/interview-cards" className="pill-ink !h-9">Flashcards</Link><Link href="/interview/lab" className="pill-soft !h-9">Code lab</Link><Link href="/interview/sql" className="pill-soft !h-9">SQL</Link></div>
        </section>
        <section className="card-pastel p-5" data-tint="peach" aria-label="Review">
          <p className="flex items-center gap-2 font-display text-lg font-extrabold text-[var(--text-primary)]"><Wrench className="h-5 w-5" aria-hidden />Review</p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">{open ? `${open} items still failing.` : "Nothing failing yet."}</p>
          {weak.length > 0 && <ul className="mt-2 space-y-1">{weak.map((w) => <li key={w.book}><Link href={`/interview/read?book=${encodeURIComponent(w.book)}`} className="flex items-center justify-between rounded-xl bg-[var(--surface)] px-3 py-1.5 text-sm"><span className="truncate font-semibold">{w.title}</span><span className="font-num text-xs text-[var(--text-secondary)]">{w.pct}% missed</span></Link></li>)}</ul>}
          <div className="mt-3 flex flex-wrap gap-2"><Link href="/interview/progress" className="pill-ink !h-9">Fix list</Link><Link href="/interview/notes" className="pill-soft !h-9">Notebook</Link></div>
        </section>
      </div>
    </div>
  );
}
