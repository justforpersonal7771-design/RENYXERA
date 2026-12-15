"use client";

/**
 * Interview kit: the things every candidate needs that are not a chapter. Your own answers are kept on this device:
 * a "tell me about yourself" builder, STAR stories, smart questions to ask the interviewer, and the day-of checklist.
 */
import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Check, Plus, Trash2 } from "lucide-react";
import { EdHead } from "@/components/ui/editorial";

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
  const box = "ivk-box";
  const words = intro ? intro.split(/\s+/).length : 0;
  const storyDone = st.stories.filter((x) => x.s.trim() && x.t.trim() && x.a.trim() && x.r.trim()).length;
  const askN = ASK.filter((q) => st.asked[q]).length, dayN = DAY.filter((q) => st.day[q]).length;
  const introN = INTRO.filter((x) => st.intro[x.k]?.trim()).length;
  const tabNote: Record<Tab, string> = { intro: `${introN} of 3 boxes`, star: `${storyDone} of ${st.stories.length || 0} complete`, ask: `${askN} chosen`, day: `${dayN} of ${DAY.length} done` };
  return (
    <div className="ed pb-10">
      <EdHead meta={["Interview Studio · Stories", "Saved to your account"]} line1="Your story," line2={<><em>told in your words.</em></>} sub="How you introduce yourself, the stories that answer most behavioural questions, what you ask them, and the morning checklist." />
      <section aria-label="Your kit at a glance" className="ed-grid c4">
        {[["Intro", introN === 3 ? "Ready" : `${introN}/3`, "30-second answer"], ["Stories", `${storyDone}/4`, "complete STAR stories"], ["Questions", String(askN), "chosen to ask them"], ["Morning", `${dayN}/${DAY.length}`, "checklist done"]].map(([l, v, n]) => (
          <div key={l} className="ed-cell !cursor-default !min-h-[140px]"><small>{l}</small><div><div className="mid font-num !text-[clamp(30px,3.2vw,52px)]">{v}</div><p>{n}</p></div></div>
        ))}
      </section>
      <nav className="ivp-parts" role="tablist" aria-label="Stories pages">{TABS.map((t) => <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} aria-current={tab === t.id ? "page" : undefined} onClick={() => router.replace(`/interview/kit?tab=${t.id}`)} className="ivp-chip"><span>{t.label}</span><b>{tabNote[t.id]}</b></button>)}</nav>

      {tab === "intro" && (
        <section className="ivk-split">
          <div className="ivk-form">{INTRO.map((i, n) => (
            <label key={i.k} className="block"><span className="ivk-q"><b className="font-num">{n + 1}</b>{i.q}</span><span className="ivk-hint">{i.hint}</span>
              <textarea rows={3} value={st.intro[i.k] ?? ""} onChange={(e) => save({ ...st, intro: { ...st.intro, [i.k]: e.target.value } })} className={box} /></label>))}</div>
          <aside className="ed-dark ivk-answer" aria-label="Your 30-second answer">
            <span className="lbl">Your 30-second answer</span>
            <p className="ivk-say">{intro || "Fill the three boxes and your answer appears here, ready to say aloud."}</p>
            {words > 0 && <div><div className="ivk-meter" role="meter" aria-valuemin={0} aria-valuemax={110} aria-valuenow={words} aria-label="Length of your answer"><i style={{ width: `${Math.min(100, (words / 110) * 100)}%` }} /><em style={{ left: `${(75 / 110) * 100}%` }} /></div>
              <p className="mt-2 !text-sm">{words} words · about {Math.max(5, Math.round(words / 2.5))} seconds spoken. {words < 55 ? "A little short. Add one concrete detail." : words > 95 ? "A little long. Cut the least useful sentence." : "Good length. Say it aloud twice."}</p></div>}
          </aside>
        </section>
      )}

      {tab === "star" && (
        <section>
          <div className="ivk-lead"><p>STAR: <b>S</b>ituation, <b>T</b>ask, <b>A</b>ction, <b>R</b>esult. Spend most of your words on Action and Result. Three good stories can answer almost every behavioural question.</p>
            <p className="ed-mono mt-3 opacity-60">Add a story</p>
            <div className="ed-chips">{THEMES.map((th) => <button key={th} type="button" className="ed-chip" onClick={() => save({ ...st, stories: [...st.stories, { id: Date.now(), theme: th, s: "", t: "", a: "", r: "" }] })}><Plus className="mr-1 inline h-3.5 w-3.5" />{th}</button>)}</div></div>
          {st.stories.length === 0 && <p className="ivk-empty">Pick a theme above to start your first story. A fixed bug, a disagreement and a mistake cover the most questions.</p>}
          <ol className="ivk-stories">{st.stories.map((x, n) => { const filled = (["s", "t", "a", "r"] as const).filter((k) => x[k].trim()).length; const wc = (x.s + " " + x.t + " " + x.a + " " + x.r).trim().split(/\s+/).filter(Boolean).length; return (
            <li key={x.id}>
              <header><span className="ivk-n font-num">{String(n + 1).padStart(2, "0")}</span><div className="min-w-0 flex-1"><h3>{x.theme}</h3><p className="ed-mono opacity-60">{filled} of 4 parts · {wc} words{filled === 4 ? " · complete" : ""}</p></div>
                <button type="button" aria-label="Delete story" onClick={() => save({ ...st, stories: st.stories.filter((y) => y.id !== x.id) })} className="ivb-copy !px-2"><Trash2 className="h-4 w-4" /></button></header>
              <div className="ivk-parts">{([["s", "S", "Situation: where and when?"], ["t", "T", "Task: what was yours to do?"], ["a", "A", "Action: what did YOU do, step by step?"], ["r", "R", "Result: what changed? Add a number."]] as const).map(([k, c, l]) => (
                <label key={k} className="block"><span className="ivk-q"><b>{c}</b>{l}</span>
                  <textarea rows={2} value={x[k]} onChange={(e) => save({ ...st, stories: st.stories.map((y) => (y.id === x.id ? { ...y, [k]: e.target.value } : y)) })} className={box} /></label>))}</div>
            </li>); })}</ol>
        </section>
      )}

      {tab === "ask" && (
        <section className="ivk-lead">
          <p><b>Questions that show you think like an engineer.</b> Tick the two or three you will ask. Never ask about salary in a technical round.</p>
          <ul className="ivb-checks">{ASK.map((q) => <li key={q}><button type="button" role="checkbox" aria-checked={!!st.asked[q]} onClick={() => save({ ...st, asked: { ...st.asked, [q]: !st.asked[q] } })}><span className="ivs-stamp" data-done={!!st.asked[q]}>{st.asked[q] ? <Check className="h-3.5 w-3.5" aria-hidden /> : null}</span><span>{q}</span></button></li>)}<li className="ivb-count">{askN} chosen · more ideas in <Link href="/interview/playbook?s=ask" className="underline">Playbook</Link></li></ul>
        </section>
      )}

      {tab === "day" && (
        <section className="ivk-lead">
          <p><b>The day of the interview.</b> Tick each one as you do it.</p>
          <ul className="ivb-checks">{DAY.map((q) => <li key={q}><button type="button" role="checkbox" aria-checked={!!st.day[q]} onClick={() => save({ ...st, day: { ...st.day, [q]: !st.day[q] } })}><span className="ivs-stamp" data-done={!!st.day[q]}>{st.day[q] ? <Check className="h-3.5 w-3.5" aria-hidden /> : null}</span><span>{q}</span></button></li>)}<li className="ivb-count">{dayN} of {DAY.length} done · <Link href="/interview/last-moments" className="underline">Open Last night</Link></li></ul>
        </section>
      )}
    </div>
  );
}
export default function KitPage() { return <Suspense fallback={null}><Kit /></Suspense>; }
