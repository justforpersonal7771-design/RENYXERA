"use client";

/** Overview numbers, funnel by source, and the tagged-link builder (the former admin page, restyled). */
import { useEffect, useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import { BTN_MAIN, BTN_SOFT, FIELD, LABEL, Note, Panel } from "@/components/admin/ui";
import { Loading } from "@/components/ui/states";

type Overview = {
  visitors: number; tested: number; users_total: number; users_new: number; paid_orders: number; revenue_paise: number;
  daily: { day: string; visitors: number; tests: number }[]; by_branch: { branch: string; visitors: number }[];
};
type FunnelRow = { source: string; visitors: number; tested: number; signed_in: number; upgrade_viewed: number; checkout_started: number; paid: number };
type Payload = { days: number; overview: Overview | null; funnel: FunnelRow[]; errors: string[] };

const SITE = "https://gate.renyxera.workers.dev";
const pct = (a: number, b: number) => (b ? `${Math.round((100 * a) / b)}%` : "-");

function useOverview(days: number) {
  const [got, setGot] = useState<{ days: number; data: Payload | null; at: Date } | null>(null);
  useEffect(() => {
    let alive = true;
    const load = () => fetch(`/api/admin/overview?days=${days}`, { cache: "no-store" })
      .then(async (r) => { const data = r.ok ? ((await r.json()) as Payload) : null; if (alive) setGot({ days, data, at: new Date() }); })
      .catch(() => { if (alive) setGot({ days, data: null, at: new Date() }); });
    void load();
    const t = setInterval(() => { if (document.visibilityState === "visible") void load(); }, 60_000);
    return () => { alive = false; clearInterval(t); };
  }, [days]);
  return got?.days === days ? got : null;
}

function Range({ days, set }: { days: number; set: (d: number) => void }) {
  return (
    <div role="group" aria-label="Date range" className="flex">
      {[7, 30, 90].map((d) => <button key={d} type="button" aria-pressed={days === d} onClick={() => set(d)} className={`${days === d ? BTN_MAIN : BTN_SOFT} !h-8 !px-3 -ml-0.5 first:ml-0`}>{d}d</button>)}
    </div>
  );
}

const asOf = (d: Date) => `As of ${d.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" })} IST`;

export function Insights({ view }: { view: "home" | "funnel" }) {
  const [days, setDays] = useState(30);
  const got = useOverview(days);
  const data = got?.data ?? null;
  const o = data?.overview;
  const maxV = Math.max(1, ...(o?.daily ?? []).map((d) => d.visitors));
  const cells: [string, string | number, string?][] = o ? [
    ["Visitors", o.visitors],
    ["Took a test", o.tested, `${pct(o.tested, o.visitors)} of visitors`],
    ["Accounts", o.users_total, `${o.users_new} new in ${days} days`],
    ["Paid orders", o.paid_orders, "live mode only"],
    ["Revenue", `₹${Math.round(o.revenue_paise / 100).toLocaleString("en-IN")}`, "live mode only"],
    ["Visit to paid", pct(o.paid_orders, o.visitors)],
  ] : [];
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2"><Range days={days} set={setDays} />{got && <span className={LABEL}>{asOf(got.at)}</span>}</div>
      {!got ? <Loading label="Counting" rows={4} /> : !data ? <Note>Could not load the numbers. It tries again every minute.</Note> : (
        <>
          {data.errors.length > 0 && <Note>Some data could not load: {data.errors.join("; ")}</Note>}
          {view === "home" && o && (
            <>
              <dl className="grid grid-cols-2 gap-px border-2 border-[var(--text-primary)] bg-[var(--text-primary)] md:grid-cols-3 2xl:grid-cols-6">
                {cells.map(([label, value, hint]) => (
                  <div key={label} className="bg-[var(--surface)] p-3">
                    <dt className={LABEL}>{label}</dt>
                    <dd className="mt-1 font-display text-3xl font-extrabold tabular-nums tracking-tight text-[var(--text-primary)]">{value}</dd>
                    {hint && <dd className="text-[12px] text-[var(--text-secondary)]">{hint}</dd>}
                  </div>
                ))}
              </dl>
              <Panel title="Visitors per day">
                {o.daily.length ? (
                  <div className="flex h-40 items-end gap-1" role="img" aria-label={`Visitors per day for ${days} days, highest ${maxV}`}>
                    {o.daily.map((d) => <div key={d.day} title={`${d.day}: ${d.visitors} visitors, ${d.tests} tests`} className="min-w-0 flex-1 bg-[#0f6b4a] dark:bg-[#4af5bf]" style={{ height: `${Math.max(2, (100 * d.visitors) / maxV)}%` }} />)}
                  </div>
                ) : <p className="text-[13px] text-[var(--text-secondary)]">No visits recorded in this range.</p>}
              </Panel>
              <Panel title="Visitors by paper">
                <div className="flex flex-wrap gap-2">{o.by_branch.length ? o.by_branch.map((b) => <span key={b.branch} className="border border-[var(--text-primary)] px-3 py-1 text-[12px] font-bold tabular-nums text-[var(--text-primary)]">{b.branch} · {b.visitors}</span>) : <span className="text-[13px] text-[var(--text-secondary)]">No data.</span>}</div>
              </Panel>
            </>
          )}
          {view === "funnel" && (
            <Panel title="Funnel by source">
              {data.funnel.length ? (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] text-left text-[13px] tabular-nums">
                    <thead><tr className="border-b-2 border-[var(--text-primary)]">{["Source", "Visitors", "Tested", "Signed in", "Saw plans", "Clicked pay", "Paid"].map((h) => <th key={h} className={`px-2 py-2 ${LABEL}`}>{h}</th>)}</tr></thead>
                    <tbody>{data.funnel.map((r) => (
                      <tr key={r.source} className="border-b border-[var(--border)] text-[var(--text-primary)]">
                        <td className="px-2 py-2 font-bold">{r.source}</td><td className="px-2 py-2">{r.visitors}</td>
                        <td className="px-2 py-2">{r.tested} <span className="text-[var(--text-secondary)]">{pct(r.tested, r.visitors)}</span></td>
                        <td className="px-2 py-2">{r.signed_in}</td><td className="px-2 py-2">{r.upgrade_viewed}</td><td className="px-2 py-2">{r.checkout_started}</td><td className="px-2 py-2">{r.paid}</td>
                      </tr>
                    ))}</tbody>
                  </table>
                </div>
              ) : <p className="text-[13px] text-[var(--text-secondary)]">No visits recorded in this range.</p>}
              <p className="mt-3 text-[12px] text-[var(--text-secondary)]">Paid here counts any paid order, including test mode. The revenue card counts live orders only.</p>
            </Panel>
          )}
        </>
      )}
    </div>
  );
}

export function LinkBuilder() {
  const [source, setSource] = useState("instagram");
  const [medium, setMedium] = useState("bio");
  const [campaign, setCampaign] = useState("week1");
  const [copied, setCopied] = useState(false);
  const clean = (s: string) => s.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").slice(0, 40);
  const link = useMemo(() => {
    const q = new URLSearchParams();
    if (clean(source)) q.set("utm_source", clean(source));
    if (clean(medium)) q.set("utm_medium", clean(medium));
    if (clean(campaign)) q.set("utm_campaign", clean(campaign));
    return `${SITE}/?${q.toString()}`;
  }, [source, medium, campaign]);
  const field = `${FIELD} mt-1`;
  return (
    <div className="space-y-4">
      <p className="text-sm text-[var(--text-secondary)]">Every link you post should carry a source, so the Funnel tab can show which channel brings tests and payments.</p>
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="text-xs font-semibold text-[var(--text-muted)]">Source (where)<input className={field} value={source} onChange={(e) => setSource(e.target.value)} placeholder="instagram, telegram, reddit" aria-label="instagram, telegram, reddit" /></label>
        <label className="text-xs font-semibold text-[var(--text-muted)]">Medium (what)<input className={field} value={medium} onChange={(e) => setMedium(e.target.value)} placeholder="bio, reel, post, reply" aria-label="bio, reel, post, reply" /></label>
        <label className="text-xs font-semibold text-[var(--text-muted)]">Campaign (which)<input className={field} value={campaign} onChange={(e) => setCampaign(e.target.value)} placeholder="week1" aria-label="week1" /></label>
      </div>
      <div className="flex items-center gap-2 border-2 border-[var(--text-primary)] bg-[var(--surface)] p-3">
        <code className="min-w-0 flex-1 break-all text-xs text-[var(--text-primary)]">{link}</code>
        <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {} }}
          data-no-wipe className={`${BTN_MAIN} !h-9 shrink-0`}>
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}{copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}
