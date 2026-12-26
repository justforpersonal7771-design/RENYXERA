"use client";

/** Operations: feature switches, background jobs, health against the free limits, app errors. */
import { useState } from "react";
import { BTN_MAIN, BTN_SOFT, LABEL, Note, Panel, type Me } from "@/components/admin/ui";
import { CsvButton, Reason, Waiting, useSection } from "@/components/admin/extra";
import { useSend } from "@/components/admin/use-send";
import { when } from "@/components/admin/format";
import { SWITCHES, switchNeedsApproval, type SwitchKey } from "@/lib/admin/ops";

type Data = {
  switches: { key: SwitchKey; off: boolean; note: string | null; at: string | null }[];
  jobs: { id: string; name: string; every: string; last: { last_at: string; ok: boolean; ms: number; note: string | null; source: string; last_ok_at: string | null } | null }[];
  health: { db_bytes: number; tables: { name: string; bytes: number; rows: number }[]; errors_24h: number; ai_24h: number; ai_failed_24h: number } | null;
  errors: { id: number; at: string; page: string; message: string }[];
  canRun: boolean; build: string | null;
};

const DB_LIMIT = 500 * 1024 * 1024; // Supabase free plan
const mb = (b: number) => `${(b / 1048576).toFixed(b < 10485760 ? 1 : 0)} MB`;
const QUIET = "text-[13px] text-[var(--text-secondary)]";

export function Operations({ me, goSecurity }: { me: Me; goSecurity: () => void }) {
  const { data, problem, load } = useSection<Data>("/api/admin/ops");
  const [asking, setAsking] = useState<SwitchKey | null>(null);
  const [said, setSaid] = useState<string | null>(null);
  const { send, busy, notice } = useSend(goSecurity);
  if (!data) return <Waiting problem={problem} label="Loading operations" />;
  const canSwitch = me.permissions.includes("ops.switch"), canRun = me.permissions.includes("ops.jobs") && data.canRun;
  const h = data.health;
  const used = h ? Math.min(100, Math.round((100 * h.db_bytes) / DB_LIMIT)) : 0;

  return (
    <div className="space-y-4">
      {problem && <Note>{problem}</Note>}
      {said && <Note>{said}</Note>}
      {notice}
      <Panel title="Feature switches">
        <ul className="divide-y divide-[var(--border)]">
          {data.switches.map((s) => (
            <li key={s.key} className="space-y-2 py-2.5 first:pt-0 last:pb-0">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <div className="min-w-0 flex-1 basis-56">
                  <p className="text-[14px] font-extrabold text-[var(--text-primary)]">{SWITCHES[s.key].label}</p>
                  <p className="text-[12px] text-[var(--text-secondary)]">{s.off && s.note ? `Off since ${s.at ? when(s.at) : "?"}: ${s.note}` : SWITCHES[s.key].line}</p>
                </div>
                <span className={`border-2 px-2 py-0.5 font-mono text-[10.5px] font-extrabold uppercase tracking-[0.1em] ${s.off ? "border-rose-700 text-rose-700 dark:border-rose-300 dark:text-rose-300" : "border-[var(--text-primary)] text-[var(--text-primary)]"}`}>{s.off ? "Off" : "On"}</span>
                {canSwitch && <button type="button" onClick={() => setAsking(asking === s.key ? null : s.key)} className={`${BTN_SOFT} !h-8 !px-3`}>{s.off ? "Turn on" : "Turn off"}</button>}
              </div>
              {asking === s.key && (
                <Reason busy={busy} confirm={switchNeedsApproval(me.role, s.key) ? "Ask the Owner" : s.off ? "Turn on" : "Turn off"} onCancel={() => setAsking(null)}
                  onConfirm={(reason) => { setSaid(null); void send("/api/admin/ops", { kind: "switch", key: s.key, off: !s.off, reason }, (out) => { setAsking(null); setSaid(out.requested ? "Sent to the Owner. It is under Approvals until it is decided." : "Done. It takes effect within half a minute."); void load(); }); }} />
              )}
            </li>
          ))}
        </ul>
      </Panel>

      <Panel title="Background jobs">
        <ul className="divide-y divide-[var(--border)]">
          {data.jobs.map((j) => (
            <li key={j.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-2.5 first:pt-0">
              <div className="min-w-0 flex-1 basis-56">
                <p className="text-[14px] font-extrabold text-[var(--text-primary)]">{j.name} <span className={LABEL}>{j.every}</span></p>
                <p className="break-words text-[12px] tabular-nums text-[var(--text-secondary)]">{j.last ? `${when(j.last.last_at)} · ${(j.last.ms / 1000).toFixed(1)} s${j.last.source === "console" ? " · run here" : ""}${j.last.note ? ` · ${j.last.note}` : ""}` : "No run recorded yet."}</p>
              </div>
              {j.last && <span className={j.last.ok ? LABEL : "font-mono text-[11px] font-extrabold uppercase text-rose-700 dark:text-rose-300"}>{j.last.ok ? "OK" : "Failed"}</span>}
              {canRun && <button type="button" data-no-wipe disabled={busy} onClick={() => { setSaid(null); void send("/api/admin/ops", { kind: "run", job: j.id }, (out) => { setSaid(`${j.name} ran: ${JSON.stringify((out as { result?: unknown }).result ?? {}).slice(0, 200)}`); setTimeout(() => void load(), 1500); }); }} className={`${BTN_MAIN} !h-8 !px-3`}>Run now</button>}
            </li>
          ))}
        </ul>
        <p className={`mt-3 ${QUIET}`}>Database backup, Telegram channel posts and Instagram posting run on GitHub Actions; their history is on the repository&apos;s Actions tab.</p>
      </Panel>

      <div className="grid gap-4 xl:grid-cols-2">
        <Panel title="Health">
          {!h ? <p className={QUIET}>Health figures need the database change 0079_admin_operations.sql.</p> : (
            <div className="space-y-3">
              <div>
                <p className="flex justify-between text-[13px] text-[var(--text-primary)]"><span>Database, of the free 500 MB</span><b className="tabular-nums">{mb(h.db_bytes)} · {used}%</b></p>
                <div className="mt-1 h-3 border-2 border-[var(--text-primary)]" role="meter" aria-label="Database space used" aria-valuenow={used} aria-valuemin={0} aria-valuemax={100}><div className={used >= 80 ? "h-full bg-rose-700 dark:bg-rose-300" : "h-full bg-[#0f6b4a] dark:bg-[#4af5bf]"} style={{ width: `${Math.max(1, used)}%` }} /></div>
              </div>
              <dl className="grid grid-cols-3 gap-3">
                {([["App errors, 24 h", h.errors_24h], ["AI requests, 24 h", h.ai_24h], ["AI failed, 24 h", h.ai_failed_24h]] as const).map(([k, v]) => <div key={k}><dt className={LABEL}>{k}</dt><dd className="font-display text-2xl font-extrabold tabular-nums text-[var(--text-primary)]">{v}</dd></div>)}
              </dl>
              <table className="w-full text-[13px] tabular-nums text-[var(--text-primary)]">
                <thead><tr className="border-b-2 border-[var(--text-primary)] text-left"><th className={`py-1 ${LABEL}`}>Largest tables</th><th className={`py-1 text-right ${LABEL}`}>Rows (about)</th><th className={`py-1 text-right ${LABEL}`}>Size</th></tr></thead>
                <tbody>{h.tables.map((t) => <tr key={t.name} className="border-b border-[var(--border)]"><td className="break-all py-1">{t.name}</td><td className="py-1 text-right">{t.rows.toLocaleString("en-IN")}</td><td className="py-1 text-right">{mb(t.bytes)}</td></tr>)}</tbody>
              </table>
              {data.build && <p className={QUIET}>Live version {data.build}</p>}
            </div>
          )}
        </Panel>
        <Panel title={`App errors · ${data.errors.length}`} aside={<CsvButton name="app-errors" rows={[["Time (IST)", "Page", "Message"], ...data.errors.map((e) => [when(e.at), e.page, e.message])]} />}>
          {!data.errors.length ? <p className={QUIET}>No page has shown its error screen in the last 30 days.</p> : (
            <ul className="max-h-96 divide-y divide-[var(--border)] overflow-y-auto">
              {data.errors.map((e) => (
                <li key={e.id} className="py-2 first:pt-0">
                  <p className="break-words text-[13px] text-[var(--text-primary)]"><b>{e.page}</b> · {e.message}</p>
                  <p className="text-[12px] tabular-nums text-[var(--text-secondary)]">{when(e.at)}</p>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </div>
  );
}
