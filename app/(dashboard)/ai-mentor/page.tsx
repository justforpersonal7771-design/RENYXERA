"use client";
import { PlanUpsellCard } from "@/components/ui/premium-card";
import { EdHead } from "@/components/ui/editorial";
import { StudyStripMini } from "@/components/study/study-loop";
import { istHour } from "@/lib/time/ist";

/**
 * AI Mentor home (R21): what the Mentor knows, today's plan, the next best actions, and a quick-ask box for small questions.
 * Long conversations and the heavy requests (plan, test review, quiz, guided steps, weekly review) open the dedicated chat screen.
 * Everything here that can be computed without AI is rule-based and free. Readiness, mastery, patterns and the timeline live in Analytics > Coach insights.
 */
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { openUpgrade } from "@/store/use-upgrade-modal-store";
import { useRouter } from "next/navigation";
import { BookOpen, CalendarPlus, Loader2, Plus, Send, Leaf as Sparkles, Target, Trash2, X, Zap } from "lucide-react";
import { useEntitlements } from "@/lib/billing/use-entitlements";
import { AI_DAILY } from "@/lib/billing/plans";
import { CardView, Voice, clean, useMentorChat } from "@/components/mentor/use-mentor-chat";
import { HUB_NAME } from "@/lib/mentor/brand";
import { RevisionStrip } from "@/components/desk/revision-due-card";
import { MentorNote, useMentorData } from "@/components/mentor/use-mentor-data";
import { CheckInPanel, FocusTimer, GoalsPanel, NoticedPanel, RoadmapPanel } from "@/components/mentor/mentor-extras";
import { AiPracticePanel } from "@/components/mentor/ai-practice";
import { MentorRich } from "@/components/mentor/mentor-rich";
import { CoachInsights } from "@/components/analytics/coach-insights";

const uid = () => Math.random().toString(36).slice(2, 10);

export default function AIMentorPage() {
  const router = useRouter();
  const d = useMentorData();
  const c = useMentorChat(d.brief);
  const { tier, loading: tierLoading } = useEntitlements();
  const [note, setNote] = useState("");
  const [quick, setQuick] = useState("");

  // The hour is read after mount: the server runs in UTC, so reading it while rendering gave a different greeting than the browser (hydration error).
  const [hour, setHour] = useState<number | null>(null);
  useEffect(() => { setHour(istHour()); }, []);
  const greet = hour === null ? "Hello" : hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const noData = d.ready && d.subjects.every((s) => s.attempted === 0);
  const locked = !tierLoading && tier === "free";

  // One decision for today, rule-based: the first thing that applies.
  const focus = useMemo(() => {
    if (!d.ready) return null;
    if (noData) return { line: "I do not have enough of your answers yet. A short test gives me something to work with.", cta: "Find my level", href: "/setup" };
    if (d.readiness?.burnoutRisk === "High") return { line: "Your recent load looks heavy. Take a lighter day: revise a few old mistakes, then rest.", cta: "Light revision", href: "/revision" };
    if (d.open.length > 0) return { line: `You have ${d.open.length} open mistakes. Clearing a few today is the quickest gain.`, cta: "Revise mistakes", href: "/revision" };
    const w = d.weakTopics[0];
    if (w) return { line: `${w.topic} is your weakest topic right now (score ${w.score}).`, cta: "Practise it", href: "/setup" };
    return { line: "Keep your streak going with a short practice set.", cta: "Start practice", href: "/setup" };
  }, [d.ready, d.open.length, d.weakTopics, d.readiness, noData]);

  const actions = useMemo(() => {
    const a: { t: string; s: string; href?: string; chat?: string; icon: typeof Zap }[] = [];
    if (d.open.length) a.push({ t: `Revise ${Math.min(d.open.length, 10)} mistakes`, s: "Spaced repetition on what you missed", href: "/revision", icon: Zap });
    if (d.weakTopics[0]) a.push({ t: `Drill ${d.weakTopics[0].topic}`, s: `Mastery score ${d.weakTopics[0].score}`, href: "/setup", icon: Target });
    if (d.sessions.length === 0) a.push({ t: "Take a first test", s: "So the Mentor knows your level", href: "/setup", icon: Sparkles });
    else a.push({ t: "Take the next mock", s: "A full paper under exam conditions", href: "/mocks", icon: Sparkles });
    if (d.events.filter((e) => e.date >= d.today).length === 0) a.push({ t: "Plan my week", s: "Nothing is on your calendar", chat: "Plan", icon: CalendarPlus });
    a.push({ t: "Read the lesson", s: d.weakTopics[0] ? d.weakTopics[0].topic : "Study materials", href: "/study", icon: BookOpen });
    return a.slice(0, 5);
  }, [d.open.length, d.weakTopics, d.sessions.length, d.events, d.today]);

  const addNote = () => { const t = note.trim(); if (!t) return; void d.saveNotes([...d.notes, { id: uid(), text: t.slice(0, 200), at: new Date().toISOString() }].slice(-20)); setNote(""); };
  const openChat = (mode?: string) => router.push(mode ? `/ai-mentor/chat?mode=${mode}&auto=1` : "/ai-mentor/chat");
  const askQuick = () => { const t = quick; setQuick(""); void c.send(t, "Ask", "Concise"); };
  const last = [...c.msgs].reverse().find((m) => m.role === "model");
  const lastUser = [...c.msgs].reverse().find((m) => m.role === "user");
  const quickChips = noData ? ["How should I start?"] : ["What should I study today?", "Why do I keep missing questions?"];

  return (
    <div className="space-y-0 pb-6">
      <EdHead compact meta={["AI desk", "Your tutor, on call"]} line1="Ask once," line2={<>know <em>exactly.</em></>} />
      <StudyStripMini />
      <PlanUpsellCard />
      <RevisionStrip />
      <div className="ed">
      <section className="ed-hub" aria-label="Your Mentor">
        <div className="ed-dark">
          <span className="lbl">{HUB_NAME}</span>
          <h2>{greet}{d.firstName ? `, ${d.firstName}` : ""}.</h2>
          <p>{d.daysToExam != null && d.daysToExam >= 0 ? `${d.daysToExam} days to GATE ${d.targetYear ?? ""}. ` : ""}{focus ? focus.line : "Getting to know your progress..."}</p>
          <div className="ed-counts" aria-label="What the Mentor sees">
            <div><b>{d.daysToExam != null && d.daysToExam >= 0 ? d.daysToExam : "·"}</b><small>days to GATE</small></div>
            <div><b>{d.open.length}</b><small>open mistakes</small></div>
            <div><b>{d.sessions.length}</b><small>tests taken</small></div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {focus && <Link href={focus.href} className="ed-btn" data-cur><span>{focus.cta}</span><span aria-hidden>→</span></Link>}
            <Link href="/ai-mentor/chat" className="ed-btn !bg-transparent !text-[var(--e-bg)] border border-[color-mix(in_srgb,var(--e-bg)_50%,transparent)]" data-cur><span>Open chat</span></Link>
          </div>
        </div>
        <section className="ed-ask border-l border-[var(--e-ink)] p-6 sm:p-8" aria-label="Quick ask">
          <span className="ed-mono opacity-60">Quick question</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-none tracking-[-0.045em]">Ask in a line.</h2>
          <p className="mt-2 text-sm opacity-70">Short answers right here. Plans, test reviews, quizzes and longer chats open the full chat. {locked ? <>Chat is part of Rank ({AI_DAILY.plus} a day) and Topper ({AI_DAILY.pro}); Free gets a few starter requests. <button type="button" onClick={() => openUpgrade("Rank and Topper plans")} className="cursor-pointer font-bold underline">See plans</button></> : `${AI_DAILY[tier]} chat requests a day on your plan.`}</p>
          <form className="mt-4 flex" onSubmit={(e) => { e.preventDefault(); askQuick(); }}>
            <input value={quick} onChange={(e) => setQuick(e.target.value)} maxLength={300} placeholder="Ask in a line" aria-label="Ask your Mentor a quick question" className="ed-search search-bare" />
            <button type="submit" disabled={c.busy || !quick.trim()} className="ed-btn green !h-[52px] !px-5 disabled:opacity-50" aria-label="Send"><Send className="h-4 w-4" /></button>
          </form>
          <div className="ed-chips">
            {quickChips.map((q) => <button key={q} type="button" onClick={() => void c.send(q, "Ask", "Concise")} className="ed-chip">{q}</button>)}
          </div>
          {(c.busy || last) && (
            <div className="mt-5 space-y-2 border border-[var(--e-ink)] p-4 text-sm">
              {lastUser && <p className="ed-mono opacity-60">You asked: {clean(lastUser.text).slice(0, 120)}</p>}
              {c.busy ? <p className="flex items-center gap-2 opacity-70"><Loader2 className="h-4 w-4 animate-spin" /> Thinking about your data...</p> : last && (
                <>
                  <MentorRich text={last.text} className="text-[var(--text-primary)]" />
                  {last.warn && <p className="border border-[var(--e-ink)] px-2 py-1 text-xs">Check these numbers before relying on them: {last.warn.join(", ")}. They are not in your data.</p>}
                  {last.cards?.map((cd, i) => <CardView key={i} c={cd} added={c.added} onAdd={(it, k) => c.addPlanItem(it, `${last.id}-${k}`)} idKey={last.id} go={(h) => router.push(h)} />)}
                </>
              )}
            </div>
          )}
          <p className="ed-mono mt-5 opacity-60">Bigger requests open the full chat</p>
          <div className="ed-chips">
            {[["Plan", "Plan my week"], ["Review", "Review my last test"], ["Quiz", "Quiz me"], ["Socratic", "Guide me step by step"], ["Weekly", "Weekly review"]].map(([m, l]) => (
              <button key={m} type="button" onClick={() => openChat(m)} className="ed-chip">{l}</button>
            ))}
          </div>
        </section>
      </section>

      <div className="ed-eyebrow"><span>(01) Next best actions</span><Link href="/analytics">Open your analytics</Link></div>
      <section className="ed-grid c5" aria-label="Next best actions">
        {actions.map((a, i) => (
          <button key={a.t} type="button" data-cur onClick={() => (a.href ? router.push(a.href) : openChat(a.chat))} className="ed-cell !min-h-[190px]">
            <small>{String(i + 1).padStart(2, "0")}</small>
            <div><div className="mid !text-[clamp(20px,1.7vw,28px)]">{a.t}</div><p>{a.s}</p></div>
            <span className="tail"><a.icon className="h-4 w-4" aria-hidden /> Go →</span>
          </button>
        ))}
      </section>

      <div className="ed-eyebrow"><span>(02) Today&apos;s plan</span><Link href="/calendar">Open calendar</Link></div>
      <section aria-label="Today's plan" className="border-b border-[var(--e-ink)]">
        {d.suggestions.length === 0 ? <p className="py-5 text-sm opacity-70">{noData ? "Take a test and I will build your plan." : "Nothing new to suggest. Your calendar already covers your weak topics."}</p> : (
          <ul className="m-0 list-none p-0">
            {d.suggestions.slice(0, 3).map((s, i) => (
              <li key={s.id} className="ed-row !cursor-default">
                <span className="ed-row-n font-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0 flex-1"><span className="block truncate font-display text-lg font-extrabold tracking-[-0.02em]">{s.title}</span><span className="block truncate text-xs opacity-70">{s.reason}</span></span>
                <button type="button" disabled={c.added.has(s.id)} onClick={() => c.addPlanItem({ title: s.title, reason: s.reason, subject: s.subject, topic: s.topic, studyType: s.studyType }, s.id)} className="ed-chips !mt-0 disabled:opacity-60"><span className="ed-chip">{c.added.has(s.id) ? "Added" : "Add"}</span></button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="ed-eyebrow"><span>(03) What I know, and your practice</span><span>Free</span></div>
      <div className="ed-legacy mt-5 grid grid-cols-[minmax(0,1fr)] gap-5 lg:block lg:columns-2 lg:gap-5">
        <div className="contents lg:[&>section]:mb-5 lg:[&>section]:break-inside-avoid">
          <AiPracticePanel topics={d.weakTopics.map((t) => ({ topic: t.topic, subject: t.subject }))} subjects={d.subjects.map((s) => s.subject)} />
          <RoadmapPanel daysToExam={d.daysToExam} goals={d.goals} />

        </div>

        <div className="contents lg:[&>section]:mb-5 lg:[&>section]:break-inside-avoid">
          <section className="card-pastel p-5" data-tint="mint" aria-label="What I know about you">
            <h2 className="font-display text-lg font-extrabold text-[var(--text-primary)]">What I know about you</h2>
            <ul className="mt-2 space-y-1 text-sm text-[var(--text-secondary)]">
              <li>Target: GATE {d.targetYear ?? "not set"}{d.daysToExam != null ? `, ${d.daysToExam} days to go` : ""}</li>
              {d.weakTopics.length > 0 && <li>Weakest: {d.weakTopics.slice(0, 3).map((t) => t.topic).join(", ")}</li>}
              <li>{d.open.length} open mistakes, {d.sessions.length} tests taken</li>
              {d.readiness && !noData && <li>Readiness estimate: about {Math.round(d.readiness.expectedMarks)} of 100 (an estimate)</li>}
            </ul>
            <h3 className="mt-4 text-sm font-bold text-[var(--text-primary)]">Things you told me</h3>
            <ul className="mt-1 space-y-1">
              {d.notes.map((n: MentorNote) => (
                <li key={n.id} className="flex items-start gap-2 rounded-xl bg-[var(--surface)] px-3 py-2 text-sm">
                  <span className="min-w-0 flex-1 break-words">{n.text}</span>
                  <button type="button" aria-label="Forget this" title="Forget this" onClick={() => d.saveNotes(d.notes.filter((x) => x.id !== n.id))} className="cursor-pointer text-[var(--text-muted)] hover:text-[var(--tint-rose-ink)]"><X className="h-4 w-4" /></button>
                </li>
              ))}
              {d.notes.length === 0 && <li className="text-sm text-[var(--text-muted)]">Nothing yet. Add what helps me coach you, like &quot;I study best at night&quot;.</li>}
            </ul>
            <div className="mt-2 flex gap-2">
              <input value={note} onChange={(e) => setNote(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addNote()} maxLength={200} placeholder="Tell me something" aria-label="Tell the Mentor something"
                className="h-10 min-w-0 flex-1 rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 text-sm outline-none focus:border-[var(--tint-mint-ink)]" />
              <button type="button" onClick={addNote} className="btn-soft !h-10 !px-3" aria-label="Add note"><Plus className="h-4 w-4" /></button>
            </div>
            {d.notes.length > 0 && <button type="button" onClick={() => d.saveNotes([])} className="mt-2 inline-flex cursor-pointer items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--tint-rose-ink)]"><Trash2 className="h-3 w-3" /> Forget everything I told you</button>}
          </section>

          <GoalsPanel goals={d.goals} setGoals={d.setGoals} />
          <NoticedPanel i={{ open: d.open, subjects: d.subjects, testsTaken: d.sessions.length }} />
          <CheckInPanel checkins={d.checkins} setCheckins={d.setCheckins} />
          <FocusTimer focus={d.focus} setFocus={d.setFocus} />

        </div>
      </div>
      </div>
      {/* Study plan suggestions (moved here from the old Coach insights screen): opt-in, nothing reaches the calendar without a click. */}
      <CoachInsights show={["planner"]} />
    </div>
  );
}
