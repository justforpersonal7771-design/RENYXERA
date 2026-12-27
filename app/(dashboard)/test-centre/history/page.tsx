"use client";

/** Test Centre / History: every attempt in one list (custom tests and mocks), with a link to results and review. */
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { IDBManager } from "@/lib/repository/storage/idb-manager";
import { Segmented } from "@/components/ui/folder-tabs";
import { Attempt, KIND_LABEL, TestKind, summarizeSession } from "@/features/test-centre/model";
import { Loading } from "@/components/ui/states";

type Filter = "all" | TestKind;

export default function HistoryPage() {
  const [attempts, setAttempts] = useState<Attempt[] | null>(null);
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    let alive = true;
    void IDBManager.getAllExamSessions().then((recs) => {
      if (!alive) return;
      const list = recs.map((r) => summarizeSession(r.sessionData as never)).filter((a) => a.submitted)
        .sort((a, b) => b.startedAt.localeCompare(a.startedAt));
      setAttempts(list);
    });
    return () => { alive = false; };
  }, []);

  const shown = useMemo(() => (attempts ?? []).filter((a) => filter === "all" || a.kind === filter), [attempts, filter]);

  const scored = shown.filter((a) => a.marks != null && a.maxMarks);
  const pct = (a: Attempt) => Math.max(0, Math.min(100, Math.round(((a.marks ?? 0) / (a.maxMarks || 1)) * 100)));
  const best = scored.length ? Math.max(...scored.map(pct)) : null;
  const avg = scored.length ? Math.round(scored.reduce((s, a) => s + pct(a), 0) / scored.length) : null;
  const stats: { label: string; value: string }[] = [
    { label: "Tests taken", value: String(shown.length) },
    { label: "Best score", value: best == null ? "-" : `${best}%` },
    { label: "Average", value: avg == null ? "-" : `${avg}%` },
  ];

  return (
    <div className="flex w-full flex-col gap-4">
      <header className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border)] pb-4 max-lg:pt-3">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">(03) Your record</p>
          <h1 className="font-display text-3xl font-extrabold text-[var(--text-primary)]">History</h1>
          <p className="mt-1 text-[var(--text-secondary)]">Every test you have submitted on this device, newest first. Open one to review it.</p>
        </div>
        <Segmented label="Kind" value={filter} onChange={setFilter} options={[{ id: "all", label: "All" }, { id: "custom", label: "Custom tests" }, { id: "mock", label: "Mocks" }]} />
      </header>

      <dl className="grid grid-cols-3 gap-px overflow-hidden border border-[var(--border)] bg-[var(--border)]" aria-label="Summary">
        {stats.map((s) => (
          <div key={s.label} className="bg-[var(--surface)] px-4 py-3">
            <dt className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">{s.label}</dt>
            <dd className="font-num text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl">{s.value}</dd>
          </div>
        ))}
      </dl>

      <section aria-label="Attempts">
        {attempts === null ? <Loading label="Loading your attempts" rows={3} />
          : shown.length === 0 ? (
            <div className="border border-dashed border-[var(--border-strong)] py-10 text-center">
              <p className="font-bold text-[var(--text-primary)]">{filter === "all" ? "No submitted tests yet." : "Nothing here yet."}</p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">Your scores and reviews will show up here after you submit a test.</p>
              <Link href={filter === "mock" ? "/test-centre/mocks" : "/test-centre/build"} className="btn-main mt-4">{filter === "mock" ? "See mocks" : "Build a test"}</Link>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--border)] border border-[var(--border)]">
              {shown.map((a) => (
                <li key={a.id}>
                  <Link href={`/exam/results?id=${a.id}`} className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 bg-[var(--surface)] px-4 py-3 transition-colors hover:bg-[var(--surface-secondary)] sm:grid-cols-[auto_1fr_160px_auto_auto]">
                    <span className="hidden w-[76px] border border-[var(--text-primary)] px-2 py-0.5 text-center text-[11px] font-extrabold uppercase tracking-wider text-[var(--text-primary)] sm:inline-block">{a.kind === "mock" ? "Mock" : "Custom"}</span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-bold text-[var(--text-primary)]">{KIND_LABEL[a.kind]} · {new Date(a.startedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" })}</span>
                      <span className="block truncate text-xs text-[var(--text-secondary)]">{a.answered} of {a.total} answered · {a.minutes} min</span>
                    </span>
                    <span className="hidden h-2 bg-[var(--border)] sm:block" aria-hidden>{a.marks != null && a.maxMarks ? <span className="block h-full bg-[var(--text-primary)]" style={{ width: `${pct(a)}%` }} /> : null}</span>
                    <span className="shrink-0 text-right font-num text-sm font-extrabold text-[var(--text-primary)]">{a.marks != null ? `${Math.round(a.marks * 100) / 100}${a.maxMarks ? ` / ${a.maxMarks}` : ""}` : "Not scored"}</span>
                    <ArrowRight className="hidden h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform group-hover:translate-x-0.5 sm:block" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          )}
      </section>
    </div>
  );
}
