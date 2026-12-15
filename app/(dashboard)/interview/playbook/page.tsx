"use client";

/**
 * Interview Studio: the Playbook. Everything about the interview that is not a lesson and not a drill:
 * what each round tests and how to answer it, how company types differ, a day-by-day plan, scripts you can copy
 * for the awkward moments (salary, negotiation, follow-up), what to ask them, flags, and a resume check.
 * Static guidance; your own answers live in Stories.
 */
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Check, Copy } from "lucide-react";
import { EdHead } from "@/components/ui/editorial";
import { ROUNDS, SCRIPTS, COMPANIES, PLAN, ASK_THEM, GREEN, RED, RESUME } from "@/lib/interview/playbook";
import { useIvDate } from "@/lib/interview/date";
import { phaseFor } from "@/lib/interview/readiness";

const TABS = [
  { id: "rounds", label: "The rounds" },
  { id: "companies", label: "Company types" },
  { id: "plan", label: "Day-by-day plan" },
  { id: "scripts", label: "Scripts" },
  { id: "ask", label: "Ask and watch" },
  { id: "resume", label: "Resume check" },
] as const;
type Tab = (typeof TABS)[number]["id"];

function CopyBtn({ text }: { text: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button type="button" onClick={() => { void navigator.clipboard?.writeText(text).then(() => { setOk(true); setTimeout(() => setOk(false), 1600); }); }} className="ivb-copy" aria-label="Copy this script">
      {ok ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}<span>{ok ? "Copied" : "Copy"}</span>
    </button>
  );
}

const List = ({ items, tone }: { items: string[]; tone?: "good" | "bad" }) => (
  <ul className="ivb-list" data-tone={tone}>{items.map((x) => <li key={x}>{x}</li>)}</ul>
);

function Body() {
  const sp = useSearchParams(), router = useRouter();
  const tab = (TABS.find((t) => t.id === sp.get("s"))?.id ?? "rounds") as Tab;
  const { days } = useIvDate();
  const phase = phaseFor(days);
  const here = days == null || days < 0 ? null : days >= 15 ? 0 : days >= 8 ? 1 : days >= 4 ? 2 : days >= 2 ? 3 : days === 1 ? 4 : 5;
  const [open, setOpen] = useState<string>(ROUNDS[0].id);

  return (
    <div className="ed pb-10">
      <EdHead meta={["Interview Studio · Playbook", days != null && days >= 0 ? `${days} days left · ${phase.label}` : "Know the game before you play it"]} line1="Know the rounds," line2={<><em>own the room.</em></>} sub="What each round tests, how to answer, and word-for-word scripts for the moments that trip people up." />

      <nav aria-label="Playbook sections" className="ivp-parts" role="tablist">
        {TABS.map((t) => <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} aria-current={tab === t.id ? "page" : undefined} onClick={() => router.replace(`/interview/playbook?s=${t.id}`, { scroll: false })} className="ivp-chip">{t.label}</button>)}
      </nav>

      {tab === "rounds" && (
        <section aria-label="The rounds" className="ivb-rounds">
          <ol>
            {ROUNDS.map((r, i) => (
              <li key={r.id}>
                <details className="ivp-sub" open={open === r.id} onToggle={(e) => { if ((e.currentTarget as HTMLDetailsElement).open) setOpen(r.id); }}>
                  <summary>
                    <span className="ivp-sub-n font-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="min-w-0 flex-1"><span className="ivp-sub-t">{r.name}</span><span className="ivp-sub-m">{r.length}</span></span>
                  </summary>
                  <div className="ivb-body">
                    <p className="ivb-lead"><b>Tests:</b> {r.tests}</p>
                    <div className="ivb-cols">
                      <div><h3>How to do well</h3><List items={r.how} tone="good" /></div>
                      <div><h3>Common mistakes</h3><List items={r.mistakes} tone="bad" /></div>
                    </div>
                    <p className="ivb-say"><span className="ed-mono">Say something like</span>{r.say}</p>
                    <Link href={r.prep.href} className="ed-btn green !h-11">{r.prep.label}<ArrowRight className="h-4 w-4" aria-hidden /></Link>
                  </div>
                </details>
              </li>
            ))}
          </ol>
        </section>
      )}

      {tab === "companies" && (
        <section aria-label="Company types" className="ed-grid c2">
          {COMPANIES.map((c) => (
            <div key={c.id} className="ed-cell !cursor-default !min-h-0 !gap-4 border-b border-[var(--e-ink)]">
              <small>{c.name}</small>
              <p className="!mt-0 !opacity-100 text-[15px]">{c.process}</p>
              <div><p className="ed-mono !opacity-60 !mt-0">They weigh</p><List items={c.weigh} /></div>
              <p className="ivb-say !m-0"><span className="ed-mono">Your move</span>{c.stress}</p>
            </div>
          ))}
        </section>
      )}

      {tab === "plan" && (
        <section aria-label="Day-by-day plan">
          <ol className="ivb-plan">
            {PLAN.map((d, i) => (
              <li key={d.at} data-now={here === i || undefined}>
                <div className="ivb-plan-h"><span className="ed-mono">{d.at}</span><b>{d.label}</b>{here === i && <span className="ivb-now">You are here</span>}</div>
                <List items={d.items} />
              </li>
            ))}
          </ol>
        </section>
      )}

      {tab === "scripts" && (
        <section aria-label="Scripts you can copy" className="ivb-scripts">
          {SCRIPTS.map((s) => (
            <article key={s.id}>
              <header><h3>{s.when}</h3><CopyBtn text={s.text} /></header>
              <p className="ivb-text">{s.text}</p>
              {s.tip && <p className="ivb-tip"><span className="ed-mono">Tip</span>{s.tip}</p>}
            </article>
          ))}
          <p className="ivb-note">Change the words in [brackets] to your own facts. Say it aloud twice so it sounds like you. Your own intro and stories are in <Link href="/interview/kit" className="underline">Stories</Link>.</p>
        </section>
      )}

      {tab === "ask" && (
        <section aria-label="Ask and watch" className="ed-grid c3">
          <div className="ed-cell !cursor-default !min-h-0 !gap-4"><small>Ask them</small><List items={ASK_THEM} /></div>
          <div className="ed-cell !cursor-default !min-h-0 !gap-4"><small>Green flags</small><List items={GREEN} tone="good" /></div>
          <div className="ed-cell !cursor-default !min-h-0 !gap-4"><small>Red flags</small><List items={RED} tone="bad" /></div>
        </section>
      )}

      {tab === "resume" && (
        <section aria-label="Resume check" className="ivb-resume">
          <p className="ivb-lead">Tick each one honestly before you send your resume. Your ticks stay on this screen only.</p>
          <ResumeChecks />
        </section>
      )}
    </div>
  );
}

function ResumeChecks() {
  const [on, setOn] = useState<Set<string>>(new Set());
  return (
    <ul className="ivb-checks">
      {RESUME.map((r) => (
        <li key={r}><button type="button" role="checkbox" aria-checked={on.has(r)} onClick={() => setOn((p) => { const n = new Set(p); if (n.has(r)) n.delete(r); else n.add(r); return n; })}><span className="ivs-stamp" data-done={on.has(r)}>{on.has(r) ? <Check className="h-3.5 w-3.5" aria-hidden /> : null}</span><span>{r}</span></button></li>
      ))}
      <li className="ivb-count">{on.size} of {RESUME.length} checked</li>
    </ul>
  );
}

export default function PlaybookPage() { return <Suspense fallback={null}><Body /></Suspense>; }
