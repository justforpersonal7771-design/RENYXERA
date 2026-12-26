"use client";

/** The report queue: one entry per reported question or study topic, oldest first. */
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { reportTarget } from "@/lib/admin/content";
import { BTN_MAIN, BTN_SOFT, FIELD, LABEL, Note, Panel, type Me } from "@/components/admin/ui";
import { useSend } from "@/components/admin/use-send";
import { when } from "@/components/admin/format";
import { Loading } from "@/components/ui/states";

export type Report = { id: string; status: string; since: string; notes: { at: string; reason: string; details: string | null; member: boolean }[] };
const REASON: Record<string, string> = { wrong_answer: "Answer or fact looks wrong", solution: "Solution is wrong or unclear", figure: "Figure or table is broken", typo: "Typo or formatting", other: "Something else" };
const STATUS: Record<string, string> = { open: "New", accepted: "To be fixed", fixed: "Fixed", rejected: "Rejected" };

export function Reports({ me, goSecurity, openQuestion }: { me: Me; goSecurity: () => void; openQuestion: (id: string) => void }) {
  const [rows, setRows] = useState<Report[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [closed, setClosed] = useState(false);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const { send, busy, notice } = useSend(goSecurity);
  const triage = !me.legacy && me.permissions.includes("reports.triage");
  const load = useCallback(async () => {
    const res = await fetch(`/api/admin/reports${closed ? "?show=closed" : ""}`, { cache: "no-store" }).catch(() => null);
    setFailed(!res?.ok);
    if (res?.ok) setRows((await res.json()).items);
  }, [closed]);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- loads the queue, then every minute
  useEffect(() => { void load(); const t = setInterval(() => void load(), 60_000); return () => clearInterval(t); }, [load]);

  const move = (r: Report, status: string) => void send("/api/admin/reports", { questionId: r.id, status, note: notes[r.id] ?? "" }, () => void load());

  return (
    <div className="space-y-4">
      {notice}
      <Panel
        title={`${closed ? "Closed" : "Waiting"}${rows ? ` · ${rows.length}` : ""}`}
        aside={<button type="button" onClick={() => { setRows(null); setClosed(!closed); }} className={BTN_SOFT}>{closed ? "Show waiting" : "Show closed"}</button>}
      >
        {failed ? <p className="text-[13px] text-[var(--text-secondary)]">Could not load the reports.</p>
          : !rows ? <Loading label="Loading reports" rows={3} />
          : !rows.length ? <p className="text-[13px] text-[var(--text-secondary)]">{closed ? "No report has been closed yet." : "No report is waiting."}</p>
          : <ul className="divide-y divide-[var(--border)]">
              {rows.map((r) => {
                const t = reportTarget(r.id);
                return (
                  <li key={r.id} className="space-y-2 py-3 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="break-all text-[14px] font-extrabold text-[var(--text-primary)]">{t.kind === "study" ? `${t.slug} · ${t.topic}` : r.id}</p>
                      <p className={LABEL}>{STATUS[r.status] ?? r.status} · {r.notes.length} {r.notes.length === 1 ? "report" : "reports"} · since {when(r.since)}</p>
                    </div>
                    <ul className="space-y-1">
                      {r.notes.slice(0, 5).map((n, i) => (
                        <li key={i} className="text-[13px] text-[var(--text-primary)]">
                          <b>{REASON[n.reason] ?? n.reason}</b>{n.details ? <span className="break-words">: {n.details}</span> : null}
                          <span className="text-[var(--text-secondary)]"> · {n.member ? "learner" : "guest"}</span>
                        </li>
                      ))}
                      {r.notes.length > 5 && <li className={LABEL}>and {r.notes.length - 5} more</li>}
                    </ul>
                    <div className="flex flex-wrap items-end gap-2">
                      {(t.kind === "pyq" || t.kind === "forge") && me.permissions.includes("content.view") && <button type="button" onClick={() => openQuestion(r.id)} className={BTN_SOFT}>Open question</button>}
                      {t.kind === "study" && <Link href={`/study/${t.slug}`} target="_blank" className={BTN_SOFT}>Open topic</Link>}
                      {triage && (closed
                        ? <button type="button" disabled={busy} onClick={() => move(r, "open")} className={BTN_SOFT}>Reopen</button>
                        : <>
                            <input className={`${FIELD} min-w-0 flex-1 basis-48`} aria-label="Note for the log" placeholder="Note for the log (optional)" maxLength={300} value={notes[r.id] ?? ""} onChange={(e) => setNotes({ ...notes, [r.id]: e.target.value })} />
                            {r.status === "open" && <button type="button" disabled={busy} onClick={() => move(r, "accepted")} className={BTN_SOFT}>Accept</button>}
                            <button type="button" data-no-wipe disabled={busy} onClick={() => move(r, "fixed")} className={BTN_MAIN}>Fixed</button>
                            <button type="button" disabled={busy} onClick={() => move(r, "rejected")} className={BTN_SOFT}>Reject</button>
                          </>)}
                    </div>
                  </li>
                );
              })}
            </ul>}
      </Panel>
      <Note><b>Accept</b> keeps a real mistake on this list until it is fixed. An answer key can be fixed here; wording and figures are fixed in the code.</Note>
    </div>
  );
}
