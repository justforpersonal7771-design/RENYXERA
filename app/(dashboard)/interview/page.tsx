"use client";

/**
 * Today, the Studio's command centre. One question answered first: what do I do in the next fifteen minutes?
 * Order of the page: the countdown ruler (how long you have), the one next action, today's three steps, your weak spots,
 * and on the right how ready each role is, the Mock Room and your stories. Every number is yours; nothing is invented.
 */
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Check, Mic, NotebookPen } from "lucide-react";
import { useIvLibrary } from "@/components/interview/use-iv-library";
import { TRACKS, bookIdOf, trackOf, chanceOf } from "@/lib/interview/tracks";
import { useIvDate, setIvDate, ivDateLabel } from "@/lib/interview/date";
import { DatePicker } from "@/components/ui/date-picker";
import { istDateStr } from "@/lib/time/ist";
import { accent, Bar, Chance, SheetHead } from "@/components/interview/studio-ui";

type Att = { item_kind: string; item_id: string; ok: boolean; created_at: string };
type Past = { at: string; track: string; n: number; avg: number; pass: number; secs: number };
type Kit = { intro?: Record<string, string>; stories?: { s: string; t: string; a: string; r: string }[]; day?: Record<string, boolean> };
const SR_KEY = "renyxera_interview_sr";
const readJson = <T,>(k: string, d: T): T => { try { return (JSON.parse(localStorage.getItem(k) ?? "null") as T) ?? d; } catch { return d; } };
const dueCards = () => { const sr = readJson<Record<string, { due: number }>>(SR_KEY, {}); const now = Date.now(); return Object.values(sr).filter((x) => x.due <= now).length; };
const lessonHref = (id: string) => `/interview/read?doc=${encodeURIComponent(id)}`;

function Ruler({ chaptersLeft, scope }: { chaptersLeft: number; scope: string }) {
  const { date, days } = useIvDate();
  const today = istDateStr();
  if (!date || days == null || days < 0) return (
    <section id="date" aria-label="Interview date" className="ivs-sheet flex flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4">
      <div className="min-w-[min(100%,15rem)] flex-1">
        <h1 className="text-[22px] font-semibold leading-tight tracking-[-0.015em]">{date && days != null && days < 0 ? "That interview date has passed." : "When is your interview?"}</h1>
        <p className="mt-0.5 text-sm text-[var(--iv-ink-2)]">Set the day and every screen paces itself to it: lessons a day, mocks before then, and Last night mode on the eve.</p>
      </div>
      <div className="w-full sm:w-56"><DatePicker value={date} onChange={setIvDate} min={today} placeholder="Pick the day" /></div>
    </section>
  );
  const study = Math.max(1, days - 1), perDay = days > 0 ? Math.ceil(chaptersLeft / study) : 0, ticks = Math.min(days, 41);
  return (
    <section id="date" aria-label="Countdown" className="ivs-sheet px-5 py-4">
      <div className="flex flex-wrap items-end gap-x-8 gap-y-3">
        <div>
          <p className="ivs-label">Interview · {ivDateLabel(date)}</p>
          <h1 className="mt-0.5 flex items-baseline gap-2"><span className="iv-num text-[40px] font-semibold leading-none">{days}</span><span className="text-lg font-medium text-[var(--iv-ink-2)]">{days === 0 ? "It is today" : days === 1 ? "day left" : "days left"}</span></h1>
        </div>
        {days > 0 && <dl className="flex gap-6 text-sm">
          <div><dt className="ivs-label">Lessons a day{scope ? ` · ${scope}` : ""}</dt><dd className="iv-num text-lg font-semibold">{perDay}</dd></div>
          <div><dt className="ivs-label">Mocks before then</dt><dd className="iv-num text-lg font-semibold">{Math.max(1, Math.floor(study / 2))}</dd></div>
        </dl>}
        <div className="ml-auto w-44"><DatePicker value={date} onChange={setIvDate} min={today} placeholder="Change the day" /></div>
      </div>
      {days > 0 && (
        <div className="mt-4">
          <div className="ivs-ruler" aria-hidden>{Array.from({ length: ticks + 1 }, (_, i) => <span key={i} className="ivs-tick" data-on={i === 0 ? "today" : i === ticks ? "day" : undefined} />)}</div>
          <div className="mt-1.5 flex justify-between gap-3 text-xs text-[var(--iv-ink-3)]"><span>Today</span>{days > 41 && <span>showing the last 6 weeks</span>}<span>The day before is for revision only</span></div>
        </div>
      )}
      {days === 0 && <p className="mt-2 text-sm text-[var(--iv-ink-2)]">No new topics today. Open <Link href="/interview/last-moments" className="font-semibold underline">Last night</Link>, say your intro aloud once, and go.</p>}
    </section>
  );
}

export default function TodayPage() {
  const { ready, docs, done, progress } = useIvLibrary();
  const [att, setAtt] = useState<Att[]>([]);
  const [local, setLocal] = useState<{ due: number; past: Past[]; kit: Kit }>({ due: 0, past: [], kit: {} });
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads this device's flashcards, mock history and kit after mount
    setLocal({ due: dueCards(), past: readJson<Past[]>("renyxera_iv_mock_history", []), kit: readJson<Kit>("renyxera_iv_kit", {}) });
    void fetch("/api/interview/progress", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).then((d: { attempts: Att[] } | null) => setAtt(d?.attempts ?? []));
  }, []);

  const chapters = useMemo(() => docs.filter((d) => d.kind === "chapter"), [docs]);
  const last = useMemo(() => [...progress].sort((a, b) => b.updated_at.localeCompare(a.updated_at))[0], [progress]);
  const lastDoc = docs.find((d) => d.id === last?.doc_id);
  const next = useMemo(() => {
    if (lastDoc && !done.has(lastDoc.id)) return { doc: lastDoc, why: "You stopped here last time." };
    const pool = chapters.filter((d) => !done.has(d.id) && (!lastDoc || d.book === lastDoc.book));
    const best = [...(pool.length ? pool : chapters.filter((d) => !done.has(d.id)))].sort((a, b) => chanceOf(b) - chanceOf(a) || a.ord - b.ord)[0];
    return best ? { doc: best, why: chanceOf(best) === 3 ? "Asked very often, and you have not read it yet." : "The next unread lesson in your book." } : null;
  }, [chapters, done, lastDoc]);
  const openFails = useMemo(() => { const m = new Map<string, { fails: number; ok: boolean }>(); for (const a of [...att].reverse()) { const k = a.item_kind + ":" + a.item_id; const e = m.get(k) ?? { fails: 0, ok: true }; if (!a.ok) e.fails++; e.ok = a.ok; m.set(k, e); } return [...m.values()].filter((e) => e.fails > 0 && !e.ok).length; }, [att]);
  const weak = useMemo(() => {
    const m = new Map<string, { n: number; f: number }>();
    for (const a of att) { if (!["card", "mock", "lab"].includes(a.item_kind)) continue; const b = bookIdOf(a.item_id); const e = m.get(b) ?? { n: 0, f: 0 }; e.n++; if (!a.ok) e.f++; m.set(b, e); }
    return [...m.entries()].filter(([, e]) => e.f > 0).sort((a, b) => b[1].f / b[1].n - a[1].f / a[1].n).slice(0, 4).map(([b, e]) => ({ book: b, title: docs.find((d) => d.book === b)?.book_title ?? b, pct: Math.round((1 - e.f / e.n) * 100) }));
  }, [att, docs]);
  const roles = useMemo(() => TRACKS.map((t) => { const ds = chapters.filter((d) => t.books.includes(d.book)); const n = ds.filter((d) => done.has(d.id)).length; return { t, n, total: ds.length, pct: ds.length ? Math.round((n / ds.length) * 100) : 0 }; }).filter((r) => r.total > 0), [chapters, done]);
  const mockToday = local.past.some((p) => istDateStr(new Date(p.at)) === istDateStr());
  const stories = (local.kit.stories ?? []).filter((s) => s.s && s.a && s.r).length;
  const introDone = Object.values(local.kit.intro ?? {}).filter((v) => v?.trim()).length >= 3;
  const lastMock = local.past[0];

  const steps = [
    { done: !!next && done.has(next.doc.id), label: next ? `Read: ${next.doc.title}` : "Read your next lesson", meta: next?.doc.meta?.minutes ? `${next.doc.meta.minutes} min` : "", href: next ? lessonHref(next.doc.id) : "/interview/read" },
    { done: local.due === 0, label: local.due ? `Clear ${Math.min(local.due, 20)} due flashcards` : "No flashcards due today", meta: local.due ? `${Math.max(3, Math.round(Math.min(local.due, 20) * 0.4))} min` : "", href: "/interview-cards" },
    { done: mockToday, label: mockToday ? "Mock round done today" : "Answer one mock round", meta: "10 min", href: "/interview/tutor?mode=mock" },
  ];
  const t = next ? trackOf(next.doc.book) : null;

  return (
    <div className="space-y-3">
      <Ruler chaptersLeft={chapters.filter((d) => !done.has(d.id) && (!t || t.books.includes(d.book))).length} scope={t ? t.title.replace(": start here", "") : ""} />

      <section aria-label="Readiness at a glance" className="ivs-sheet grid grid-cols-2 divide-x-2 divide-[var(--iv-ink)] sm:grid-cols-4">
        {[
          { l: "Lessons read", v: chapters.length ? `${Math.round((chapters.filter((d) => done.has(d.id)).length / chapters.length) * 100)}%` : "–", n: `${chapters.filter((d) => done.has(d.id)).length} of ${chapters.length}` },
          { l: "Mock average", v: lastMock ? `${lastMock.avg.toFixed(1)}/10` : "–", n: lastMock ? `${local.past.length} rounds` : "No round yet" },
          { l: "Cards due", v: String(local.due), n: local.due ? "spaced for you" : "all clear" },
          { l: "Stories ready", v: `${stories}/4`, n: introDone ? "intro written" : "intro not written" },
        ].map((x) => (
          <div key={x.l} className="px-5 py-4">
            <p className="ivs-label">{x.l}</p>
            <p className="iv-num mt-1 text-[34px] font-black leading-none tracking-[-0.04em] text-[var(--iv-ready)]">{x.v}</p>
            <p className="mt-1 text-xs text-[var(--iv-ink-3)]">{x.n}</p>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-3 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-3">
          <section aria-label="Your next step" className="ivs-sheet relative overflow-hidden px-5 py-5 sm:px-7 sm:py-6" style={t ? accent(t.tint) : undefined}>
            <span aria-hidden className="absolute inset-y-0 left-0 w-[3px] bg-[var(--track-accent,var(--iv-ink))]" />
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1"><p className="ivs-label">Your next step</p>{next && <Chance level={chanceOf(next.doc)} />}{next && <span className="ivs-label">{next.doc.book_title}</span>}</div>
            <h2 className="mt-2 max-w-4xl text-[26px] font-semibold leading-[1.18] tracking-[-0.018em] sm:text-[31px]">{next ? next.doc.title : ready ? "You have read every lesson." : "Finding your next step…"}</h2>
            {next && <p className="mt-1.5 text-[15px] text-[var(--iv-ink-2)]">{next.why}</p>}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {next ? <Link href={lessonHref(next.doc.id)} className="btn-main !h-11 !px-5">{progress.length ? "Continue" : "Start"}{next.doc.meta?.minutes ? ` · ${next.doc.meta.minutes} min` : ""}<ArrowRight className="h-4 w-4" aria-hidden /></Link>
                : <Link href="/interview/tutor?mode=mock" className="btn-main !h-11 !px-5">Go to the Mock Room<ArrowRight className="h-4 w-4" aria-hidden /></Link>}
              <Link href="/interview-cards" className="pill-soft !h-11">Or a 5-minute drill</Link>
            </div>
          </section>

          <section aria-label="Today's plan" className="ivs-sheet">
            <SheetHead title="Today in three steps" meta={`${steps.filter((s) => s.done).length} of 3 done`} />
            <ol>
              {steps.map((s, i) => (
                <li key={i} className="border-t border-[var(--iv-rule)]">
                  <Link href={s.href} className="ivs-row flex items-center gap-4 px-5 py-3.5">
                    <span className="ivs-stamp" data-done={s.done}>{s.done ? <Check className="h-3.5 w-3.5" aria-label="Done" /> : i + 1}</span>
                    <span className={`min-w-0 flex-1 truncate text-[15px] ${s.done ? "text-[var(--iv-ink-3)] line-through decoration-[var(--iv-rule-strong)]" : "font-medium"}`}>{s.label}</span>
                    {s.meta && <span className="iv-num shrink-0 text-xs text-[var(--iv-ink-3)]">{s.meta}</span>}
                    <ArrowRight className="h-4 w-4 shrink-0 text-[var(--iv-ink-3)]" aria-hidden />
                  </Link>
                </li>
              ))}
            </ol>
          </section>

          <section aria-label="Weak spots" className="ivs-sheet">
            <SheetHead title="Where you slip" meta={openFails ? `${openFails} answers still wrong · % answered right` : undefined} action={<Link href="/interview/progress" className="text-sm font-medium underline underline-offset-4">Open Review</Link>} />
            {weak.length === 0 ? <p className="border-t border-[var(--iv-rule)] px-5 py-4 text-sm text-[var(--iv-ink-2)]">Nothing yet. Flashcards, mock answers and code runs you get wrong collect here, weakest first.</p> : (
              <ul>{weak.map((w) => (
                <li key={w.book} className="border-t border-[var(--iv-rule)]" style={accent(trackOf(w.book).tint)}>
                  <Link href={`/interview/read?book=${encodeURIComponent(w.book)}`} className="ivs-row grid grid-cols-[minmax(0,1fr)_6rem_3rem] items-center gap-4 px-5 py-3">
                    <span className="truncate text-[15px] font-medium">{w.title}</span><Bar pct={w.pct} label={`${w.title}: ${w.pct}% right`} /><span className="iv-num text-right text-sm text-[var(--iv-ink-2)]">{w.pct}%</span>
                  </Link>
                </li>))}</ul>
            )}
          </section>
        </div>

        <div className="min-w-0 space-y-3">
          <section aria-label="Readiness by role" className="ivs-sheet">
            <SheetHead title="Readiness by role" meta="lessons read" />
            <ul className="pb-2">{roles.map(({ t: r, n, total, pct }) => (
              <li key={r.id} style={accent(r.tint)}>
                <Link href={`/interview/read?track=${r.id}`} className="ivs-row block px-5 py-2.5">
                  <span className="flex items-baseline justify-between gap-3"><span className="truncate text-sm font-medium">{r.title}</span><span className="iv-num shrink-0 text-xs text-[var(--iv-ink-3)]">{n}/{total}</span></span>
                  <span className="mt-1.5 block"><Bar pct={pct} label={`${r.title}: ${pct}% read`} /></span>
                </Link>
              </li>))}</ul>
          </section>

          <section aria-label="Mock Room" className="ivs-sheet px-5 py-4">
            <div className="flex items-center gap-2"><Mic className="h-4 w-4" aria-hidden /><h2 className="ivs-h !text-[17px]">Mock Room</h2></div>
            {lastMock ? <p className="mt-1 text-sm text-[var(--iv-ink-2)]">Last round: <span className="iv-num font-semibold text-[var(--iv-ink)]">{lastMock.avg.toFixed(1)}/10</span> over {lastMock.n} answers, {lastMock.pass} passed.</p>
              : <p className="mt-1 text-sm text-[var(--iv-ink-2)]">Technical, behavioural and HR rounds. Type what you would say; each answer gets a score and the points you missed.</p>}
            <Link href="/interview/tutor?mode=mock" className="pill-ink mt-3 !h-10">{lastMock ? "Another round" : "Start a round"}<ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </section>

          <section aria-label="Stories" className="ivs-sheet px-5 py-4">
            <div className="flex items-center gap-2"><NotebookPen className="h-4 w-4" aria-hidden /><h2 className="ivs-h !text-[17px]">Stories</h2></div>
            <ul className="mt-2 space-y-1.5 text-sm">
              <li className="flex items-center justify-between gap-3"><span className="text-[var(--iv-ink-2)]">Introduce yourself</span><span className="font-medium">{introDone ? "Ready" : "Not written"}</span></li>
              <li className="flex items-center justify-between gap-3"><span className="text-[var(--iv-ink-2)]">STAR stories</span><span className="iv-num font-medium">{stories} of 4</span></li>
            </ul>
            <Link href="/interview/kit" className="pill-soft mt-3 !h-10">Open Stories<ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </section>
        </div>
      </div>
    </div>
  );
}
