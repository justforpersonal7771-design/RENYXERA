"use client";

/** Small shared pieces of the newer admin screens: loading a section, CSV download, a reason before a change. */
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Download } from "lucide-react";
import { BTN_MAIN, BTN_SOFT, FIELD, LABEL, Note } from "@/components/admin/ui";
import { Loading } from "@/components/ui/states";
import { toCsv } from "@/lib/admin/ops";
import { istDateStr } from "@/lib/time/ist";

/** GETs one admin section, again every minute while the tab is visible. */
export function useSection<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const load = useCallback(async () => {
    const res = await fetch(url, { cache: "no-store" }).catch(() => null);
    const out = await res?.json().catch(() => null);
    if (res?.ok && out) { setData(out as T); setProblem(null); }
    else setProblem((out as { error?: string } | null)?.error || "Could not load. It tries again every minute.");
  }, [url]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- loads the section, then every minute
    void load();
    const t = setInterval(() => { if (document.visibilityState === "visible") void load(); }, 60_000);
    return () => clearInterval(t);
  }, [load]);
  return { data, problem, load };
}

export function Waiting({ problem, label }: { problem: string | null; label: string }) {
  return problem ? <Note>{problem}</Note> : <Loading label={label} rows={4} />;
}

export function CsvButton({ name, rows }: { name: string; rows: (string | number | boolean | null)[][] }) {
  return (
    <button type="button" disabled={rows.length < 2} className={`${BTN_SOFT} !h-8 !px-3`} onClick={() => {
      // The leading mark makes spreadsheet programs read the file as UTF-8.
      const url = URL.createObjectURL(new Blob([`\uFEFF${toCsv(rows)}`], { type: "text/csv;charset=utf-8" }));
      const a = document.createElement("a");
      a.href = url; a.download = `${name}-${istDateStr()}.csv`; a.click();
      URL.revokeObjectURL(url);
    }}><Download className="h-3.5 w-3.5" aria-hidden />CSV</button>
  );
}

/** A row of one-of choices, the look of the date range buttons. */
export function Tabs<T extends string>({ label, value, set, options }: { label: string; value: T; set: (v: T) => void; options: [T, string][] }) {
  return (
    <div role="group" aria-label={label} className="flex max-w-full overflow-x-auto">
      {options.map(([v, text]) => <button key={v} type="button" aria-pressed={value === v} onClick={() => set(v)} className={`${value === v ? BTN_MAIN : BTN_SOFT} !h-8 shrink-0 !px-3 -ml-0.5 first:ml-0`}>{text}</button>)}
    </div>
  );
}

/** The reason every change to money or a switch carries, with its two buttons. */
export function Reason({ busy, confirm, onConfirm, onCancel, children }: { busy: boolean; confirm: string; onConfirm: (reason: string) => void; onCancel: () => void; children?: ReactNode }) {
  const [reason, setReason] = useState("");
  return (
    <form className="space-y-2 border-t-2 border-dashed border-[var(--border)] pt-3" onSubmit={(e) => { e.preventDefault(); if (reason.trim().length >= 5) onConfirm(reason.trim()); }}>
      {children}
      <label className="block"><span className={LABEL}>Reason (kept in the log)</span><input autoFocus className={`${FIELD} mt-1`} maxLength={300} value={reason} onChange={(e) => setReason(e.target.value)} /></label>
      <div className="flex flex-wrap gap-2">
        <button type="submit" data-no-wipe disabled={busy || reason.trim().length < 5} className={BTN_MAIN}>{confirm}</button>
        <button type="button" onClick={onCancel} className={BTN_SOFT}>Cancel</button>
      </div>
    </form>
  );
}
