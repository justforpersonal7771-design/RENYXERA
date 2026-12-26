"use client";

/**
 * Insights (R31 phase 4): engagement, retention, learning, revenue and AI speed, computed live by migration 0077.
 * One colour per chart (forest, mint in dark), bars for amounts, a shaded table for cohorts, tables for the rest.
 */
import { useEffect, useState, type ReactNode } from "react";
import { BTN_MAIN, BTN_SOFT, LABEL, Note, Panel, type Me } from "@/components/admin/ui";
import { Loading } from "@/components/ui/states";

type Daily = { day: string };
type Engagement = {
  dau: number; wau: number; mau: number; avg_dau: number; accounts: number; set_up: number;
  tests_started: number; tests_submitted: number; answered: number;
  daily: (Daily & { active: number; tests: number; signups: number })[];
  features: { name: string; people: number }[]; branches: { name: string; people: number }[];
};
type Retention = {
  cohorts: { week: string; size: number; weeks: (number | null)[] }[];
  days: { day: number; eligible: number; returned: number }[]; paid: number; paid_quiet: number;
};
type Learning = {
  tests: number; people: number; avg_pct: number | null; shown: number; answered: number; timed: number;
  scores: { band: number; tests: number }[];
  subjects: { subject: string; answered: number; correct: number }[];
  hardest: { id: string; subject: string; topic: string; answered: number; correct: number }[];
  missed: { subject: string; topic: string; people: number; times: number }[];
};
type Revenue = {
  orders: number; paise: number; buyers: number; discount_paise: number; failed: number; unfinished: number; test_orders: number;
  plans: { plan: string; orders: number; paise: number }[]; daily: (Daily & { paise: number })[];
  active_paid: number; ending_7: number; ending_30: number;
};
type Ai = {
  since: string | null; requests: number; cached: number; errors: number; quota: number; p50: number | null; p95: number | null;
  types: { type: string; requests: number; cached: number; errors: number; p50: number | null; p95: number | null }[];
  daily: (Daily & { requests: number })[];
};
type Views = { engagement: Engagement; retention: Retention; learning: Learning; revenue: Revenue; ai: Ai };
type View = keyof Views;

const TABS: { id: View; label: string }[] = [
  { id: "engagement", label: "Engagement" }, { id: "retention", label: "Retention" }, { id: "learning", label: "Learning" },
  { id: "revenue", label: "Revenue" }, { id: "ai", label: "AI speed" },
];
const PLAN: Record<string, string> = { free: "Start", plus: "Rank", pro: "Topper" };
const FILL = "bg-[#0f6b4a] dark:bg-[#4af5bf]";
const DIM = "text-[var(--text-secondary)]";

const pct = (a: number, b: number) => (b ? `${Math.round((100 * a) / b)}%` : "-");
const rupees = (paise: number) => `₹${Math.round(paise / 100).toLocaleString("en-IN")}`;
const secs = (ms: number | null) => (ms === null ? "-" : `${(ms / 1000).toFixed(1)} s`);
/** "2026-12-21" as "21 Dec". The database already gives IST days, so no time zone is applied here. */
const day = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });
/** A plan id can carry a period or a branch (plus_monthly): show the display name and keep the rest. */
const planName = (id: string) => id.split("_").map((w) => PLAN[w] ?? w).join(" ");

function Stats({ items }: { items: [string, string | number, string?][] }) {
  return (
    <dl className="flex flex-wrap gap-px border-2 border-[var(--text-primary)] bg-[var(--text-primary)]">
      {items.map(([label, value, hint]) => (
        <div key={label} className="flex-[1_1_150px] bg-[var(--surface)] p-3">
          <dt className={LABEL}>{label}</dt>
          <dd className="mt-1 font-display text-3xl font-extrabold tabular-nums tracking-tight text-[var(--text-primary)]">{value}</dd>
          {hint && <dd className={`text-[12px] ${DIM}`}>{hint}</dd>}
        </div>
      ))}
    </dl>
  );
}

const Empty = ({ children }: { children: ReactNode }) => <p className={`text-[13px] ${DIM}`}>{children}</p>;

/** One value per day. Hover or focus a bar to read it; the same numbers are in the table under the chart. */
function Columns({ data, unit, format = String }: { data: { day: string; value: number }[]; unit: string; format?: (n: number) => string }) {
  const [at, setAt] = useState<number | null>(null);
  const max = Math.max(1, ...data.map((d) => d.value));
  const shown = at === null ? data.length - 1 : at;
  if (!data.some((d) => d.value)) return <Empty>Nothing recorded in this range.</Empty>;
  return (
    <div>
      <p className="mb-2 text-[13px] tabular-nums text-[var(--text-primary)]" aria-live="polite">
        {unit}: <b>{format(data[shown].value)}</b> <span className={DIM}>on {day(data[shown].day)}</span>
      </p>
      <div className="flex h-36 items-end gap-0.5 border-b border-[var(--text-primary)]" onMouseLeave={() => setAt(null)}>
        {data.map((d, i) => (
          <button key={d.day} type="button" data-no-wipe aria-label={`${day(d.day)}: ${format(d.value)} ${unit}`} onMouseEnter={() => setAt(i)} onFocus={() => setAt(i)}
            className="flex h-full min-w-0 flex-1 cursor-default items-end focus-visible:outline-2 focus-visible:outline-[var(--text-primary)]">
            <span className={`w-full ${FILL} ${at !== null && at !== i ? "opacity-40" : ""}`} style={{ height: d.value ? `${Math.max(3, (100 * d.value) / max)}%` : 0 }} />
          </button>
        ))}
      </div>
      <div className={`mt-1 flex justify-between ${LABEL}`}><span>{day(data[0].day)}</span><span>Highest {format(max)}</span><span>{day(data[data.length - 1].day)}</span></div>
      <details className="mt-2 text-[13px]">
        <summary className={`cursor-pointer ${LABEL}`}>Table of days</summary>
        <div className="mt-2 max-h-56 overflow-y-auto"><Table head={["Day", unit]} rows={[...data].reverse().filter((d) => d.value).map((d) => [day(d.day), format(d.value)])} /></div>
      </details>
    </div>
  );
}

/** A label, a bar as long as its share of the largest, and the number. */
function Bars({ rows }: { rows: { label: string; value: number; note?: string }[] }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  if (!rows.some((r) => r.value)) return <Empty>Nothing recorded in this range.</Empty>;
  return (
    <ul className="space-y-2">
      {rows.map((r) => (
        <li key={r.label} className="grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)_auto] items-center gap-2 text-[13px] text-[var(--text-primary)] sm:grid-cols-[14rem_minmax(0,1fr)_auto]">
          <span className="break-words font-bold leading-tight">{r.label}</span>
          <span className="h-3 bg-[var(--surface-secondary)]"><span className={`block h-full ${FILL}`} style={{ width: `${(100 * r.value) / max}%` }} /></span>
          <span className="whitespace-nowrap text-right tabular-nums">{r.value}{r.note && <span className={DIM}> · {r.note}</span>}</span>
        </li>
      ))}
    </ul>
  );
}

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  if (!rows.length) return <Empty>Nothing recorded in this range.</Empty>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-[13px] tabular-nums text-[var(--text-primary)]">
        <thead><tr className="border-b-2 border-[var(--text-primary)]">{head.map((h) => <th key={h} className={`px-2 py-1.5 ${LABEL}`}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i} className="border-b border-[var(--border)]">{r.map((c, j) => <td key={j} className="px-2 py-1.5">{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

function EngagementView({ d, days }: { d: Engagement; days: number }) {
  return (
    <>
      <Stats items={[
        ["Active today", d.dau, "signed-in learners"],
        ["Active, 7 days", d.wau],
        ["Active, 30 days", d.mau],
        ["Stickiness", pct(d.avg_dau, d.mau), `${d.avg_dau} a day on average`],
        ["Tests submitted", d.tests_submitted, `of ${d.tests_started} started`],
        ["Questions answered", d.answered, "inside tests"],
        ["Finished setup", pct(d.set_up, d.accounts), `${d.set_up} of ${d.accounts} accounts`],
      ]} />
      <div className="grid gap-4 xl:grid-cols-2">
        <Panel title="Active learners per day"><Columns data={d.daily.map((x) => ({ day: x.day, value: x.active }))} unit="Active" /></Panel>
        <Panel title="Tests started per day"><Columns data={d.daily.map((x) => ({ day: x.day, value: x.tests }))} unit="Tests started" /></Panel>
        <Panel title="New accounts per day"><Columns data={d.daily.map((x) => ({ day: x.day, value: x.signups }))} unit="New accounts" /></Panel>
        <Panel title={`What people used, ${days} days`}><Bars rows={d.features.map((f) => ({ label: f.name, value: f.people }))} /></Panel>
      </div>
      <Panel title="Accounts by paper"><Bars rows={d.branches.map((b) => ({ label: b.name, value: b.people }))} /></Panel>
      <Empty>Active means signed in and did something that day: opened the app, took a test, saved a bookmark or mistake, or wrote a note. Staff are left out.</Empty>
    </>
  );
}

/** Deeper green means more of the group came back; the percentage is printed in every cell. */
const shade = (share: number) => (share === 0 ? 0 : share <= 0.25 ? 18 : share <= 0.5 ? 32 : share <= 0.75 ? 80 : 100);

function RetentionView({ d }: { d: Retention }) {
  return (
    <>
      <Stats items={[
        ...d.days.map((x): [string, string, string] => [`Back on day ${x.day}`, pct(x.returned, x.eligible), x.eligible ? `${x.returned} of ${x.eligible} accounts` : "no account is old enough yet"]),
        ["Paid members", d.paid],
        ["Paid, quiet 7 days", d.paid_quiet, "worth a message"],
      ]} />
      <Panel title="Who comes back, by the week they joined">
        {d.cohorts.length ? (
          <div className="overflow-x-auto">
            <table className="w-full text-[12px] tabular-nums text-[var(--text-primary)] sm:text-[13px]">
              <thead><tr className="border-b-2 border-[var(--text-primary)]">{["Joined", "Size", "Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5"].map((h) => <th key={h} className={`px-1 py-1.5 text-left sm:px-2 ${LABEL}`}>{h}</th>)}</tr></thead>
              <tbody>{d.cohorts.map((c) => (
                <tr key={c.week} className="border-b border-[var(--border)]">
                  <td className="whitespace-nowrap px-1 py-1.5 font-bold sm:px-2">{day(c.week)}</td><td className="px-1 py-1.5 sm:px-2">{c.size}</td>
                  {c.weeks.map((n, i) => {
                    if (n === null) return <td key={i} className={`border border-[var(--surface)] px-1 py-1.5 sm:px-2 ${DIM}`}>·</td>;
                    const p = shade(n / c.size);
                    return (
                      <td key={i} title={`${n} of ${c.size}`} className={`border border-[var(--surface)] px-1 py-1.5 sm:px-2 [--hm:#0f6b4a] dark:[--hm:#4af5bf] ${p >= 80 ? "text-[var(--surface)]" : ""}`}
                        style={{ background: `color-mix(in srgb, var(--hm) ${p}%, var(--surface))` }}>
                        {pct(n, c.size)}
                      </td>
                    );
                  })}
                </tr>
              ))}</tbody>
            </table>
          </div>
        ) : <Empty>No accounts joined in the last 8 weeks.</Empty>}
        <p className={`mt-3 text-[12px] ${DIM}`}>Weeks start on Monday (IST); Wk 1 is the week they joined. A dot means that week has not arrived yet. The current week is still filling.</p>
      </Panel>
    </>
  );
}

function LearningView({ d, days, openQuestion }: { d: Learning; days: number; openQuestion: (id: string) => void }) {
  return (
    <>
      <Stats items={[
        ["Tests submitted", d.tests, `by ${d.people} learners`],
        ["Average score", d.avg_pct === null ? "-" : `${d.avg_pct}%`],
        ["Questions answered", d.answered, `of ${d.shown} shown`],
        ["Left blank", pct(d.shown - d.answered, d.shown)],
      ]} />
      {d.shown > 0 && d.timed / d.shown < 0.5 && <Note>Time per question was recorded for only {d.timed} of {d.shown} answers, so no timing numbers are shown.</Note>}
      <div className="grid gap-4 xl:grid-cols-2">
        <Panel title={`Score spread, ${days} days`}><Bars rows={d.scores.map((s) => ({ label: `${s.band * 20} to ${s.band * 20 + 20}%`, value: s.tests }))} /></Panel>
        <Panel title="Accuracy by subject">
          <Table head={["Subject", "Answered", "Correct"]} rows={d.subjects.map((s) => [s.subject, s.answered, pct(s.correct, s.answered)])} />
        </Panel>
      </div>
      <Panel title="Hardest questions (3 answers or more)">
        <Table head={["Question", "Topic", "Answered", "Correct"]} rows={d.hardest.map((h) => [
          <button key={h.id} type="button" data-no-wipe onClick={() => openQuestion(h.id)} className="cursor-pointer text-left font-mono text-[12px] font-bold underline underline-offset-2">{h.id}</button>,
          `${h.subject} · ${h.topic}`, h.answered, pct(h.correct, h.answered),
        ])} />
        <p className={`mt-3 text-[12px] ${DIM}`}>A question nobody gets right may have a wrong answer key. Open it to check.</p>
      </Panel>
      <Panel title="Most missed topics">
        <Table head={["Topic", "Subject", "Mistakes", "Learners"]} rows={d.missed.map((m) => [m.topic, m.subject, m.times, m.people])} />
      </Panel>
    </>
  );
}

function RevenueView({ d, days }: { d: Revenue; days: number }) {
  return (
    <>
      <Stats items={[
        [`Revenue, ${days} days`, rupees(d.paise), `${d.orders} live orders`],
        ["Per buyer", d.buyers ? rupees(d.paise / d.buyers) : "-", `${d.buyers} buyers`],
        ["Paid members now", d.active_paid],
        ["Ending in 7 days", d.ending_7, `${d.ending_30} within 30 days`],
        ["Failed payments", d.failed],
        ["Not finished", d.unfinished, "order made, never paid"],
        ["Coupon discounts", rupees(d.discount_paise)],
      ]} />
      <div className="grid gap-4 xl:grid-cols-2">
        <Panel title="Revenue per day"><Columns data={d.daily.map((x) => ({ day: x.day, value: x.paise }))} unit="Revenue" format={rupees} /></Panel>
        <Panel title="By plan"><Table head={["Plan", "Orders", "Revenue"]} rows={d.plans.map((p) => [planName(p.plan), p.orders, rupees(p.paise)])} /></Panel>
      </div>
      {d.test_orders > 0 && <Empty>{d.test_orders} test-mode orders are not counted anywhere above.</Empty>}
    </>
  );
}

function AiView({ d, days }: { d: Ai; days: number }) {
  if (!d.since) return <Note>No AI requests have been timed yet. Recording starts with the first request after this release.</Note>;
  return (
    <>
      <Stats items={[
        [`Requests, ${days} days`, d.requests],
        ["Typical wait", secs(d.p50), "half are faster"],
        ["Slow wait", secs(d.p95), "19 in 20 are faster"],
        ["Served from cache", pct(d.cached, d.requests)],
        ["Failed", pct(d.errors, d.requests), `${d.errors} errors or timeouts`],
        ["Out of daily limit", d.quota],
      ]} />
      <Panel title="Requests per day"><Columns data={d.daily.map((x) => ({ day: x.day, value: x.requests }))} unit="Requests" /></Panel>
      <Panel title="By kind">
        <Table head={["Kind", "Requests", "Cached", "Failed", "Typical", "Slow"]} rows={d.types.map((t) => [t.type.replace(/_/g, " ").toLowerCase(), t.requests, t.cached, t.errors, secs(t.p50), secs(t.p95)])} />
      </Panel>
      <Empty>Waits are for answers the model wrote; cached answers are not counted in them. Timing started on {day(d.since.slice(0, 10))}.</Empty>
    </>
  );
}

export function Analytics({ me, openQuestion }: { me: Me; openQuestion: (id: string) => void }) {
  const tabs = me.permissions.includes("insights.view") ? TABS : TABS.filter((t) => t.id === "learning");
  const [view, setView] = useState<View>(tabs[0].id);
  const [days, setDays] = useState(30);
  const [got, setGot] = useState<{ key: string; data?: unknown; error?: string; at: Date } | null>(null);
  const key = `${view}:${days}`;

  useEffect(() => {
    let alive = true;
    const load = () => fetch(`/api/admin/insights?view=${view}&days=${days}`, { cache: "no-store" })
      .then(async (r) => {
        const j = await r.json().catch(() => ({}));
        if (alive) setGot({ key: `${view}:${days}`, data: r.ok ? j.data : undefined, error: r.ok ? undefined : j.error || "Could not load the numbers.", at: new Date() });
      })
      .catch(() => { if (alive) setGot({ key: `${view}:${days}`, error: "Could not load the numbers.", at: new Date() }); });
    void load();
    const t = setInterval(() => { if (document.visibilityState === "visible") void load(); }, 60_000);
    return () => { alive = false; clearInterval(t); };
  }, [view, days]);

  const now = got?.key === key ? got : null;
  const data = now?.data as Views[View] | undefined;
  const seg = (on: boolean) => `${on ? BTN_MAIN : BTN_SOFT} !h-8 !px-3`;

  return (
    <div className="space-y-4">
      <div role="group" aria-label="Insight" className="flex flex-wrap gap-1">
        {tabs.map((t) => <button key={t.id} type="button" data-no-wipe aria-pressed={view === t.id} onClick={() => setView(t.id)} className={seg(view === t.id)}>{t.label}</button>)}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        {view !== "retention" ? (
          <div role="group" aria-label="Date range" className="flex gap-1">
            {[7, 30, 90].map((d) => <button key={d} type="button" data-no-wipe aria-pressed={days === d} onClick={() => setDays(d)} className={seg(days === d)}>{d}d</button>)}
          </div>
        ) : <span className={LABEL}>Last 8 weeks</span>}
        {now && <span className={LABEL}>As of {now.at.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" })} IST</span>}
      </div>
      {!now ? <Loading label="Counting" rows={4} /> : !data ? <Note>{now.error}</Note> : (
        <>
          {view === "engagement" && <EngagementView d={data as Engagement} days={days} />}
          {view === "retention" && <RetentionView d={data as Retention} />}
          {view === "learning" && <LearningView d={data as Learning} days={days} openQuestion={openQuestion} />}
          {view === "revenue" && <RevenueView d={data as Revenue} days={days} />}
          {view === "ai" && <AiView d={data as Ai} days={days} />}
        </>
      )}
    </div>
  );
}
