"use client";

/**
 * Interview kit: the things every candidate needs that are not a chapter. Your own answers are kept on this device:
 * a "tell me about yourself" builder, STAR stories, smart questions to ask the interviewer, and the day-of checklist.
 */
import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Check, Plus, Trash2 } from "lucide-react";

const TABS = [
  { id: "intro", label: "Introduce yourself" }, { id: "star", label: "STAR stories" }, { id: "ask", label: "Questions to ask" }, { id: "day", label: "Day-of checklist" },
] as const;
type Tab = (typeof TABS)[number]["id"];
const KEY = "renyxera_iv_kit";
type Store = { intro: Record<string, string>; stories: { id: number; theme: string; s: string; t: string; a: string; r: string }[]; asked: Record<string, boolean>; day: Record<string, boolean> };
const EMPTY: Store = { intro: {}, stories: [], asked: {}, day: {} };
const load = (): Store => { try { return { ...EMPTY, ...(JSON.parse(localStorage.getItem(KEY) ?? "{}") as Partial<Store>) }; } catch { return EMPTY; } };

const INTRO = [
  { k: "now", q: "Who are you now?", hint: "Your role or course, and the one thing you are strongest at. One sentence." },
  { k: "proof", q: "What is your best proof?", hint: "One project or result, with a number if you have one." },
  { k: "why", q: "Why this role and company?", hint: "Name something specific about the team or product." },
] as const;
const THEMES = ["A time you fixed a hard bug", "A disagreement with a teammate", "A deadline you almost missed", "Something you learned fast", "A mistake you made", "A time you led without being asked"];
const ASK = [
  "What does a good first three months look like in this role?", "How does the team decide what to build next?", "How are code reviews and releases done here?",
  "What is the hardest technical problem the team has right now?", "How do people grow from this role to the next one?", "What would make someone fail in this role?",
];
const DAY = [
  "Read the job description once more and note three skills it names", "Open your resume: be ready to explain every line", "Test your camera, microphone and internet (online round)",
  "Keep water, a pen and paper ready", "Sleep, eat and arrive ten minutes early", "Have your three STAR stories ready", "Have two questions ready to ask them", "Revise the Last moments pack for your track",
];

function Kit() {
  const sp = useSearchParams(), router = useRouter();
  const tab = (TABS.find((t) => t.id === sp.get("tab"))?.id ?? "intro") as Tab;
  const [st, setSt] = useState<Store>(EMPTY);
  useEffect(() => {
    const local = load();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the kit is kept on this device and read once after mount
    setSt(local);
    // the account copy wins when it exists; until migration 0074 is applied the kit stays on this device
    void fetch("/api/interview/kit", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).then((d: { data: Partial<Store> | null } | null) => { if (d?.data) { const m = { ...EMPTY, ...d.data }; setSt(m); try { localStorage.setItem(KEY, JSON.stringify(m)); } catch { /* private mode */ } } else if (d && Object.keys(local.intro).length + local.stories.length > 0) void fetch("/api/interview/kit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ data: local }) }); });
  }, []);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const save = (n: Store) => { setSt(n); try { localStorage.setItem(KEY, JSON.stringify(n)); } catch { /* private mode */ } clearTimeout(timer.current); timer.current = setTimeout(() => { void fetch("/api/interview/kit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ data: n }) }).catch(() => {}); }, 900); };
  const intro = INTRO.map((i) => st.intro[i.k]?.trim()).filter(Boolean).join(" ");
  const box = "w-full resize-y rounded-[10px] border border-[var(--iv-rule-strong)] bg-[var(--surface)] p-3 text-[15px] leading-relaxed outline-none focus:border-[var(--ink)]";
  return (
    <div className="space-y-5">
      <section className="ivs-sheet overflow-hidden" aria-label="Stories">
        <div className="px-5 pb-4 pt-5 sm:px-7">
          <h1 className="text-[26px] font-semibold leading-tight tracking-[-0.018em]">Stories</h1>
          <p className="mt-1 max-w-3xl text-[15px] text-[var(--iv-ink-2)]">The parts of an interview that are not in a book: how you introduce yourself, your STAR stories, what you ask them, and the morning checklist. Written once, saved to your account.</p>
        </div>
        <div className="border-t border-[var(--iv-rule)] bg-[var(--iv-rail)] px-4 py-2.5 sm:px-6">
          <ul className="ivs-seg flex w-full overflow-x-auto sm:inline-flex sm:w-auto" role="tablist" aria-label="Stories pages">{TABS.map((t) => <li key={t.id} className="shrink-0 !p-0"><button type="button" role="tab" aria-selected={tab === t.id} onClick={() => router.replace(`/interview/kit?tab=${t.id}`)} className="rounded-[7px] px-3 py-1.5">{t.label}</button></li>)}</ul>
        </div>
      </section>

      {tab === "intro" && (
        <section className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="space-y-4">{INTRO.map((i) => (
            <label key={i.k} className="block"><span className="font-bold text-[var(--text-primary)]">{i.q}</span><span className="block text-sm text-[var(--text-secondary)]">{i.hint}</span>
              <textarea rows={3} value={st.intro[i.k] ?? ""} onChange={(e) => save({ ...st, intro: { ...st.intro, [i.k]: e.target.value } })} className={`mt-1.5 ${box}`} /></label>))}</div>
          <div className="card-pastel h-fit p-5 lg:sticky lg:top-24" data-tint="butter">
            <p className="font-bold text-[var(--text-primary)]">Your 30-second answer</p>
            <p className="mt-2 min-h-24 text-[var(--text-primary)]">{intro || <span className="text-[var(--text-secondary)]">Fill the three boxes and your answer appears here.</span>}</p>
            <p className="mt-2 text-xs text-[var(--text-secondary)]">{intro ? `${intro.split(/\s+/).length} words. About 75 words is 30 seconds when spoken.` : ""}</p>
          </div>
        </section>
      )}

      {tab === "star" && (
        <section className="space-y-4">
          <p className="text-sm text-[var(--text-secondary)]">STAR: Situation, Task, Action, Result. Spend most of your time on Action and Result. Prepare three stories that can answer many questions.</p>
          <div className="flex flex-wrap gap-2">{THEMES.map((th) => <button key={th} type="button" onClick={() => save({ ...st, stories: [...st.stories, { id: Date.now(), theme: th, s: "", t: "", a: "", r: "" }] })} className="pill-soft"><Plus className="h-3.5 w-3.5" />{th}</button>)}</div>
          {st.stories.length === 0 && <p className="card-pastel p-5 text-[var(--text-secondary)]" data-tint="plain">Pick a theme above to start your first story.</p>}
          <ul className="grid gap-4 xl:grid-cols-2">{st.stories.map((x) => (
            <li key={x.id} className="card-pastel space-y-3 p-5" data-tint="sky">
              <div className="flex items-center justify-between gap-2"><p className="font-display text-lg font-extrabold">{x.theme}</p><button type="button" aria-label="Delete story" onClick={() => save({ ...st, stories: st.stories.filter((y) => y.id !== x.id) })} className="grid h-10 w-10 place-items-center rounded-full hover:bg-[var(--surface)]"><Trash2 className="h-4 w-4" /></button></div>
              {([["s", "Situation: where and when?"], ["t", "Task: what was yours to do?"], ["a", "Action: what did YOU do, step by step?"], ["r", "Result: what changed, with a number if you can"]] as const).map(([k, l]) => (
                <label key={k} className="block text-sm font-bold">{l}<textarea rows={2} value={x[k]} onChange={(e) => save({ ...st, stories: st.stories.map((y) => (y.id === x.id ? { ...y, [k]: e.target.value } : y)) })} className={`mt-1 ${box}`} /></label>))}
            </li>))}</ul>
        </section>
      )}

      {tab === "ask" && (
        <section className="card-pastel p-5 sm:p-6" data-tint="mint">
          <p className="font-bold text-[var(--text-primary)]">Questions that show you think like an engineer</p>
          <p className="text-sm text-[var(--text-secondary)]">Tick the two or three you will ask. Never ask about salary in a technical round.</p>
          <ul className="mt-3 space-y-2">{ASK.map((q) => <li key={q}><label className="flex cursor-pointer items-start gap-3 rounded-xl bg-[var(--surface)] p-3 text-[var(--text-primary)]"><input type="checkbox" checked={!!st.asked[q]} onChange={(e) => save({ ...st, asked: { ...st.asked, [q]: e.target.checked } })} className="mt-1 h-4 w-4" />{q}</label></li>)}</ul>
        </section>
      )}

      {tab === "day" && (
        <section className="card-pastel p-5 sm:p-6" data-tint="peach">
          <p className="font-bold text-[var(--text-primary)]">The day of the interview</p>
          <ul className="mt-3 space-y-2">{DAY.map((q) => <li key={q}><label className="flex cursor-pointer items-start gap-3 rounded-xl bg-[var(--surface)] p-3 text-[var(--text-primary)]"><input type="checkbox" checked={!!st.day[q]} onChange={(e) => save({ ...st, day: { ...st.day, [q]: e.target.checked } })} className="mt-1 h-4 w-4" />{q}</label></li>)}</ul>
          <p className="mt-3 flex items-center gap-2 text-sm font-bold text-[var(--text-secondary)]"><Check className="h-4 w-4" />{DAY.filter((q) => st.day[q]).length} of {DAY.length} done · <Link href="/interview/last-moments" className="underline">Open the Last moments pack</Link></p>
        </section>
      )}
    </div>
  );
}
export default function KitPage() { return <Suspense fallback={null}><Kit /></Suspense>; }
