"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useAuthStore } from "@/store/use-auth-store";
import { useToastStore } from "@/store/use-toast-store";
import { useGoalPlan } from "@/lib/goals/use-goal-plan";
import { effectiveTargetYear } from "@/lib/goals/exam-year";
import { NumberStepper } from "@/components/ui/number-stepper";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Target, X, RotateCcw, Leaf as Sparkles, Check, Play, ListChecks, Search, ArrowRight } from "lucide-react";
import { CountUp } from "@/components/ui/interactive";
import {
  ComposedChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  ResponsiveContainer, ReferenceLine, ReferenceDot,
} from "recharts";
import { useGoalSliderStore, GOAL_SLIDER_DEFAULT_PERCENT } from "@/store/use-goal-slider-store";
import { useDataStore } from "@/store/use-data-store";
import { useExamStore } from "@/store/use-exam-store";
import { useExamRuntimeStore } from "@/store/use-exam-runtime-store";
import { QuestionRepository } from "@/lib/repository/question-repository";
import {
  computeTopicFrequencies, computeGoalSliderCurve, computeGoalSliderResult, filterOfficialQuestions,
  type TopicFrequency,
} from "@/lib/analytics/goal-slider-engine";

const topicKey = (t: { subject: string; topic: string }) => `${t.subject}::${t.topic}`;

function formatStudyTime(seconds: number): string {
  const hours = seconds / 3600;
  if (hours < 1) return `${Math.round(seconds / 60)}m`;
  return `${hours.toFixed(1)}h`;
}

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[var(--surface)] border border-[var(--border)] rounded-none px-3 py-2 shadow-xl text-xs pointer-events-none">
      <p className="font-bold text-[var(--text-primary)] mb-1">{label} topics selected</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} style={{ color: p.stroke }} className="font-semibold">
          {p.name}: {p.value.toFixed(1)}%
        </p>
      ))}
    </div>
  );
}

export function GoalSliderPanel({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const { isInitialized } = useDataStore();
  const { targetPercent, loaded, load, setTargetPercent, reset } = useGoalSliderStore();
  const [draftPercent, setDraftPercent] = useState(targetPercent);
  const [isDragging, setIsDragging] = useState(false);
  const draftPercentRef = useRef(draftPercent);
  const [manualOverrides, setManualOverrides] = useState<Record<string, boolean>>({});
  const [launchCount, setLaunchCount] = useState(65);
  const [isLaunching, setIsLaunching] = useState(false);
  const [topicQuery, setTopicQuery] = useState("");
  // The chart mounts one frame after the dialog, so the frame (title, numbers, presets) is on screen at once instead of waiting for the chart to draw.
  const [chartReady, setChartReady] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- deliberate: paint the dialog first, then the chart
  useEffect(() => { const id = requestAnimationFrame(() => setChartReady(true)); return () => cancelAnimationFrame(id); }, []);

  // Goals engine (4E-2): when the profile has a target rank, recommend a focus % from it.
  // The slider stays a manual override; "Apply" just moves it to the recommendation.
  const profile = useAuthStore((s) => s.profile);
  const goalRank = profile?.target_rank && profile.target_rank > 0 ? profile.target_rank : null;
  const { plan: goalPlan } = useGoalPlan({
    targetRank: goalRank,
    targetYear: effectiveTargetYear(profile?.target_year),
    dailyHours: profile?.daily_study_hours ?? 2,
  });

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (loaded) {
      setDraftPercent(targetPercent);
      draftPercentRef.current = targetPercent;
    }
  }, [loaded, targetPercent]);

  const officialQuestions = useMemo(() => {
    if (!isInitialized) return [];
    return filterOfficialQuestions(QuestionRepository.getAllQuestions());
  }, [isInitialized]);

  const ranked = useMemo(() => computeTopicFrequencies(officialQuestions), [officialQuestions]);
  const curve = useMemo(() => computeGoalSliderCurve(ranked), [ranked]);
  const result = useMemo(
    () => computeGoalSliderResult(officialQuestions, draftPercent),
    [officialQuestions, draftPercent]
  );

  const applyPercentFromLabel = (activeLabel: any) => {
    if (activeLabel == null || ranked.length === 0) return;
    const topicsSelected = Number(activeLabel);
    if (Number.isNaN(topicsSelected)) return;
    const percent = Math.min(100, Math.max(5, Math.round((topicsSelected / ranked.length) * 100)));
    setDraftPercent(percent);
    draftPercentRef.current = percent;
  };

  const handleChartMouseDown = (state: any) => {
    setIsDragging(true);
    applyPercentFromLabel(state?.activeLabel);
  };
  const handleChartMouseMove = (state: any) => {
    if (isDragging) applyPercentFromLabel(state?.activeLabel);
  };
  // Dragging/clicking the curve only previews a target; nothing is saved until the
  // learner presses "Set Focus Target" (explicit commit, easy to explore freely).
  const commitDrag = () => {
    setIsDragging(false);
  };
  const handleChartClick = (state: any) => {
    applyPercentFromLabel(state?.activeLabel);
  };

  // Catch a mouse/touch release outside the chart's own bounds so a drag never gets "stuck".
  useEffect(() => {
    if (!isDragging) return;
    window.addEventListener("mouseup", commitDrag);
    window.addEventListener("touchend", commitDrag);
    return () => {
      window.removeEventListener("mouseup", commitDrag);
      window.removeEventListener("touchend", commitDrag);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDragging]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleReset = () => {
    setDraftPercent(GOAL_SLIDER_DEFAULT_PERCENT);
    draftPercentRef.current = GOAL_SLIDER_DEFAULT_PERCENT;
    setManualOverrides({});
    reset();
  };

  const handlePoint = curve[result.includedCount] ?? curve[curve.length - 1];

  // Algorithmic picks (from the current slider position) plus any manual check/uncheck the
  // student has made on top of it — this is what actually gets launched as a test.
  const includedKeySet = useMemo(
    () => new Set(result.includedTopics.map(topicKey)),
    [result.includedTopics]
  );
  const effectiveTopics = useMemo(
    () => ranked.filter((t) => manualOverrides[topicKey(t)] ?? includedKeySet.has(topicKey(t))),
    [ranked, manualOverrides, includedKeySet]
  );
  const effectiveKeySet = useMemo(() => new Set(effectiveTopics.map(topicKey)), [effectiveTopics]);

  const launchPool = useMemo(
    () => officialQuestions.filter((q) => effectiveKeySet.has(`${q.subject}::${q.topic}`)),
    [officialQuestions, effectiveKeySet]
  );

  // Stat tiles mirror whatever is actually checked (algorithmic pick + manual overrides),
  // not just the raw slider result, so they never disagree with the topic checklist below.
  const effectiveMarksCaptured = useMemo(() => {
    const totalMarks = ranked.reduce((sum, t) => sum + t.weightedMarks, 0);
    const capturedMarks = effectiveTopics.reduce((sum, t) => sum + t.weightedMarks, 0);
    return totalMarks > 0 ? (capturedMarks / totalMarks) * 100 : 0;
  }, [ranked, effectiveTopics]);

  const effectiveStudySeconds = useMemo(
    () => launchPool.reduce((sum, q) => sum + (q.marks || 1) * 108, 0),
    [launchPool]
  );

  const toggleTopic = (t: TopicFrequency) => {
    const key = topicKey(t);
    const currentlyChecked = manualOverrides[key] ?? includedKeySet.has(key);
    setManualOverrides((prev) => ({ ...prev, [key]: !currentlyChecked }));
  };

  const handleSelectAll = () => {
    const next: Record<string, boolean> = {};
    ranked.forEach((t) => { next[topicKey(t)] = true; });
    setManualOverrides(next);
  };
  const handleClearAll = () => {
    const next: Record<string, boolean> = {};
    ranked.forEach((t) => { next[topicKey(t)] = false; });
    setManualOverrides(next);
  };

  const handleLaunchTest = async () => {
    if (launchPool.length === 0 || isLaunching) return;
    setIsLaunching(true);
    try {
      const topicNames = Array.from(new Set(effectiveTopics.map((t) => t.topic)));
      useExamStore.getState().createDraft({
        examType: "CUSTOM_TEST",
        topics: topicNames,
        questionCount: Math.max(1, Math.min(launchCount, launchPool.length)),
        isAiGenerated: false,
        goalTag: {
          targetPercent: draftPercent,
          topicsCount: effectiveTopics.length,
          totalTopics: ranked.length,
          marksCaptured: effectiveMarksCaptured,
        },
      });
      const draft = useExamStore.getState().currentDraft;
      if (draft) {
        await useExamRuntimeStore.getState().startSession(draft);
        onClose();
        router.push("/exam/session");
      }
    } finally {
      setIsLaunching(false);
    }
  };

  const presets = [25, 50, 75, 100];
  const applyPercent = (p: number) => {
    setDraftPercent(p);
    draftPercentRef.current = p;
  };
  const isSaved = draftPercent === targetPercent;
  const saveTarget = async () => {
    await setTargetPercent(draftPercentRef.current);
    useToastStore.getState().show(`Focus Target set to ${draftPercentRef.current}% of the syllabus`);
  };
  const q = topicQuery.trim().toLowerCase();
  const syllabusShown = result.totalTopics > 0 ? (effectiveTopics.length / result.totalTopics) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-slate-950/55 backdrop-blur-md"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Focus Target"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        className="nav-cluster relative w-full max-w-6xl h-[90vh] flex flex-col overflow-hidden rounded-none border-2 border-[var(--rx-ink)] shadow-[0_30px_90px_-30px_rgba(8,17,13,0.6)]"
      >
        {/* Header: title, save state, close. Then one band with the two big numbers and the presets. */}
        <div className="relative shrink-0 bg-[var(--surface)] border-b-2 border-[var(--rx-ink)] text-[var(--text-primary)] focus-head">
          <div className="flex items-start justify-between gap-4 px-5 pt-4">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[var(--text-secondary)]">Focus target</p>
              <h2 className="mt-1 text-xl sm:text-2xl font-black leading-tight tracking-tight">Study what carries the marks.</h2>
              <p className="hidden sm:block mt-0.5 text-xs text-[var(--text-secondary)]">Topics are ranked from past papers, highest-yield first. Drag the curve or pick a preset, then set it.</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {/* Save lives in the header so it's always in reach — previewing (drag, presets, "Goal") never saves by itself. */}
              {isInitialized && ranked.length > 0 && (
                isSaved ? (
                  <span className="inline-flex h-9 items-center gap-1.5 border-2 border-[var(--rx-acc)] px-3 text-[11px] font-bold uppercase tracking-[.08em] text-[var(--rx-acc)]" title="This is your saved Focus target">
                    <Check className="w-3.5 h-3.5" /> <span className="font-num">{targetPercent}%</span><span className="hidden sm:inline">&nbsp;saved</span>
                  </span>
                ) : (
                  <button onClick={saveTarget} className="inline-flex h-9 cursor-pointer items-center gap-1.5 bg-[var(--rx-ink)] px-3 text-[11px] font-bold uppercase tracking-[.08em] text-[var(--rx-bg)] hover:bg-[var(--rx-acc)]">
                    <Target className="w-3.5 h-3.5" />
                    <span>Set <span className="font-num">{draftPercent}%</span><span className="hidden sm:inline"> as target</span></span>
                  </button>
                )
              )}
              <button onClick={onClose} className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border-2 border-[var(--rx-ink)] hover:bg-[var(--rx-ink)] hover:text-[var(--rx-bg)]" aria-label="Close">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {isInitialized && ranked.length > 0 && (
            <div className="mt-4 flex flex-col gap-4 border-t border-[var(--border)] px-5 py-4 md:flex-row md:items-end md:justify-between">
              <div className="flex items-end gap-x-6 gap-y-2 flex-wrap">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-[.16em] text-[var(--text-secondary)]">Study</span>
                  <CountUp value={Math.round(syllabusShown)} suffix="%" duration={0.5} className="text-4xl sm:text-5xl font-black leading-none tracking-tight" />
                  <span className="ml-1.5 text-xs font-medium text-[var(--text-secondary)]">of the syllabus</span>
                </div>
                <ArrowRight className="hidden sm:block w-6 h-6 text-[var(--text-muted)] mb-2" />
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-[.16em] text-[var(--text-secondary)]">Covers</span>
                  <CountUp value={effectiveMarksCaptured} decimals={1} suffix="%" duration={0.5} className="text-4xl sm:text-5xl font-black leading-none tracking-tight text-[var(--rx-acc)]" />
                  <span className="ml-1.5 text-xs font-medium text-[var(--text-secondary)]">of past-paper marks</span>
                </div>
              </div>
              <div className="flex items-stretch gap-0 w-full md:w-auto" role="group" aria-label="Presets">
                {presets.map((p) => (
                  <button key={p} onClick={() => applyPercent(p)} aria-pressed={draftPercent === p}
                    className={`h-10 min-w-0 flex-1 md:flex-none md:w-16 cursor-pointer border-2 border-[var(--rx-ink)] -ml-[2px] first:ml-0 text-sm font-bold font-num ${draftPercent === p ? "bg-[var(--rx-ink)] text-[var(--rx-bg)]" : "bg-transparent text-[var(--text-primary)] sq-hover"}`}>
                    {p}%
                  </button>
                ))}
                {goalPlan?.hasTarget && goalRank && (
                  <button onClick={() => applyPercent(goalPlan.recommendedPercent)} title={`Recommended for AIR ${goalRank.toLocaleString()}`} aria-pressed={draftPercent === goalPlan.recommendedPercent}
                    className={`inline-flex h-10 flex-1 md:flex-none items-center justify-center gap-1 px-3 cursor-pointer border-2 border-[var(--rx-acc)] -ml-[2px] text-xs font-bold uppercase tracking-[.08em] ${draftPercent === goalPlan.recommendedPercent ? "bg-[var(--rx-acc)] text-white" : "text-[var(--rx-acc)] sq-hover"}`}>
                    <Sparkles className="w-3 h-3" /> Goal
                  </button>
                )}
                <button onClick={handleReset} title="Reset to the full syllabus" className="group ml-3 inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 px-1 text-[11px] font-bold uppercase tracking-[.08em] text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                  <RotateCcw className="w-3.5 h-3.5 transition-transform duration-500 group-hover:-rotate-[360deg]" /> Reset
                </button>
              </div>
            </div>
          )}
        </div>

        {!isInitialized || ranked.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 bg-[var(--surface)]">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}>
              <Target className="w-8 h-8 text-[var(--rx-acc)]" />
            </motion.div>
            <p className="text-sm font-medium text-[var(--text-muted)]">Ranking topics from past papers…</p>
          </div>
        ) : (
          <div className="flex-1 min-h-0 p-3 sm:p-4 flex flex-col lg:grid lg:grid-cols-5 gap-4 bg-[var(--surface)] overflow-y-auto lg:overflow-hidden custom-scrollbar">
            {/* Left: goal strip + chart + stats */}
            <div className="lg:col-span-3 shrink-0 lg:shrink lg:min-h-0 flex flex-col gap-3">
              {goalPlan?.hasTarget && goalRank && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="shrink-0 flex items-center gap-3 border-l-2 border-[var(--rx-acc)] bg-[var(--surface-secondary)] px-3.5 py-2.5"
                >
                  <span className="relative flex w-2.5 h-2.5 shrink-0">
                    <span className="relative w-2.5 h-2.5 bg-[var(--rx-acc)]" />
                  </span>
                  <p className="flex-1 min-w-0 text-xs text-[var(--text-secondary)] leading-snug">
                    Your goal <span className="font-semibold text-[var(--text-primary)]">AIR {goalRank.toLocaleString()}</span> needs about{" "}
                    <span className="font-num font-semibold text-[var(--text-primary)]">{Math.round(goalPlan.requiredMarks)}</span> marks →{" "}
                    <span className="font-num font-bold text-[var(--rx-acc)]">{goalPlan.recommendedPercent}%</span> of the syllabus recommended.
                  </p>
                  {draftPercent === goalPlan.recommendedPercent ? (
                    <span className="shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400"><Check className="w-3.5 h-3.5" /> Matches goal</span>
                  ) : (
                    <button
                      onClick={() => applyPercent(goalPlan.recommendedPercent)}
                      className="shrink-0 h-8 px-3 bg-[var(--rx-ink)] text-[var(--rx-bg)] text-[11px] font-bold uppercase tracking-[.08em] cursor-pointer hover:bg-[var(--rx-acc)]"
                    >
                      Apply
                    </button>
                  )}
                </motion.div>
              )}

              <div className="relative border-t-2 border-[var(--rx-ink)] bg-[var(--surface)] pt-3 h-[330px] lg:h-auto lg:flex-1 lg:min-h-[260px] shrink-0 lg:shrink flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-[.16em] text-[var(--text-secondary)]">Marks vs topics</span>
                  <span className="text-xs font-num font-bold text-[var(--rx-acc)]">{result.includedCount} topics in focus</span>
                </div>

                <div className="flex-1 min-h-[170px] select-none" style={{ cursor: isDragging ? "grabbing" : "grab" }}>
                  {chartReady && <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart
                      data={curve}
                      margin={{ top: 10, right: 12, bottom: 4, left: 4 }}
                      onMouseDown={handleChartMouseDown}
                      onMouseMove={handleChartMouseMove}
                      onMouseUp={commitDrag}
                      onTouchStart={handleChartMouseDown}
                      onTouchMove={handleChartMouseMove}
                      onTouchEnd={commitDrag}
                      onClick={handleChartClick}
                    >
                      <defs>
                        <linearGradient id="focusMarksFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#0f6b4a" stopOpacity={0.35} />
                          <stop offset="100%" stopColor="#0f6b4a" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="focusSyllabusFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#7a8a80" stopOpacity={0.22} />
                          <stop offset="100%" stopColor="#7a8a80" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.1} vertical={false} />
                      <XAxis dataKey="topicsSelected" stroke="var(--text-muted)" fontSize={10} tickLine={false} axisLine={false} interval={Math.max(0, Math.ceil(curve.length / 10) - 1)} />
                      <YAxis stroke="var(--text-muted)" fontSize={10} tickLine={false} axisLine={false} domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} interval={0} width={40} tickFormatter={(v) => `${v}%`} />
                      <RechartsTooltip content={<ChartTooltip />} cursor={{ stroke: "var(--border)", strokeWidth: 1, strokeDasharray: "4 4" }} />
                      <ReferenceLine x={result.includedCount} stroke="#7a8a80" strokeOpacity={0.6} strokeDasharray="4 4" />
                      <Area type="linear" dataKey="syllabusPercent" name="Syllabus Covered" stroke="#7a8a80" strokeWidth={2} fill="url(#focusSyllabusFill)" dot={false} isAnimationActive={false} />
                      <Area type="monotone" dataKey="marksPercent" name="Marks Covered" stroke="#0f6b4a" strokeWidth={2.5} fill="url(#focusMarksFill)" dot={false} isAnimationActive={false} />
                      <ReferenceDot x={handlePoint.topicsSelected} y={handlePoint.syllabusPercent} r={5} shape={(props: any) => <rect x={props.cx - 4} y={props.cy - 4} width={8} height={8} fill="#7a8a80" stroke="var(--surface)" strokeWidth={2} />} />
                      <ReferenceDot
                        x={handlePoint.topicsSelected}
                        y={handlePoint.marksPercent}
                        r={7}
                        shape={(props: any) => (
                          <g>
                            <rect x={props.cx - 12} y={props.cy - 12} width={24} height={24} fill="#0f6b4a" className="focus-handle-pulse" />
                            <rect x={props.cx - 7} y={props.cy - 7} width={14} height={14} fill="#0f6b4a" stroke="var(--surface)" strokeWidth={2.5} />
                          </g>
                        )}
                      />
                    </ComposedChart>
                  </ResponsiveContainer>}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 mt-2.5">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--rx-acc)]">
                      <span className="w-2.5 h-2.5 bg-[var(--rx-acc)]" /> Marks covered
                    </span>
                    <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text-secondary)]">
                      <span className="w-2.5 h-2.5 bg-[#7a8a80]" /> Syllabus covered
                    </span>
                  </div>
                </div>
              </div>

              {/* Four numbers in one strip, no cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 shrink-0 border-t border-[var(--border)]">
                <StatTile label="Topics selected" value={effectiveTopics.length} suffix={`/${result.totalTopics}`} />
                <StatTile label="Marks covered" value={effectiveMarksCaptured} decimals={1} suffix="%" />
                <StatTile label="PYQ questions" value={launchPool.length} suffix={`/${result.totalPyqQuestions}`} />
                <StatTile label="Study time" value={Math.round(effectiveStudySeconds / 3600)} suffix="h" />
              </div>
            </div>

            {/* Right: topic checklist + launch */}
            <div className="lg:col-span-2 shrink-0 lg:shrink h-[560px] lg:h-auto lg:min-h-0 flex flex-col border-t-2 border-[var(--rx-ink)] bg-[var(--surface)] overflow-hidden">
              <div className="shrink-0 px-4 pt-3 pb-2.5 border-b border-[var(--border-subtle)] space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[10px] font-bold uppercase tracking-[.16em] text-[var(--text-secondary)]">
                    Topics <span className="font-num text-[var(--text-muted)] font-semibold">{effectiveTopics.length}/{ranked.length}</span>
                  </h3>
                  <div className="flex items-center gap-1">
                    <button onClick={handleSelectAll} className="h-7 px-2.5 border border-[var(--border)] text-[11px] font-bold uppercase tracking-[.06em] text-[var(--rx-acc)] sq-hover cursor-pointer">All</button>
                    <button onClick={handleClearAll} className="h-7 px-2.5 border border-[var(--border)] text-[11px] font-bold uppercase tracking-[.06em] text-[var(--text-secondary)] sq-hover cursor-pointer">None</button>
                  </div>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[var(--text-muted)]" />
                  <input
                    value={topicQuery}
                    onChange={(e) => setTopicQuery(e.target.value)}
                    placeholder="Search topics or subjects…" aria-label="Search topics or subjects…"
                    className="w-full pl-8 pr-3 py-2 border border-[var(--border)] bg-[var(--surface)] text-xs font-medium text-[var(--text-primary)] placeholder:text-[var(--text-muted)] search-input"
                  />
                </div>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar">
                {ranked.map((t, i) => {
                  const key = topicKey(t);
                  if (q && !t.topic.toLowerCase().includes(q) && !t.subject.toLowerCase().includes(q)) return null;
                  const checked = manualOverrides[key] ?? includedKeySet.has(key);
                  const medal = i < 3 ? "bg-[var(--rx-ink)] text-[var(--rx-bg)]" : "";
                  const maxShare = ranked[0]?.marksShare || 1;
                  return (
                    <div key={key}>
                      {!q && i === result.includedCount && i > 0 && (
                        <div className="flex items-center gap-2 py-1.5 px-1" aria-hidden="true">
                          <span className="h-px flex-1 bg-[var(--border)]" />
                          <span className="text-xs font-bold tracking-normal text-[var(--rx-acc)]">Focus cutoff</span>
                          <span className="h-px flex-1 bg-[var(--border)]" />
                        </div>
                      )}
                      <button
                        onClick={() => toggleTopic(t)}
                        aria-pressed={checked}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 border-b border-[var(--border-subtle)] text-left cursor-pointer ${
                          checked ? "sq-hover" : "opacity-55 hover:opacity-90 sq-hover"
                        }`}
                      >
                        <span className={`w-[18px] h-[18px] shrink-0 flex items-center justify-center border-[1.5px] ${checked ? "bg-[var(--rx-acc)] border-[var(--rx-acc)]" : "border-[var(--rx-ink)]"}`}>
                          <AnimatePresence>
                            {checked && (
                              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: "spring", stiffness: 600, damping: 22 }}>
                                <Check className="w-3 h-3 text-white" strokeWidth={3} />
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </span>
                        <span className={`w-6 h-6 shrink-0 flex items-center justify-center text-[10px] font-num font-bold ${medal ? medal : "bg-[var(--surface-secondary)] text-[var(--text-muted)]"}`}>
                          {i + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-[var(--text-primary)] truncate">{t.topic}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <p className="text-[10px] text-[var(--text-muted)] font-medium truncate">{t.subject}</p>
                            <span className="ml-auto h-1 w-12 shrink-0 bg-[var(--surface-secondary)] overflow-hidden">
                              <span className="block h-full bg-[var(--rx-acc)]" style={{ width: `${(t.marksShare / maxShare) * 100}%` }} />
                            </span>
                          </div>
                        </div>
                        <span className="text-[11px] font-num font-bold text-[var(--rx-acc)] shrink-0 w-10 text-right">
                          {t.marksShare.toFixed(1)}%
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Launch */}
              <div className="shrink-0 p-3 border-t-2 border-[var(--rx-ink)] bg-[var(--surface)] space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-[11px] font-semibold text-[var(--text-secondary)] flex items-center gap-1.5">
                    <ListChecks className="w-3.5 h-3.5" /> Questions
                  </label>
                  <NumberStepper
                    size="sm"
                    className="w-32"
                    ariaLabel="Questions to launch"
                    min={1}
                    max={Math.max(1, launchPool.length)}
                    value={Math.min(launchCount, Math.max(1, launchPool.length))}
                    onChange={(v) => setLaunchCount(Math.max(1, v))}
                  />
                  <span className="text-[10px] text-[var(--text-muted)] font-medium whitespace-nowrap">of {launchPool.length}</span>
                </div>
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={handleLaunchTest}
                  disabled={launchPool.length === 0 || isLaunching}
                  className="group relative overflow-hidden w-full flex items-center justify-center gap-2 h-11 bg-[var(--rx-ink)] text-[var(--rx-bg)] hover:bg-[var(--rx-acc)] disabled:opacity-50 disabled:cursor-not-allowed text-xs font-bold uppercase tracking-[.1em] cursor-pointer"
                >
                  {isLaunching ? (
                    <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }} className="relative">
                      <RotateCcw className="w-4 h-4" />
                    </motion.span>
                  ) : (
                    <Play className="relative w-4 h-4 fill-current" />
                  )}
                  <span className="relative">{isLaunching ? "Building your test…" : "Launch test from selection"}</span>
                </motion.button>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

function StatTile({ label, value, suffix = "", decimals = 0 }: { label: string; value: number; suffix?: string; decimals?: number }) {
  return (
    <div className="border-l border-[var(--border)] first:border-l-0 px-3 py-3 max-sm:[&:nth-child(3)]:border-l-0">
      <p className="flex items-baseline gap-0.5 text-2xl font-black leading-none tracking-tight text-[var(--text-primary)] whitespace-nowrap">
        <CountUp value={value} decimals={decimals} duration={0.5} />
        <span className="font-num text-sm font-semibold text-[var(--text-secondary)]">{suffix}</span>
      </p>
      <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[.14em] text-[var(--text-muted)]">{label}</p>
    </div>
  );
}
