"use client";

/**
 * SQL: ten exercises on one sample shop database. Write a query; Check runs it and the reference answer on the same data and
 * compares the rows. Exercises on the left, the question, editor, result and hint on the right.
 */
import { useState } from "react";
import { Check, Eye, Loader2, Play, X } from "lucide-react";
import { ivPost } from "@/components/interview/interview-gate";
import { SQL_EXERCISES, SQL_SETUP, toSqlite } from "@/lib/interview/sql-exercises";

type R = { exit: number; compileError: string; stdout: string; stderr: string } | { error: string };
const exec = async (q: string): Promise<R> => {
  const r = await fetch("/api/interview/run", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lang: "sql", code: SQL_SETUP + "\n" + toSqlite(q) }) });
  return (await r.json()) as R;
};
const rows = (r: R) => ("exit" in r ? r.stdout.replace(/\r/g, "").split("\n").filter(Boolean) : []);
const errOf = (r: R) => ("error" in r ? r.error : r.compileError || r.stderr);
const TABLES = [["Customer", "CustomerId, Name, City"], ["Orders", "OrderId, CustomerId, OrderDate, Total"], ["OrderLine", "OrderId, Line, Product, Qty, Price"]];

export default function SqlPage() {
  const [i, setI] = useState(0);
  const [q, setQ] = useState("");
  const [out, setOut] = useState<R | null>(null);
  const [verdict, setVerdict] = useState<null | { ok: boolean; note: string }>(null);
  const [busy, setBusy] = useState(false);
  const [reveal, setReveal] = useState(false);
  const [solved, setSolved] = useState<Set<string>>(new Set());
  const ex = SQL_EXERCISES[i];

  const pick = (n: number) => { setI(n); setQ(""); setOut(null); setVerdict(null); setReveal(false); };
  const run = async () => { setBusy(true); setVerdict(null); setOut(await exec(q)); setBusy(false); };
  const check = async () => {
    setBusy(true); setVerdict(null);
    const [mine, ref] = await Promise.all([exec(q), exec(ex.ref)]); setOut(mine);
    let ok = false, note = "";
    if (errOf(mine)) note = "Your query has an error.";
    else {
      const a = rows(mine), b = rows(ref);
      ok = ex.ordered ? a.join("\n") === b.join("\n") : [...a].sort().join("\n") === [...b].sort().join("\n");
      note = ok ? "Correct. Same rows as the reference." : a.length !== b.length ? `Your query returned ${a.length} rows; ${b.length} expected.` : "Right number of rows, but some values or the order differ.";
    }
    setVerdict({ ok, note }); if (ok) setSolved((s) => new Set(s).add(ex.id));
    void ivPost({ attempt: { kind: "sql", id: ex.id, ok, detail: { note, q: ex.title, err: errOf(mine).slice(0, 200) } } });
    setBusy(false);
  };
  const onKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && q.trim()) { e.preventDefault(); void check(); } };

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-3 lg:grid-cols-[17rem_minmax(0,1fr)]">
      <aside className="ivs-sheet self-start overflow-hidden lg:sticky lg:top-[var(--sticky-top,0px)]" aria-label="Exercises">
        <div className="flex items-baseline justify-between px-4 pb-2 pt-4"><h1 className="text-[17px] font-semibold">SQL</h1><span className="iv-num text-xs text-[var(--iv-ink-3)]">{solved.size}/{SQL_EXERCISES.length} solved</span></div>
        <ol className="pb-1.5">{SQL_EXERCISES.map((e, n) => (
          <li key={e.id}><button type="button" onClick={() => pick(n)} aria-current={n === i ? "true" : undefined} className={`flex w-full items-center gap-2.5 px-4 py-2 text-left text-sm ${n === i ? "bg-[var(--iv-well)] font-semibold [box-shadow:inset_2px_0_0_var(--iv-ink)]" : "ivs-row text-[var(--iv-ink-2)]"}`}>
            {solved.has(e.id) ? <Check className="h-3.5 w-3.5 shrink-0 text-[var(--iv-ready)]" aria-label="Solved" /> : <span className="iv-num w-3.5 shrink-0 text-xs text-[var(--iv-ink-3)]">{n + 1}</span>}<span className="truncate">{e.title}</span>
          </button></li>))}</ol>
      </aside>

      <div className="min-w-0 space-y-3">
        <section className="ivs-sheet overflow-hidden" aria-label={ex.title}>
          <div className="px-5 pb-4 pt-5 sm:px-7">
            <p className="ivs-label">Exercise <span className="iv-num">{i + 1}</span> of <span className="iv-num">{SQL_EXERCISES.length}</span></p>
            <h2 className="mt-0.5 text-[22px] font-semibold leading-snug tracking-[-0.012em]">{ex.title}</h2>
            <p className="mt-1.5 text-[15px] text-[var(--iv-ink)]">{ex.ask}</p>
          </div>
          <dl className="grid gap-x-6 gap-y-1 border-t border-[var(--iv-rule)] bg-[var(--iv-rail)] px-5 py-2.5 text-xs sm:grid-cols-3 sm:px-7">{TABLES.map(([t, c]) => <div key={t}><dt className="inline font-semibold">{t}</dt> <dd className="font-mono inline text-[var(--iv-ink-3)]">({c})</dd></div>)}</dl>
        </section>

        <section className="ivs-sheet overflow-hidden focus-within:border-[var(--iv-rule-strong)]" aria-label="Your query">
          <textarea value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} spellCheck={false} placeholder="SELECT ..." aria-label="SQL query" className="font-mono block h-44 w-full resize-y bg-transparent px-5 py-4 text-[13px] leading-relaxed outline-none focus-visible:!outline-none placeholder:text-[var(--iv-ink-3)] sm:px-7" />
          <div className="flex flex-wrap items-center gap-2 border-t border-[var(--iv-rule)] bg-[var(--iv-rail)] px-5 py-2.5 sm:px-7">
            <button type="button" onClick={() => setReveal((v) => !v)} aria-expanded={reveal} className="pill-soft !h-10 text-sm"><Eye className="h-4 w-4" aria-hidden />{reveal ? "Hide the hint" : "Hint and answer"}</button>
            <span className="ml-auto flex gap-2">
              <button type="button" disabled={busy || !q.trim()} onClick={() => void run()} className="pill-soft !h-10 text-sm">{busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}Run</button>
              <button type="button" disabled={busy || !q.trim()} onClick={() => void check()} className="btn-main !h-10 text-sm"><Check className="h-4 w-4" aria-hidden />Check<span className="iv-num hidden text-xs opacity-70 sm:inline">Ctrl+Enter</span></button>
            </span>
          </div>
        </section>

        {(verdict || out) && (
          <section className="ivs-sheet overflow-hidden" aria-live="polite" aria-label="Result">
            {verdict && <p role="status" className={`flex items-center gap-2 px-5 py-3 text-sm font-medium sm:px-7 ${verdict.ok ? "text-[var(--iv-ready)]" : "text-[var(--iv-critical)]"}`}>{verdict.ok ? <Check className="h-4 w-4" aria-hidden /> : <X className="h-4 w-4" aria-hidden />}{verdict.note}</p>}
            {out && <pre className={`font-mono overflow-auto bg-[color-mix(in_srgb,var(--iv-rail)_60%,transparent)] px-5 py-4 text-[13px] sm:px-7 ${verdict ? "border-t border-[var(--iv-rule)]" : ""} ${errOf(out) ? "text-[var(--iv-critical)]" : ""}`}>{errOf(out) ? errOf(out) : rows(out).join("\n") || "(no rows)"}</pre>}
          </section>
        )}

        {reveal && (
          <section className="ivs-sheet divide-y divide-[var(--iv-rule)] overflow-hidden text-sm" aria-label="Hint and answer">
            <p className="px-5 py-3 sm:px-7"><span className="font-semibold">Hint.</span> {ex.hint}</p>
            <div className="px-5 py-3 sm:px-7"><p className="font-semibold">Answer (SQLite, runs here)</p><pre className="font-mono mt-1.5 overflow-auto text-[13px]">{ex.ref}</pre></div>
            <p className="px-5 py-3 sm:px-7"><span className="font-semibold">SQL Server.</span> {ex.tsql}</p>
          </section>
        )}
        <p className="px-1 text-xs text-[var(--iv-ink-3)]">Runs on SQLite. A small translator accepts dbo., [brackets], ISNULL, LEN, GETDATE and SELECT TOP n. T-SQL-only features (variables, temp tables, MERGE, PIVOT) are not available here; the SQL Server notes show the difference.</p>
      </div>
    </div>
  );
}
