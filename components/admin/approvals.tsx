"use client";

/** The approvals inbox: the Owner decides everything, an Admin decides content requests, others follow their own. */
import { useCallback, useEffect, useState } from "react";
import { BTN_MAIN, BTN_SOFT, FIELD, LABEL, Panel, type Me } from "@/components/admin/ui";
import { useSend } from "@/components/admin/use-send";
import { actionLine, when } from "@/components/admin/format";
import { Loading } from "@/components/ui/states";

type Req = { id: number; at: string; expiresAt: string; action: string; reason: string; status: string; note: string | null; decidedAt: string | null; by: string | null; decidedBy: string | null; subject: string | null; canDecide: boolean; detail: Record<string, unknown> };
const STATUS: Record<string, string> = { pending: "Waiting", approved: "Approved", rejected: "Rejected", expired: "Expired", failed: "Not done" };

export function Approvals({ me, goSecurity }: { me: Me; goSecurity: () => void }) {
  const [rows, setRows] = useState<Req[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [notes, setNotes] = useState<Record<number, string>>({});
  const { send, busy, notice } = useSend(goSecurity);
  const decides = me.permissions.includes("approvals.decide");
  const load = useCallback(async () => {
    const res = await fetch("/api/admin/approvals", { cache: "no-store" }).catch(() => null);
    setFailed(!res?.ok);
    if (res?.ok) setRows((await res.json()).requests);
  }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- loads the inbox, then every minute
  useEffect(() => { void load(); const t = setInterval(() => void load(), 60_000); return () => clearInterval(t); }, [load]);

  const waiting = rows?.filter((r) => r.status === "pending") ?? [];
  const past = rows?.filter((r) => r.status !== "pending") ?? [];
  const decide = (r: Req, approve: boolean) => void send("/api/admin/approvals", { id: r.id, approve, note: notes[r.id] ?? "" }, () => void load()).then(load);
  const head = (r: Req) => (
    <>
      <p className="text-[14px] font-extrabold text-[var(--text-primary)]">{actionLine(r.action, r.detail)} · <span className="break-all">{r.subject}</span></p>
      <p className="text-[12px] tabular-nums text-[var(--text-secondary)]">{r.by} · {when(r.at)}</p>
      <p className="break-words text-[13px] text-[var(--text-primary)]">{r.reason}</p>
    </>
  );

  if (failed) return <p className="text-[13px] text-[var(--text-secondary)]">Could not load the requests.</p>;
  if (!rows) return <Loading label="Loading requests" rows={3} />;
  return (
    <div className="space-y-4">
      {notice}
      <Panel title={`Waiting · ${waiting.length}`}>
        {!waiting.length ? <p className="text-[13px] text-[var(--text-secondary)]">{decides ? "Nothing is waiting for you." : "You have no request waiting."}</p> : (
          <ul className="divide-y divide-[var(--border)]">
            {waiting.map((r) => (
              <li key={r.id} className="space-y-2 py-3 first:pt-0 last:pb-0">
                {head(r)}
                <p className={LABEL}>Expires {when(r.expiresAt)}</p>
                {r.canDecide && (
                  <div className="flex flex-wrap items-end gap-2">
                    <label className="block min-w-0 flex-1 basis-56"><span className={LABEL}>Your note (optional)</span><input className={`${FIELD} mt-1`} maxLength={300} value={notes[r.id] ?? ""} onChange={(e) => setNotes({ ...notes, [r.id]: e.target.value })} /></label>
                    <button type="button" data-no-wipe disabled={busy} onClick={() => decide(r, true)} className={BTN_MAIN}>Approve</button>
                    <button type="button" disabled={busy} onClick={() => decide(r, false)} className={BTN_SOFT}>Reject</button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </Panel>
      {past.length > 0 && (
        <Panel title="Decided">
          <ul className="divide-y divide-[var(--border)]">
            {past.map((r) => (
              <li key={r.id} className="space-y-1 py-3 first:pt-0 last:pb-0">
                {head(r)}
                <p className={LABEL}>{STATUS[r.status] ?? r.status}{r.decidedBy ? ` · ${r.decidedBy}` : ""}{r.note ? ` · ${r.note}` : ""}</p>
              </li>
            ))}
          </ul>
        </Panel>
      )}
    </div>
  );
}
