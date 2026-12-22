"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { plainTitle } from "@/lib/text/plain-title";
import { getCurrentBranch } from "@/lib/branch/current";
import Link from "next/link";
import { createPortal } from "react-dom";
import { QuestionRepository } from "@/lib/repository/question-repository";
import { challengeTitle } from "@/lib/exam/weekly-challenge";
import { motion, AnimatePresence, LayoutGroup } from "motion/react";
import { CustomDropdown } from "@/components/ui/custom-dropdown";
import { useAnalyticsStore } from "@/store/use-analytics-store";
import { useDataStore } from "@/store/use-data-store";
import { ProCrown } from "@/components/brand/pro-crown";
import { Trophy, X, ArrowUp, ArrowDown, Leaf as Sparkles, Medal, Loader2, Lock } from "lucide-react";
import { useAuthStore } from "@/store/use-auth-store";
import { useToastStore } from "@/store/use-toast-store";
import { serverNow } from "@/lib/time/server-time";

type Row = { rank: number; prev_rank: number | null; display_name: string; score: number; is_me: boolean; total: number; tests?: number; percentile?: number };
type Mock = { id: string; title: string; results_at: string };
type Tab = "practice" | "mock" | "challenge";
type Scope = "all" | "subject" | "college";

const SEEN_KEY = "renyxera_seen_results_at";
const OPEN_EVENT = "renyxera:open-leaderboard";
/** Opens the navbar leaderboard panel from anywhere (e.g. the Mocks page). */
export const openLeaderboard = () => window.dispatchEvent(new Event(OPEN_EVENT));
const readSeen = () => { try { return localStorage.getItem(SEEN_KEY) ?? ""; } catch { return ""; } };
const writeSeen = (v: string) => { try { localStorage.setItem(SEEN_KEY, v); } catch { /* private mode */ } };

/**
 * Navbar Leaderboard: animated trophy that lights up (dot + one-time toast) when new
 * All-India Mock results are published, and a panel with two boards — weekly Practice and
 * Mocks — where rows start in last period's order and then slide to their new places, with
 * ▲/▼ badges for who moved.
 */
export function LeaderboardButton({ bare = false }: { bare?: boolean } = {}) {
  const user = useAuthStore((s) => s.user);
  const toast = useToastStore((s) => s.show);
  const [open, setOpen] = useState(false);
  const [released, setReleased] = useState<Mock[]>([]);
  const [fresh, setFresh] = useState(false);
  const toasted = useRef(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const loadMocks = useCallback(async () => {
    try {
      const { createClient } = await import("@/lib/supabase/client");
      const { data } = await createClient().from("mock_events").select("id,title,results_at").eq("branch_code", getCurrentBranch()).order("results_at", { ascending: false }).limit(20);
      const now = serverNow();
      const list = ((data as Mock[]) ?? []).filter((m) => Date.parse(m.results_at) <= now);
      setReleased(list);
      const latest = list[0];
      const seen = readSeen();
      if (latest && latest.results_at > seen) {
        setFresh(true);
        // First visit ever: just remember, don't announce old results.
        if (!seen) writeSeen(latest.results_at);
        else if (!toasted.current) { toasted.current = true; toast(`Results are out: ${latest.title.replace(/\s[\u2014\u2013]\s.*/, "")}. Open the leaderboard to see your rank.`, "success"); }
      }
      // Light up the moment the next results are released while the app is open.
      const next = ((data as Mock[]) ?? []).map((m) => Date.parse(m.results_at)).filter((t) => t > now).sort((a, b) => a - b)[0];
      return next && next - now < 24 * 3600_000 ? next - now : null;
    } catch { return null; }
  }, [toast]);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const run = async () => {
      const wait = await loadMocks();
      if (wait !== null) timer = setTimeout(run, wait + 2000);
    };
    void run();
    return () => clearTimeout(timer);
  }, [loadMocks]);

  const openPanel = useCallback(() => {
    setOpen(true);
    if (released[0]) writeSeen(released[0].results_at);
    setFresh(false);
  }, [released]);
  useEffect(() => {
    window.addEventListener(OPEN_EVENT, openPanel);
    return () => window.removeEventListener(OPEN_EVENT, openPanel);
  }, [openPanel]);

  return (
    <>
      <motion.button
        onClick={openPanel}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className={`${bare ? "hidden " : ""}nav-act z-10 relative p-2 transition-colors cursor-pointer group ${
          open ? "lb-open !bg-[#0f6b4a] text-white" : fresh ? "lb-open !bg-[#0f6b4a] text-white" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        }`}
        aria-label={fresh ? "Leaderboard: new results published" : "Leaderboard"}
        title={fresh ? "New results published" : "Leaderboard"}
      >
        <motion.span
          className="block"
          animate={fresh ? { rotate: [0, -14, 12, -8, 6, 0], y: [0, -2, 0] } : { rotate: 0 }}
          transition={fresh ? { duration: 1.1, repeat: Infinity, repeatDelay: 2.2 } : { duration: 0.2 }}
        >
          <Trophy className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-12" />
        </motion.span>
        {/* Glint that sweeps across on hover (clipped to the button; the dot is not) */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-lg overflow-hidden">
        </span>
        {fresh && (
          <span className="absolute top-0.5 right-0.5 flex w-2.5 h-2.5">
            <span className="absolute inset-0 rounded-full bg-rose-500 animate-ping opacity-75" />
            <span className="relative w-2.5 h-2.5 rounded-full bg-rose-500 border border-[var(--surface)]" />
          </span>
        )}
      </motion.button>
      {/* Portalled to <body>: the navbar is its own containing block, which would pin the
          panel to the navbar instead of the screen. */}
      {mounted && createPortal(
        <AnimatePresence>
          {open && <LeaderboardPanel key="lb" mocks={released} signedIn={!!user} onClose={() => setOpen(false)} />}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}

function Movement({ rank, prev, onDark = false }: { rank: number; prev: number | null; onDark?: boolean }) {
  if (onDark) {
    const d = prev === null ? null : prev - rank;
    return (
      <span className="inline-flex items-center gap-1 font-mono text-[10px] font-extrabold uppercase tracking-[.08em] text-[#4af5bf]">
        {d === null ? <><Sparkles className="w-3 h-3" /> New entry</> : d > 0 ? <><ArrowUp className="w-3 h-3" /> {d}</> : d < 0 ? <><ArrowDown className="w-3 h-3" /> {-d}</> : "Same"}
      </span>
    );
  }
  if (prev === null) return <span className="inline-flex items-center gap-0.5 text-[10px] font-black uppercase text-sky-600 dark:text-sky-400"><Sparkles className="w-3 h-3" />New</span>;
  const d = prev - rank;
  if (d === 0) return <span className="text-[11px] font-bold text-[var(--text-muted)]">–</span>;
  const up = d > 0;
  return (
    <motion.span
      initial={{ opacity: 0, y: up ? 6 : -6, scale: 0.6 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.9, type: "spring", stiffness: 420, damping: 18 }}
      className={`inline-flex items-center gap-0.5 text-[11px] font-black font-num ${up ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}
    >
      {up ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}{Math.abs(d)}
    </motion.span>
  );
}

function LeaderboardPanel({ mocks, signedIn, onClose }: { mocks: Mock[]; signedIn: boolean; onClose: () => void }) {
  const [tab, setTab] = useState<Tab>(mocks.length ? "mock" : "practice");
  const [mockId, setMockId] = useState<string | null>(mocks[0]?.id ?? null);
  const [rows, setRows] = useState<Row[] | null>(null);
  const [tiers, setTiers] = useState<Record<string, "plus" | "pro">>({});
  const [settled, setSettled] = useState(false);
  const [scope, setScope] = useState<Scope>("all");
  // The subject list comes from the question bank, which may still be loading when the panel first opens: recompute once it is ready.
  const bankReady = useDataStore((s) => s.isInitialized);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const subjects = useMemo(() => { try { return QuestionRepository.getAvailableSubjects(); } catch { return []; } }, [bankReady]);
  const [subject, setSubject] = useState<string>("");
  // Start on the subject the student has practised most (not the first one alphabetically), so the board is not empty by default.
  const mostPractised = useAnalyticsStore((s) => s.dashboardMetrics?.subjectPerformance?.slice().sort((a, b) => b.attempted - a.attempted)[0]?.subject);
  useEffect(() => {
    if (subject || !subjects.length) return;
    setSubject(mostPractised && subjects.includes(mostPractised) ? mostPractised : subjects[0]);
  }, [subjects, subject, mostPractised]);

  useEffect(() => {
    let cancelled = false;
    setRows(null); setSettled(false);
    (async () => {
      const { createClient } = await import("@/lib/supabase/client");
      const sb = createClient();
      let data: unknown = [];
      if (tab === "mock") {
        data = mockId ? (await sb.rpc("mock_leaderboard_moves", { p_mock: mockId, p_limit: 50 })).data : [];
      } else if (tab === "challenge") {
        data = (await sb.rpc("board", { p_scope: "challenge", p_key: challengeTitle(), p_days: 7, p_limit: 50, p_branch: getCurrentBranch() })).data;
      } else {
        if (scope === "subject" && !subject) { setRows([]); return; }
        const r = await sb.rpc("board", { p_scope: scope, p_key: scope === "subject" ? subject : null, p_days: 7, p_limit: 50, p_branch: getCurrentBranch() });
        // Before migration 0016 only the overall board exists.
        data = r.error && scope === "all" ? (await sb.rpc("practice_leaderboard", { p_days: 7, p_limit: 50, p_branch: getCurrentBranch() })).data : r.data;
      }
      if (cancelled) return;
      const list = (data as Row[]) ?? [];
      if (list.length) void sb.rpc("tiers_for_labels", { p_labels: list.map((x) => x.display_name) }).then(({ data: t }) => {
        if (!cancelled && Array.isArray(t)) setTiers(Object.fromEntries(t.map((x: { label: string; tier: "plus" | "pro" }) => [x.label, x.tier])));
      });
      setRows(list.map((r) => ({ ...r, rank: Number(r.rank), prev_rank: r.prev_rank === null ? null : Number(r.prev_rank), total: Number(r.total) })));
      // Show last period's order first, then let everyone slide to where they are now.
      setTimeout(() => { if (!cancelled) setSettled(true); }, 650);
    })();
    return () => { cancelled = true; };
  }, [tab, mockId, scope, subject]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const ordered = useMemo(() => {
    if (!rows) return [];
    if (settled) return rows;
    // Before settling: previous order (newcomers after everyone who had a rank).
    return [...rows].sort((a, b) => (a.prev_rank ?? 1e9) - (b.prev_rank ?? 1e9) || a.rank - b.rank);
  }, [rows, settled]);
  const me = rows?.find((r) => r.is_me);
  const mock = mocks.find((m) => m.id === mockId);

  const sub = tab === "practice" ? (scope === "subject" ? `${subject} · marks this week` : scope === "college" ? "Your college · marks this week" : "Marks scored in practice · last 7 days") : tab === "challenge" ? `${challengeTitle()} · best score` : mock ? plainTitle(mock.title) : "All-India Mock";
  const TABS: { id: Tab; label: string }[] = [{ id: "mock", label: "All-India Mock" }, { id: "practice", label: "Practice" }, { id: "challenge", label: "Challenge" }];
  const SCOPES: { id: Scope; label: string }[] = [{ id: "all", label: "Overall" }, { id: "subject", label: "By subject" }, { id: "college", label: "My college" }];

  return (
    <div className="fixed inset-0 z-[300] flex items-end sm:items-start sm:justify-end sm:p-4 sm:pt-20">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-transparent" />
      <motion.section
        role="dialog" aria-label="Leaderboard"
        initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
        className="lb-panel relative flex max-h-[88dvh] w-full flex-col overflow-hidden border-2 border-[var(--text-primary)] bg-[var(--background)] sm:w-[480px]"
      >
        <div className="lb-head relative shrink-0 bg-[#08110d] px-5 pb-4 pt-4 text-[#f0eee3]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="flex items-center gap-2 font-mono text-[10.5px] font-extrabold uppercase tracking-[.2em] text-[#4af5bf]"><Trophy className="h-3.5 w-3.5" aria-hidden /> Leaderboard</p>
              <h2 className="mt-1.5 font-display text-[26px] font-extrabold leading-[1.05] tracking-[-0.03em]">{tab === "mock" ? "All-India rank" : tab === "challenge" ? "Weekly challenge" : "This week's marks"}</h2>
              <p className="mt-1 truncate text-xs text-[#f0eee3]/70">{sub}</p>
            </div>
            {me ? (
              <div className="shrink-0 border-2 border-[#4af5bf] px-3 py-1.5 text-right" aria-label={`Your rank ${me.rank}`}>
                <p className="font-mono text-[9.5px] font-extrabold uppercase tracking-[.18em] text-[#4af5bf]">You</p>
                <p className="font-display text-3xl font-extrabold leading-none tabular-nums">#{me.rank}</p>
                <div className="mt-1 flex justify-end"><Movement rank={me.rank} prev={me.prev_rank} onDark /></div>
              </div>
            ) : null}
            <button onClick={onClose} aria-label="Close leaderboard" className="lb-x grid h-9 w-9 shrink-0 cursor-pointer place-items-center border-2 border-[#f0eee3]/70 text-[#f0eee3] transition-colors hover:bg-[#f0eee3] hover:text-[#08110d]"><X className="h-4 w-4" /></button>
          </div>
          <div role="tablist" aria-label="Board" className="relative mt-4 grid grid-cols-3 border-2 border-[#f0eee3]/70">
            {TABS.map((t) => (
              <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className="relative cursor-pointer px-1 py-2 font-mono text-[10.5px] font-extrabold uppercase tracking-[.1em]">
                {tab === t.id && <motion.span layoutId="lb-tab" className="absolute inset-0 bg-[#4af5bf]" transition={{ type: "spring", stiffness: 520, damping: 38 }} />}
                <span className={`relative ${tab === t.id ? "text-[#08110d]" : "text-[#f0eee3]/80"}`}>{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        {tab === "practice" && (
          <div className="shrink-0 space-y-2 border-b-2 border-[var(--text-primary)] bg-[var(--surface-secondary)] px-4 py-3">
            <div role="radiogroup" aria-label="Scope" className="grid grid-cols-3 border-2 border-[var(--text-primary)] bg-[var(--surface)]">
              {SCOPES.map((sc) => (
                <button key={sc.id} role="radio" aria-checked={scope === sc.id} onClick={() => setScope(sc.id)} className={`cursor-pointer py-1.5 font-mono text-[10.5px] font-extrabold uppercase tracking-[.08em] transition-colors ${scope === sc.id ? "bg-[#0f6b4a] text-white" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`}>{sc.label}</button>
              ))}
            </div>
            {scope === "subject" && subjects.length > 0 && (
              <div className="lb-sub"><CustomDropdown value={subject} onChange={setSubject} options={subjects.map((sb) => ({ value: sb, label: sb }))} placeholder="Choose a subject" /></div>
            )}
          </div>
        )}

        {tab === "mock" && mocks.length > 1 && (
          <div role="radiogroup" aria-label="Mock" className="no-scrollbar flex shrink-0 gap-2 overflow-x-auto border-b-2 border-[var(--text-primary)] bg-[var(--surface-secondary)] px-4 py-3">
            {mocks.map((m) => {
              const on = m.id === mockId;
              const short = /#\s*\d+/.exec(m.title)?.[0] ?? plainTitle(m.title).slice(0, 14);
              return <button key={m.id} role="radio" aria-checked={on} onClick={() => setMockId(m.id)} title={plainTitle(m.title)} className={`shrink-0 cursor-pointer border-2 border-[var(--text-primary)] px-3 py-1.5 font-mono text-[10.5px] font-extrabold uppercase tracking-[.08em] transition-colors ${on ? "bg-[#0f6b4a] text-white" : "bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--surface-secondary)]"}`}>{short}</button>;
            })}
          </div>
        )}

        <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto">
          {!signedIn && tab === "practice" && scope !== "all" ? (
            <div className="px-6 py-10 text-center">
              <Lock className="mx-auto h-7 w-7 text-[#0f6b4a]" />
              <p className="mt-2 text-sm font-extrabold text-[var(--text-primary)]">Sign in to see {scope === "subject" ? "subject" : "college"} boards</p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">They rank you among students in the same subject or college.</p>
            </div>
          ) : rows === null ? (
            <ol aria-busy="true" aria-label="Loading the board">{[0, 1, 2, 3, 4].map((i) => <li key={i} className="flex items-center gap-3 border-b border-[color-mix(in_srgb,var(--text-primary)_18%,transparent)] px-4 py-3"><span className="h-5 w-7 animate-pulse bg-[var(--text-primary)]/10" /><span className="h-4 flex-1 animate-pulse bg-[var(--text-primary)]/10" /><span className="h-5 w-10 animate-pulse bg-[var(--text-primary)]/10" /></li>)}</ol>
          ) : rows.length === 0 ? (
            <div className="px-6 py-10 text-center">
              <p aria-hidden className="font-display text-[88px] font-extrabold leading-none tracking-[-0.06em] text-[var(--text-primary)]/10">00</p>
              <p className="-mt-3 text-sm font-semibold text-[var(--text-primary)]">
              {tab === "mock" ? (mocks.length ? "No ranked attempts in this mock." : "Mock ranks appear here when the first results are published.")
                : tab === "challenge" ? <>Nobody has taken this week&apos;s challenge yet. <Link href="/mocks#challenge" onClick={onClose} className="font-extrabold text-[#0f6b4a] underline underline-offset-4 dark:text-[#4af5bf]">Take it</Link></>
                : scope === "college" ? "Add your college in Profile → Personal info to see classmates here."
                : scope === "subject" ? (subject ? `No marks in ${subject} this week yet. Practise it to get on this board.` : "Subjects are still loading. Try again in a moment.")
                : signedIn ? "No practice scored this week yet. Take a test to get on the board." : "Sign in and take a test to join the board."}
              </p>
              {signedIn || tab !== "practice" ? null : <Link href="/login" onClick={onClose} className="mt-4 inline-flex h-10 items-center border-2 border-[var(--text-primary)] bg-[#0f6b4a] px-4 font-mono text-[11px] font-extrabold uppercase tracking-[.1em] text-white shadow-[3px_3px_0_var(--text-primary)]">Sign in</Link>}
            </div>
          ) : (
            <LayoutGroup>
              {settled && rows.length >= 3 && (
                <div className="grid grid-cols-3 items-end gap-0 border-b-2 border-[var(--text-primary)] bg-[var(--surface-secondary)] px-4 pt-4" aria-label="Top three">
                  {[rows[1], rows[0], rows[2]].map((r, i) => {
                    const place = [2, 1, 3][i]; const h = place === 1 ? "h-24" : place === 2 ? "h-16" : "h-12";
                    return (
                      <div key={r.display_name + place} className="flex min-w-0 flex-col items-center px-1">
                        <p className="max-w-full truncate text-center text-[12px] font-extrabold text-[var(--text-primary)]">{r.display_name}</p>
                        <p className="font-display text-lg font-extrabold tabular-nums text-[var(--text-primary)]">{r.score}</p>
                        <motion.div initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} style={{ transformOrigin: "bottom" }} transition={{ duration: 0.4, delay: 0.06 * i, ease: [0.23, 1, 0.32, 1] }} className={`${h} grid w-full place-items-start border-2 border-b-0 border-[var(--text-primary)] pt-1.5 text-center font-display text-2xl font-extrabold ${place === 1 ? "bg-[#0f6b4a] text-white" : "bg-[var(--surface)] text-[var(--text-primary)]"}`}>{place}</motion.div>
                      </div>
                    );
                  })}
                </div>
              )}
              <ol>
                {ordered.map((r) => (
                  <motion.li
                    layout
                    key={`${r.display_name}-${r.rank}-${r.score}`}
                    transition={{ layout: { type: "spring", stiffness: 260, damping: 30 } }}
                    data-rank={settled && r.rank <= 3 ? r.rank : undefined}
                    className={`lb-row relative flex items-center gap-3 border-b border-[color-mix(in_srgb,var(--text-primary)_18%,transparent)] px-4 py-2.5 ${r.is_me ? "bg-[color-mix(in_srgb,#4af5bf_22%,var(--surface))] shadow-[inset_4px_0_0_#0f6b4a]" : r.rank <= 3 && settled ? "bg-[var(--surface)]" : ""}`}
                  >
                    <span className={`w-10 shrink-0 font-display text-[22px] font-extrabold leading-none tracking-[-0.03em] tabular-nums ${settled && r.rank === 1 ? "text-[#0f6b4a] dark:text-[#4af5bf]" : "text-[var(--text-primary)]"}`}>{String(r.rank).padStart(2, "0")}</span>
                    <span className="min-w-0 flex-1 truncate text-sm font-semibold text-[var(--text-primary)]">
                      {r.display_name}{tiers[r.display_name] && <span title={tiers[r.display_name] === "pro" ? "Topper member" : "Rank member"} className="relative ml-1 inline-block h-[21px] w-7 align-middle"><ProCrown metal={tiers[r.display_name] === "pro" ? "gold" : "silver"} className="is-inline !h-[21px] !w-7" /></span>}{r.is_me && <span className="ml-1.5 border border-[#0f6b4a] px-1 font-mono text-[9px] font-extrabold uppercase tracking-[.1em] text-[#0f6b4a] dark:border-[#4af5bf] dark:text-[#4af5bf]">You</span>}
                    </span>
                    <span className="w-10 text-right">{settled && <Movement rank={r.rank} prev={r.prev_rank} />}</span>
                    <span className="w-14 text-right font-display text-lg font-extrabold tabular-nums text-[var(--text-primary)]">{r.score}</span>
                  </motion.li>
                ))}
              </ol>
            </LayoutGroup>
          )}
        </div>

        <div className="flex shrink-0 items-center justify-between gap-3 border-t-2 border-[var(--text-primary)] bg-[var(--surface-secondary)] px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[.08em] text-[var(--text-secondary)]">
          <span>{tab === "mock" ? "On-time, unflagged attempts · equal marks share a rank" : "Display name is set on any leaderboard page"}</span>
          {tab === "mock" && mockId && <Link href={`/mocks/results?id=${mockId}`} onClick={onClose} className="shrink-0 font-extrabold text-[#0f6b4a] underline underline-offset-4 dark:text-[#4af5bf]">Full results</Link>}
        </div>
      </motion.section>
    </div>
  );
}
