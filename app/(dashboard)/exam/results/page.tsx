"use client";
import { StudyOffer } from "@/components/study/study-offer";
import Link from "next/link";

import { TelegramJoinCard, TelegramJoinLink } from "@/components/growth/telegram-join";
import { InviteNudge } from "@/components/growth/invite-nudge";
import { ShareResultButton } from "@/components/share/share-result-button";
import { SmartUpgrade } from "@/components/growth/smart-upgrade";
import { useEffect, useState, useMemo } from "react";
import { TiltCard, CountUp as CountUpFx } from "@/components/ui/interactive";
import { useSearchParams, useRouter } from "next/navigation";
import { IDBManager } from "@/lib/repository/storage/idb-manager";
import { ExamSession } from "@/types/exam-runtime.types";
import { QuestionRepository } from "@/lib/repository/question-repository";
import { useExamRuntimeStore } from "@/store/use-exam-runtime-store";
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from "motion/react";
import {
  Award, Clock, Target, AlertCircle, CheckCircle,
  XCircle, ArrowRight, Home, RefreshCw, BarChart2, ListFilter, HelpCircle, Sparkles, TrendingUp, LayoutGrid, Flag, FlipHorizontal2,
  Swords,
} from "lucide-react";
import { GoalTagBadge } from "@/components/ui/goal-tag-badge";

import { isResponseCorrect } from "@/lib/grading";
import { hasAnswer, useAnswerKeysVersion } from "@/lib/repository/answer-keys";
import { useDataStore } from "@/store/use-data-store";
import { AnswersPendingBanner } from "@/components/exam/answers-pending-banner";
import { paperLabel } from "@/lib/branch/current";
import { useMockResultsGate, MockResultsLocked } from "@/components/exam/mock-results-gate";
import { challengeUrl } from "@/lib/growth/challenge";
import { useAuthStore } from "@/store/use-auth-store";
import { useToastStore } from "@/store/use-toast-store";
import { track } from "@/lib/growth/track";
/** Animated count-up for a numeric value, e.g. marks or accuracy percentage. */
function CountUp({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (v) => v.toFixed(decimals));
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    const controls = animate(motionValue, value, { duration: 1, ease: "easeOut" });
    const unsubscribe = rounded.on("change", (v) => setDisplay(v));
    return () => {
      controls.stop();
      unsubscribe();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return <>{display}</>;
}

export default function ResultSummaryPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams?.get("id");
  const [session, setSession] = useState<ExamSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"subject" | "section" | "difficulty" | "type">("subject");
  const [rightPanelView, setRightPanelView] = useState<"grid" | "breakdown">("grid");
  const [flipped, setFlipped] = useState(false);
  const answersVersion = useAnswerKeysVersion((s) => s.version);
  // Direct loads / refreshes: the question bank loads asynchronously — never read it early.
  const repoReady = useDataStore((s) => s.isInitialized);
  const repoError = useDataStore((s) => s.error);

  useEffect(() => {
    async function load() {
      if (!id) {
        setLoading(false);
        return;
      }
      try {
        const record = await IDBManager.loadExamSession(id);
        if (record && record.sessionData) {
          setSession(record.sessionData as ExamSession);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  // All-India mock: hidden until the results time, then unlocks itself.
  const gate = useMockResultsGate(session);
  useEffect(() => { if (gate.released) setSession(gate.released); }, [gate.released]);

  const statsCalculations = useMemo(() => {
    if (!session || !repoReady) return null;

    let marks = 0;
    let correct = 0;
    let wrong = 0;
    let totalAttempted = 0;
    let maxPossibleMarks = 0;
    let totalPositiveMarks = 0;
    let totalNegativeMarks = 0;

    const subjectSplits: Record<string, { attempted: number; correct: number; wrong: number; marks: number, max: number }> = {};
    const sectionSplits: Record<string, { attempted: number; correct: number; wrong: number; marks: number, max: number }> = {};
    const difficultySplits: Record<string, { attempted: number; correct: number; wrong: number; marks: number, max: number }> = {};
    const typeSplits: Record<string, { attempted: number; correct: number; wrong: number; marks: number, max: number }> = {};

    session.draftConfig.questions.forEach(qRef => {
      const q = QuestionRepository.getQuestionById(qRef.questionId);
      if (!q) return;

      maxPossibleMarks += q.marks;
      
      const subj = q.subject || "General";
      const sect = q.section || "General";
      const diff = q.difficulty || "Medium";
      const qtype = q.question_type || "MCQ";

      if (!subjectSplits[subj]) subjectSplits[subj] = { attempted: 0, correct: 0, wrong: 0, marks: 0, max: 0 };
      if (!sectionSplits[sect]) sectionSplits[sect] = { attempted: 0, correct: 0, wrong: 0, marks: 0, max: 0 };
      if (!difficultySplits[diff]) difficultySplits[diff] = { attempted: 0, correct: 0, wrong: 0, marks: 0, max: 0 };
      if (!typeSplits[qtype]) typeSplits[qtype] = { attempted: 0, correct: 0, wrong: 0, marks: 0, max: 0 };

      subjectSplits[subj].max += q.marks;
      sectionSplits[sect].max += q.marks;
      difficultySplits[diff].max += q.marks;
      typeSplits[qtype].max += q.marks;

      const res = Object.values(session.responses).find(r => r.questionId === q.question_id);
      if (res && (res.status === "ANSWERED" || res.status === "MARKED_AND_ANSWERED")) {
        totalAttempted++;
        subjectSplits[subj].attempted++;
        sectionSplits[sect].attempted++;
        difficultySplits[diff].attempted++;
        typeSplits[qtype].attempted++;

        // Answer still locked (submitted offline): neither right nor wrong yet — it
        // mustn't be scored as a mistake or penalised. The banner explains the gap.
        if (!hasAnswer(q.question_id, q)) return;

        let isCorrect = false;
        isCorrect = isResponseCorrect(q, res!.selectedOptions, res!.natValue);

        if (isCorrect) {
          correct++;
          subjectSplits[subj].correct++;
          sectionSplits[sect].correct++;
          difficultySplits[diff].correct++;
          typeSplits[qtype].correct++;

          marks += q.marks;
          subjectSplits[subj].marks += q.marks;
          sectionSplits[sect].marks += q.marks;
          difficultySplits[diff].marks += q.marks;
          typeSplits[qtype].marks += q.marks;

          totalPositiveMarks += q.marks;
        } else {
          wrong++;
          subjectSplits[subj].wrong++;
          sectionSplits[sect].wrong++;
          difficultySplits[diff].wrong++;
          typeSplits[qtype].wrong++;

          if (q.question_type === "MCQ") {
             const penalty = (q.marks / 3);
             marks -= penalty;
             subjectSplits[subj].marks -= penalty;
             sectionSplits[sect].marks -= penalty;
             difficultySplits[diff].marks -= penalty;
             typeSplits[qtype].marks -= penalty;
             totalNegativeMarks += penalty;
          }
        }
      }
    });

    const accuracy = totalAttempted > 0 ? (correct / totalAttempted) * 100 : 0;
    const m = Math.floor(session.elapsedSeconds / 60);
    const s = session.elapsedSeconds % 60;

    return {
      marks,
      correct,
      wrong,
      totalAttempted,
      maxPossibleMarks,
      totalPositiveMarks,
      totalNegativeMarks,
      accuracy,
      m,
      s,
      subjectSplits,
      sectionSplits,
      difficultySplits,
      typeSplits
    };
  }, [session, answersVersion, repoReady]);

  const questionGrid = useMemo(() => {
    if (!session || !repoReady) return [];
    return session.draftConfig.questions.map((qRef, idx) => {
      const q = QuestionRepository.getQuestionById(qRef.questionId);
      const res = session.responses[qRef.questionId];
      const isMarked = res?.status === "MARKED" || res?.status === "MARKED_AND_ANSWERED";
      const isAttempted = !!res && (res.status === "ANSWERED" || res.status === "MARKED_AND_ANSWERED");

      let isCorrect = false;
      const isPending = isAttempted && !!q && !hasAnswer(q.question_id, q);
      if (isAttempted && q && !isPending) {
        isCorrect = isResponseCorrect(q, res!.selectedOptions, res!.natValue);
      }

      return {
        index: idx,
        questionId: qRef.questionId,
        isAttempted,
        isCorrect,
        isPending,
        isMarked,
      };
    });
  }, [session, answersVersion, repoReady]);

  const handleRetry = async () => {
    if (!session) return;
    const { startSession } = useExamRuntimeStore.getState();
    await startSession({
      ...session.draftConfig,
      id: crypto.randomUUID()
    });
    router.push("/exam/session");
  };

  if (session && !repoReady && repoError) return (
    <div className="flex h-dvh w-full flex-col items-center justify-center gap-3 bg-[var(--background)] p-6 text-center">
      <p className="font-bold text-[var(--text-primary)]">Couldn't load the question bank.</p>
      <p className="text-sm text-[var(--text-secondary)]">Your test is saved. Check your connection and try again.</p>
      <button onClick={() => window.location.reload()} className="mt-1 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white cursor-pointer">Try again</button>
    </div>
  );
  if (loading || (session && !repoReady)) return (
    <div className="flex h-dvh w-full items-center justify-center bg-[var(--background)]">
       <div className="font-bold tracking-normal animate-pulse text-indigo-600 dark:text-indigo-400">Loading Result Summary...</div>
    </div>
  );
  
  if (session && (gate.locked || gate.delayed)) return <MockResultsLocked resultsAt={gate.resultsAt} now={gate.now} mockId={gate.mockId} delayed={gate.delayed} />;
  if (!session || !statsCalculations) return <div className="p-8 text-center text-rose-500 font-bold bg-[var(--background)] h-dvh">Result not found.</div>;

  const {
    marks,
    correct,
    wrong,
    totalAttempted,
    maxPossibleMarks,
    totalPositiveMarks,
    totalNegativeMarks,
    accuracy,
    m,
    s,
    subjectSplits,
    sectionSplits,
    difficultySplits,
    typeSplits
  } = statsCalculations;

  // Active split selection based on tab state
  const activeBreakdown = () => {
    switch (activeTab) {
      case "subject": return Object.keys(subjectSplits).map(key => ({ label: key, ...subjectSplits[key] }));
      case "section": return Object.keys(sectionSplits).map(key => ({ label: key, ...sectionSplits[key] }));
      case "difficulty": return Object.keys(difficultySplits).map(key => ({ label: key, ...difficultySplits[key] }));
      case "type": return Object.keys(typeSplits).map(key => ({ label: key, ...typeSplits[key] }));
    }
  };

  const accuracyRatio = accuracy / 100;
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - circumference * accuracyRatio;

  // The headline and message follow what actually happened in this attempt, not just the accuracy band.
  const totalQs = session.totalQuestions;
  const skipped = Math.max(0, totalQs - totalAttempted);
  const attemptShare = totalQs ? totalAttempted / totalQs : 0;
  const verdict = ((): { label: string; message: string } => {
    if (totalAttempted === 0) return { label: "Nothing attempted", message: `All ${totalQs} questions were left blank. Even a guess on the ones you half-know is better practice than a skip.` };
    if (attemptShare < 0.4) return { label: "Only a start", message: `You attempted ${totalAttempted} of ${totalQs} (${skipped} skipped). Finish more of each paper to see where you really stand.` };
    if (accuracy >= 80) return { label: "Outstanding Performance!", message: `${correct} of ${totalAttempted} attempted were right${skipped ? `, with ${skipped} left blank` : ""}. Keep this momentum going.` };
    if (accuracy >= 60) return { label: "Solid Effort", message: `${correct} correct and ${wrong} wrong. Review those ${wrong} to close the gap to excellent.` };
    if (accuracy >= 40) return { label: "Room to Grow", message: `${wrong} wrong answers cost ${Math.round(totalNegativeMarks * 100) / 100} marks in penalties. Revise the weakest topics in the breakdown.` };
    return { label: "Keep Practicing", message: wrong > correct * 2 ? `${wrong} of ${totalAttempted} attempts were wrong. Slow down on questions you aren't sure about and revisit the fundamentals.` : "Every attempt builds understanding. Review the breakdown and revisit the fundamentals." };
  })();

  // "Beat my score": if this attempt came from a friend's challenge, say how it compares; otherwise offer to challenge a friend.
  const ch = (session.draftConfig.config as { challenge?: { score: number; max: number; by: string } }).challenge;
  const myMarks = Math.round(marks * 100) / 100;
  const challengeLine = ch ? (myMarks > ch.score ? `You beat ${ch.by}'s ${ch.score}/${ch.max} with ${myMarks}.` : myMarks === ch.score ? `You matched ${ch.by}'s ${ch.score}/${ch.max}.` : `${ch.by} scored ${ch.score}/${ch.max}. You got ${myMarks}. Try again?`) : null;
  const cpCfg = session.draftConfig.config as { examType?: string; topics?: string[] };
  const cpLine = cpCfg.examType === "TOPIC_TEST" && cpCfg.topics?.length === 1 && wrong > 0 ? `You missed ${wrong} on ${cpCfg.topics[0]}. Read those solutions in Review, then retry this checkpoint.` : null;
  // A live battle link (/challenge/<id>) when signed in and the test is saved on the server; otherwise the plain "beat my score" link.
  const battleLink = async (): Promise<string> => {
    const fallback = challengeUrl(window.location.origin, { ids: session.draftConfig.questions.map((q) => q.questionId), score: marks, max: maxPossibleMarks, by: useAuthStore.getState().profile?.display_name || "A friend", title: String((session.draftConfig.config as { title?: string }).title ?? "Practice set") });
    if (!useAuthStore.getState().user) return fallback;
    try {
      const r = await fetch("/api/battles", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ attempt_id: session.id }) });
      const j = (await r.json().catch(() => ({}))) as { path?: string; error?: string };
      if (r.ok && j.path) return window.location.origin + j.path;
      if (r.status === 403 && j.error) useToastStore.getState().show(j.error, "info");
    } catch { /* offline: fall back to the plain link */ }
    return fallback;
  };
  const shareChallenge = async () => {
    const url = await battleLink();
    const text = `I scored ${myMarks}/${maxPossibleMarks} on this set. Can you beat it?`;
    try {
      if (navigator.share) await navigator.share({ title: "Beat my score", text, url });
      else { await navigator.clipboard.writeText(`${text} ${url}`); useToastStore.getState().show("Challenge link copied. Paste it to your friend.", "success"); }
      track("invite_shared", null, "challenge");
    } catch { /* cancelled */ }
  };
  const renderActions = (cls: string) => (
            <div className={cls}>
              {(session.draftConfig.config as { battle?: { id?: string } }).battle?.id && <Link href={`/challenge/${(session.draftConfig.config as { battle?: { id?: string } }).battle!.id}`} className="btn-main flex-1 !h-11 justify-center text-sm">See the battle result</Link>}
              <ShareResultButton getLink={battleLink} className="h-auto py-3 [@media(max-height:860px)]:py-2.5"
                title={String((session.draftConfig.config as { title?: string }).title ?? ((session.draftConfig.config as { yearShift?: string }).yearShift ? `GATE ${paperLabel()} ${(session.draftConfig.config as { yearShift?: string }).yearShift} paper` : "Practice test"))}
                subtitle="Practice test"
                stats={[{ label: "Marks", value: `${Math.round(marks * 100) / 100} / ${maxPossibleMarks}` }, { label: "Accuracy", value: `${Math.round(accuracy)}%` }, { label: "Correct", value: String(correct) }, { label: "Attempted", value: `${totalAttempted}` }]} />
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => router.push("/")}
                className="btn-soft group flex-1 !h-11 justify-center text-sm"
              >
                <Home className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
                <span>Home</span>
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleRetry}
                className="btn-soft group flex-1 !h-11 justify-center text-sm"
              >
                <RefreshCw className="w-4 h-4 transition-transform duration-500 group-hover:rotate-180" />
                <span className="whitespace-nowrap">Retry test</span>
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => router.push(`/exam/results/review?id=${id}`)}
                className="group relative overflow-hidden flex-[1.5] px-3 sm:px-6 py-3 [@media(max-height:860px)]:py-2.5 grad-brand text-white font-semibold rounded-xl shadow-lg shadow-violet-500/30 transition flex items-center justify-center gap-2 cursor-pointer text-sm"
              >
                <span className="relative whitespace-nowrap">Review answers</span>
                <ArrowRight className="relative w-4 h-4 transition-transform group-hover:translate-x-1" />
              </motion.button>
            </div>
  );

  const flat = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0+$/, "").replace(/\.$/, ""));
  const rows = activeBreakdown();
  return (
    <div className="ed w-full pb-6">
      <AnswersPendingBanner session={session} onGraded={setSession} className="fixed z-50 inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-xl backdrop-blur-xl lg:static lg:inset-auto lg:mb-4 lg:shadow-none" />
      <StudyOffer moment="results" className="mb-4" subjects={Object.entries(subjectSplits).filter(([, v]) => v.attempted >= 2).map(([name, v]) => ({ name, pct: (100 * v.correct) / v.attempted })).filter((x) => x.pct < 60).sort((x, y) => x.pct - y.pct)} />

      <section className="rs-grid" aria-label="Result">
        <div className="ed-dark rs-score">
          <div>
            <span className="lbl">Your result{session.draftConfig.config.goalTag ? " · goal test" : ""}</span>
            <div className="rs-num"><CountUp value={marks} decimals={Number.isInteger(marks) ? 0 : 2} /><small>/{flat(maxPossibleMarks)}</small></div>
          </div>
          <div>
            <h1 className="rs-verdict">{verdict.label}</h1>
            <p>{challengeLine ?? cpLine ?? verdict.message}</p>
            <div className="ed-counts">
              <div><b><CountUp value={accuracy} decimals={0} />%</b><small>Accuracy</small></div>
              <div><b>{correct}</b><small>Correct</small></div>
              <div><b>{wrong}</b><small>Wrong</small></div>
              <div><b>{m}:{String(s).padStart(2, "0")}</b><small>Time taken</small></div>
            </div>
          </div>
        </div>

        <div className="rs-mid">
          <div className="ed-chips" role="tablist" aria-label="Breakdown by">
            {(["subject", "section", "difficulty", "type"] as const).map((tab) => (
              <button key={tab} type="button" role="tab" aria-selected={activeTab === tab} onClick={() => setActiveTab(tab)} className={`ed-chip ${activeTab === tab ? "on" : ""}`}>{tab}</button>
            ))}
          </div>
          <div className="rs-rows">
            {rows.length === 0 ? <p className="ed-sub">Nothing to break down yet.</p> : rows.map((item) => {
              const acc = item.attempted > 0 ? (item.correct / item.attempted) * 100 : 0;
              return (
                <div key={item.label} className="rs-row">
                  <div className="t"><span>{item.label}</span><b>{item.marks.toFixed(1)} / {item.max}</b></div>
                  <div className="bar" aria-hidden><i style={{ width: `${acc}%` }} /></div>
                  <small>{Math.round(acc)}% accuracy · {item.correct} right, {item.wrong} wrong</small>
                </div>
              );
            })}
          </div>
          <p className="rs-marks mono">+{flat(Math.round(totalPositiveMarks * 100) / 100)} earned · −{flat(Math.round(totalNegativeMarks * 100) / 100)} penalty</p>
        </div>

        <div className="rs-pal">
          <div className="ed-eyebrow"><span>Question grid</span><span>{session.totalQuestions} questions</span></div>
          <div className="rs-cells" role="list">
            {questionGrid.map((item, idx) => (
              <button key={item.questionId + idx} type="button" role="listitem" onClick={() => router.push(`/exam/results/review?id=${id}&q=${idx}`)}
                className={`rs-cell ${item.isPending ? "pe" : item.isAttempted ? (item.isCorrect ? "ok" : "no") : "sk"}${item.isMarked ? " mk" : ""}`}
                title={`Question ${idx + 1}${item.isMarked ? " (marked for review)" : ""}`}>{idx + 1}</button>
            ))}
          </div>
          <div className="rs-leg mono"><span><i className="ok" />Correct</span><span><i className="no" />Wrong</span><span><i className="sk" />Skipped</span><span><i className="mk" />Marked</span></div>
        </div>
      </section>

      <div className="rs-actions">{renderActions("grid grid-cols-2 gap-2.5 sm:grid-cols-4")}</div>
      <SmartUpgrade context="results" fallback={<InviteNudge accuracy={accuracy} fallback={<TelegramJoinLink where="results" compact className="mt-2" />} />} />
    </div>
  );
}
