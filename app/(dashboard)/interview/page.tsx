"use client";

/**
 * Today, the Studio's command centre. One question answered first: what do I do in the next fifteen minutes?
 * Order of the page: the countdown ruler (how long you have), the one next action, today's three steps, your weak spots,
 * and on the right how ready each role is, the Mock Room and your stories. Every number is yours; nothing is invented.
 */
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Check, Mic, NotebookPen, BookOpenText, Dumbbell, Moon } from "lucide-react";
import { useIvLibrary } from "@/components/interview/use-iv-library";
import { TRACKS, bookIdOf, trackOf, chanceOf } from "@/lib/interview/tracks";
import { useIvDate, setIvDate, ivDateLabel } from "@/lib/interview/date";
import { DatePicker } from "@/components/ui/date-picker";
import { istDateStr } from "@/lib/time/ist";
import { accent, Bar, Chance } from "@/components/interview/studio-ui";
import { readiness, phaseFor } from "@/lib/interview/readiness";
import { EdHead, EdEyebrow } from "@/components/ui/editorial";

type Att = { item_kind: string; item_id: string; ok: boolean; created_at: string };
type Past = { at: string; track: string; n: number; avg: number; pass: number; secs: number };
type Kit = { intro?: Record<string, string>; stories?: { s: string; t: string; a: string; r: string }[]; day?: Record<string, boolean> };
const SR_KEY = "renyxera_interview_sr";
const readJson = <T,>(k: string, d: T): T => { try { return (JSON.parse(localStorage.getItem(k) ?? "null") as T) ?? d; } catch { return d; } };
const dueCards = () => { const sr = readJson<Record<string, { due: number }>>(SR_KEY, {}); const now = Date.now(); return Object.values(sr).filter((x) => x.due <= now).length; };
const lessonHref = (id: string) => `/interview/read?doc=${encodeURIComponent(id)}`;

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
  const { date, days } = useIvDate();
  const today = istDateStr();
  const phase = phaseFor(date && days != null && days >= 0 ? days : null);
  const doneN = chapters.filter((d) => done.has(d.id)).length;
  const lessonsPct = chapters.length ? (doneN / chapters.length) * 100 : 0;
  const drill = att.filter((a) => ["card", "mock", "lab"].includes(a.item_kind));
  const accuracy = drill.length ? (drill.filter((a) => a.ok).length / drill.length) * 100 : null;
  const { score, parts } = readiness({ lessonsPct, mockAvg: lastMock ? lastMock.avg : null, cardsDue: local.due, stories, intro: introDone, accuracy });
  const left = chapters.filter((d) => !done.has(d.id) && (!t || t.books.includes(d.book))).length;
  const study = days != null ? Math.max(1, days - 1) : 0, perDay = days != null && days > 0 ? Math.ceil(left / study) : 0;
  const hasDate = !!date && days != null && days >= 0;
  const stages = [
    { id: "learn", label: "Learn", icon: BookOpenText, href: "/interview/read", line: `${doneN} of ${chapters.length} lessons`, pct: lessonsPct, now: phase.id === "build" },
    { id: "drill", label: "Drill", icon: Dumbbell, href: "/interview/practise", line: local.due ? `${local.due} cards due` : accuracy == null ? "Not started" : `${Math.round(accuracy)}% right`, pct: accuracy ?? 0, now: phase.id === "practise" },
    { id: "mock", label: "Mock", icon: Mic, href: "/interview/tutor?mode=mock", line: lastMock ? `${lastMock.avg.toFixed(1)}/10 · ${local.past.length} rounds` : "No round yet", pct: lastMock ? lastMock.avg * 10 : 0, now: phase.id === "practise" || phase.id === "polish" },
    { id: "stories", label: "Stories", icon: NotebookPen, href: "/interview/kit", line: `${stories} of 4 · intro ${introDone ? "ready" : "open"}`, pct: Math.min(100, stories * 20 + (introDone ? 20 : 0)), now: phase.id === "polish" },
    { id: "night", label: "Last night", icon: Moon, href: "/interview/last-moments", line: "Revision pack", pct: 0, now: phase.id === "eve" || phase.id === "day" },
  ];

  return (
    <div className="ed space-y-0 pb-10">
      <EdHead meta={["Interview Studio", hasDate ? `Interview · ${ivDateLabel(date)}` : "No date set yet"]} line1="Crack it," line2={<><em>on time.</em></>} sub={phase.line} />

      {/* the clock: days, phase and pace */}
      <section id="date" aria-label={hasDate ? "Countdown" : "Interview date"} className="ed-grid c4">
        <div className="ed-cell !cursor-default !min-h-[170px]"><small>{hasDate ? "Days left" : "When is your interview?"}</small>
          {hasDate ? <div><div className="mid !text-[clamp(44px,5vw,84px)] font-num">{days}</div><p>{days === 0 ? "It is today" : days === 1 ? "The day before: revision only" : "full days to prepare"}</p></div>
            : <div><p className="!mt-0">{date && days != null && days < 0 ? "That date has passed. Pick the next one." : "Set the day and every screen paces itself to it."}</p></div>}
          <div className="max-w-[16rem]"><DatePicker value={date} onChange={setIvDate} min={today} placeholder={hasDate ? "Change the day" : "Pick the day"} /></div>
        </div>
        <div className="ed-cell !cursor-default !min-h-[170px]"><small>This week is</small><div><div className="mid">{phase.label}</div><p>{phase.line}</p></div></div>
        <div className="ed-cell !cursor-default !min-h-[170px]"><small>Lessons a day</small><div><div className="mid font-num">{hasDate && days! > 0 ? perDay : "–"}</div><p>{t ? `to finish ${t.title.replace(": start here", "")} on time` : "to finish on time"}</p></div></div>
        <div className="ed-cell !cursor-default !min-h-[170px]"><small>Mocks before then</small><div><div className="mid font-num">{hasDate && days! > 0 ? Math.max(1, Math.floor(study / 2)) : "–"}</div><p>{mockToday ? "One round done today" : "one every two days keeps you sharp"}</p></div></div>
      </section>

      {/* hub: the one next step beside readiness */}
      <section aria-label="Your next step" className="ed-hub" style={t ? accent(t.tint) : undefined}>
        <div className="ed-dark">
          <span className="lbl">{next ? `Your next step · ${next.doc.book_title}` : "Your next step"}</span>
          <h2>{next ? next.doc.title : ready ? "You have read every lesson." : "Finding your next step…"}</h2>
          {next && <p>{next.why}{next.doc.meta?.minutes ? ` About ${next.doc.meta.minutes} minutes.` : ""}</p>}
          <div className="ed-counts">
            <div><b className="font-num">{score}</b><small>Readiness / 100</small></div>
            <div><b className="font-num">{Math.round(lessonsPct)}%</b><small>Lessons read</small></div>
            <div><b className="font-num">{lastMock ? lastMock.avg.toFixed(1) : "–"}</b><small>Mock average</small></div>
            <div><b className="font-num">{local.due}</b><small>Cards due</small></div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {next ? <Link href={lessonHref(next.doc.id)} className="ed-btn">{progress.length ? "Continue" : "Start"}<ArrowRight className="h-4 w-4" aria-hidden /></Link>
              : <Link href="/interview/tutor?mode=mock" className="ed-btn">Go to the Mock Room<ArrowRight className="h-4 w-4" aria-hidden /></Link>}
            <Link href="/interview-cards" className="text-xs font-bold uppercase tracking-[.1em] underline underline-offset-4">Or a 5-minute drill</Link>
          </div>
        </div>
        <div className="ed-side">
          <Link href="/interview/tutor?mode=mock" className="ed-cell"><small>Mock Room</small><div><div className="mid">{lastMock ? `${lastMock.avg.toFixed(1)} / 10` : "Say it aloud."}</div><p>{lastMock ? `Last round: ${lastMock.n} answers, ${lastMock.pass} passed.` : "Technical, behavioural and HR rounds with a score for each answer."}</p></div><span className="tail">{lastMock ? "Another round" : "Start a round"}<ArrowRight className="h-4 w-4" aria-hidden /></span></Link>
          <Link href="/interview/playbook" className="ed-cell"><small>Playbook</small><div><div className="mid">Know the rounds.</div><p>What each round tests, how to answer, and word-for-word scripts for the tricky moments.</p></div><span className="tail">Open Playbook<ArrowRight className="h-4 w-4" aria-hidden /></span></Link>
        </div>
      </section>

      {/* the path */}
      <EdEyebrow a="01 · The path" b="Five stages, in order. Your week is highlighted." />
      <ol className="ed-grid c5 list-none p-0" aria-label="Preparation path">
        {stages.map((st, i) => (
          <li key={st.id} className="contents">
            <Link href={st.href} className="ed-cell !min-h-[190px]" data-now={st.now || undefined} aria-current={st.now ? "step" : undefined}>
              <div className="flex items-start justify-between gap-2"><small>{String(i + 1).padStart(2, "0")} · {st.label}</small><st.icon className="h-5 w-5 opacity-70" aria-hidden /></div>
              <div><div className="mid !text-[clamp(20px,1.7vw,28px)]">{st.line}</div>{st.id !== "night" && <div className="mt-3"><Bar pct={st.pct} label={`${st.label}: ${Math.round(st.pct)}%`} /></div>}</div>
              <span className="tail">{st.now ? "You are here" : "Open"}<ArrowRight className="h-4 w-4" aria-hidden /></span>
            </Link>
          </li>
        ))}
      </ol>

      {/* today's work, the weak spots and the scorecard */}
      <div className="grid grid-cols-[minmax(0,1fr)] xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="min-w-0 xl:border-r-2 xl:border-[var(--e-ink)]">
          <EdEyebrow a="02 · Today in three steps" b={`${steps.filter((s) => s.done).length} of 3 done`} />
          <ol>
            {steps.map((s, i) => (
              <li key={i} className="border-b border-[color-mix(in_srgb,var(--e-ink)_22%,transparent)]">
                <Link href={s.href} className="ivs-row flex items-center gap-4 px-1 py-4">
                  <span className="ivs-stamp" data-done={s.done}>{s.done ? <Check className="h-3.5 w-3.5" aria-label="Done" /> : i + 1}</span>
                  <span className={`min-w-0 flex-1 text-[16px] ${s.done ? "line-through opacity-50" : "font-bold"}`}>{s.label}</span>
                  {s.meta && <span className="font-num shrink-0 text-xs opacity-60">{s.meta}</span>}
                  <ArrowRight className="h-4 w-4 shrink-0 opacity-60" aria-hidden />
                </Link>
              </li>
            ))}
          </ol>
          <EdEyebrow a="03 · Where you slip" b={<Link href="/interview/progress">Open Review</Link>} />
          {weak.length === 0 ? <p className="py-5 text-sm opacity-70">Nothing yet. Flashcards, mock answers and code runs you get wrong collect here, weakest first.</p> : (
            <ul>{weak.map((w) => (
              <li key={w.book} className="border-b border-[color-mix(in_srgb,var(--e-ink)_22%,transparent)]" style={accent(trackOf(w.book).tint)}>
                <Link href={`/interview/read?book=${encodeURIComponent(w.book)}`} className="ivs-row grid grid-cols-[minmax(0,1fr)_6rem_3rem] items-center gap-4 px-1 py-3.5">
                  <span className="truncate text-[15px] font-bold">{w.title}</span><Bar pct={w.pct} label={`${w.title}: ${w.pct}% right`} /><span className="font-num text-right text-sm font-bold">{w.pct}%</span>
                </Link>
              </li>))}</ul>
          )}
        </div>
        <div className="min-w-0 xl:pl-0">
          <EdEyebrow a="04 · How your score is made" b={`${score} / 100`} />
          <ul className="px-0">{parts.map((p) => (
            <li key={p.key} className="border-b border-[color-mix(in_srgb,var(--e-ink)_22%,transparent)] py-3 xl:pl-6">
              <div className="flex items-baseline justify-between gap-3"><span className="text-sm font-bold">{p.label}</span><span className="ed-mono opacity-60">{p.weight}% of score</span></div>
              <div className="mt-1.5 flex items-center gap-3"><span className="flex-1"><Bar pct={p.value} label={`${p.label}: ${Math.round(p.value)}%`} /></span><span className="font-num w-10 text-right text-xs font-bold">{Math.round(p.value)}%</span></div>
              <p className="mt-1 text-xs opacity-60">{p.note}</p>
            </li>))}</ul>
          <EdEyebrow a="05 · Readiness by role" b="lessons read" />
          <ul className="pb-2">{roles.map(({ t: r, n, total, pct }) => (
            <li key={r.id} style={accent(r.tint)}>
              <Link href={`/interview/read?track=${r.id}`} className="ivs-row block py-2.5 xl:pl-6">
                <span className="flex items-baseline justify-between gap-3"><span className="truncate text-sm font-bold">{r.title}</span><span className="font-num shrink-0 text-xs opacity-60">{n}/{total}</span></span>
                <span className="mt-1.5 block"><Bar pct={pct} label={`${r.title}: ${pct}% read`} /></span>
              </Link>
            </li>))}</ul>
        </div>
      </div>
    </div>
  );
}
