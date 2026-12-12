"use client";

import { TelegramJoinCard, TelegramJoinLink } from "@/components/growth/telegram-join";
import { useEffect, useState } from "react";
import { confirmDialog } from "@/components/ui/confirm-dialog";
import { useRouter } from "next/navigation";
import { useDataStore } from "@/store/use-data-store";
import { useExamRuntimeStore } from "@/store/use-exam-runtime-store";
import { useAnalyticsStore } from "@/store/use-analytics-store";
import { useStudyStore } from "@/store/use-study-store";
import { IDBManager } from "@/lib/repository/storage/idb-manager";
import { useDaysToGate } from "@/lib/goals/use-days-to-gate";
import { ComingUp } from "@/components/dashboard/coming-up";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "motion/react";
import { Loader2 } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Footer } from "@/components/layout/footer";

// The hero is a normal (server-rendered) import: it's the first thing on screen, and it
// stays mounted from the very first paint through data loading (it shows placeholder
// values while loading), so there's no separate loading page that gets swapped out.
import { Landing } from "@/components/landing/landing";
import { useAuthStore } from "@/store/use-auth-store";
import { DiagnosticCard } from "@/components/dashboard/diagnostic-card";
import { WeakTopicsSync } from "@/components/planner/weak-topics-sync";
import { WeeklyBenchmarkCard } from "@/components/dashboard/weekly-benchmark-card";
import { TodayBlocksCard } from "@/components/planner/today-blocks-card";
import { MissedBlocksCard } from "@/components/planner/missed-blocks-card";
import { StudyTimer } from "@/components/dashboard/study-timer";
import { InstallPrompt } from "@/components/growth/install-prompt";
import { TodayCard } from "@/components/dashboard/today-card";
import { MockStatusCard } from "@/components/dashboard/mock-status-card";
import { FeatureDeck } from "@/components/dashboard/feature-deck";
import { QuestionRepository } from "@/lib/repository/question-repository";
import { usePaperLabel } from "@/lib/branch/use-paper-label";
import { MarksLeakCard, RevisionDueCard, SubjectTilesCard, YearDotsCard, useSolvedIds } from "@/components/dashboard/bento";
import { TodayView } from "@/components/today/today-view";
import { toLocalDateStr } from "@/lib/utils";
import { ChallengeBanner } from "@/components/dashboard/challenge-banner";
import { KpiStrip } from "@/components/dashboard/kpi-strip";
import { SubjectRadarCard } from "@/components/analytics/subject-radar-card";
import { StudyLoopCard } from "@/components/study/study-loop";
import { StudyOffer } from "@/components/study/study-offer";
import { ReferralCard } from "@/components/profile/referral-card";

// Everything below the hero is client-only and code-split.



const GithubHeatmap = dynamic(() => import("@/components/dashboard/github-heatmap").then(m => m.GithubHeatmap), {
  ssr: false,
  loading: () => <div className="skeleton-shimmer h-32 rounded-2xl" />
});

const ActivityTimeline = dynamic(() => import("@/components/dashboard/activity-timeline").then(m => m.ActivityTimeline), {
  ssr: false,
  loading: () => <div className="skeleton-shimmer h-[400px] rounded-2xl" />
});

const RecentExams = dynamic(() => import("@/components/dashboard/recent-exams").then(m => m.RecentExams), {
  ssr: false,
  loading: () => <div className="skeleton-shimmer h-[380px] rounded-2xl" />
});


const IncompleteTests = dynamic(() => import("@/components/dashboard/incomplete-tests").then(m => m.IncompleteTests), {
  ssr: false,
});

const ExamCountdownCard = dynamic(() => import("@/components/dashboard/exam-countdown-card").then(m => m.ExamCountdownCard), {
  ssr: false,
  loading: () => <div className="skeleton-shimmer h-[220px] rounded-2xl" />
});

export default function Home() {
  const authUser = useAuthStore((s) => s.user);
  const authLoading = useAuthStore((s) => s.loading);
  const router = useRouter();
  const { loadRepository, isInitialized } = useDataStore();
  const { activeSession, isHydrated, initializeStore, clearSession } = useExamRuntimeStore();
  const { dashboardMetrics, loadAnalytics, loading } = useAnalyticsStore();
  const { bookmarks, mistakes, loadStudyData } = useStudyStore();
  
  const [bookmarksCount, setBookmarksCount] = useState(0);
  const [mistakesCount, setMistakesCount] = useState(0);

  useEffect(() => {
    loadRepository();
    loadStudyData();
    if (!isHydrated) {
      initializeStore();
    }
    
    // Fetch count details for stats cards
    IDBManager.getAllBookmarks().then(b => setBookmarksCount(b.filter((x) => !x.isShortcutOnly).length)).catch(()=>null);
    IDBManager.getAllMistakes().then(m => setMistakesCount(m.length)).catch(()=>null);
  }, [loadRepository, initializeStore, isHydrated, loadStudyData]);

  useEffect(() => {
    if (isInitialized) {
      // Cached — recomputes only when missing (first visit) or explicitly invalidated
      // (e.g. after submitting an exam), instead of on every single navigation here.
      const { loadAnalytics } = useAnalyticsStore.getState();
      loadAnalytics();
    }
  }, [isInitialized]);

  const overview = dashboardMetrics?.overview;
  const snapshots = useAnalyticsStore(state => state.snapshots);

  // Resume or start exam handlers
  const handleResume = () => {
    router.push("/exam/session");
  };

  const handleNewExam = () => {
    router.push("/setup");
  };

  const isLoading = !isInitialized || (loading && !dashboardMetrics);

  // Premium metrics definition (Part 7)
  const accuracyValue = overview?.overallAccuracy || 0;
  const solvedCount = overview?.totalQuestionsSolved || 0;
  const studyHours = overview?.totalTimeSpentMs ? Math.round(overview.totalTimeSpentMs / 1000 / 3600) : 0;
  const streakDays = overview?.currentStreak || 0;

  // Deliberately NOT a repeat of the hero's Streak/Solved/Accuracy/Mastery/
  // Readiness cards above — every tile below surfaces something the hero
  // doesn't, so the two rows stay non-redundant. All values are real and
  // uncapped (recentSessions is capped to 10 server-side, so it's excluded
  // here rather than shown as a misleading "total").
  const pendingMistakesCount = mistakes.filter(m => !m.mastered).length;
  const masteredMistakesCount = mistakes.filter(m => m.mastered).length;
  const weakTopicsCount = (dashboardMetrics?.topicPerformance || [])
    .filter(t => t.attempted >= 1 && (t.correct / t.attempted) * 100 < 50).length;
  const strongTopicsCount = (dashboardMetrics?.topicPerformance || [])
    .filter(t => t.attempted >= 1 && (t.correct / t.attempted) * 100 >= 75).length;
  const bestStreak = overview?.longestStreak || 0;
  const weakest = (dashboardMetrics?.topicPerformance || [])
    .filter((t) => t.attempted >= 2)
    .sort((a, b) => a.correct / a.attempted - b.correct / b.attempted)[0] ?? null;
  const solvedIds = useSolvedIds(isInitialized);
  const paper = usePaperLabel();
  const totalBank = isInitialized ? QuestionRepository.getAllQuestions().filter((q) => !(q as { isAiGenerated?: boolean }).isAiGenerated && !q.origin_branch).length : 0;
  const daysToGate = useDaysToGate();
  void bookmarksCount; void bestStreak; void weakTopicsCount; void strongTopicsCount;

  const last7 = Array.from({ length: 7 }, (_, k) => { const d = new Date(); d.setDate(d.getDate() - (6 - k)); const id = toLocalDateStr(d); return snapshots.find((x) => x.id === id)?.totalQuestionsAttempted ?? 0; });

  if (authLoading) return <div className="min-h-[60vh]" aria-busy />;
  if (!authUser) return <Landing />;

  return (
    <div className="w-full space-y-3">
      <ChallengeBanner />
      <TodayView
        solved={solvedCount} accuracy={accuracyValue} streak={streakDays} studyMs={overview?.totalTimeSpentMs ?? 0} pendingMistakes={pendingMistakesCount}
        weakest={weakest} hasActiveSession={!!activeSession && activeSession.status !== "SUBMITTED"} onResume={handleResume} loading={isLoading} last7={last7}
      />

      {!isLoading && (
        <>
          {/* Needs attention: each card appears only when there is something to act on. */}
          <MissedBlocksCard />
          <IncompleteTests />
          <WeakTopicsSync topics={dashboardMetrics?.topicPerformance ?? []} />
          <div id="diagnostic" className="scroll-mt-24"><DiagnosticCard solved={solvedCount} /></div>
          <TodayBlocksCard />
          <StudyOffer moment="dashboard" subjects={(dashboardMetrics?.subjectPerformance ?? []).filter((s) => s.attempted >= 5 && s.correct / s.attempted < 0.6).sort((a, b) => a.correct / a.attempted - b.correct / b.attempted).map((s) => ({ name: s.subject, pct: (s.correct / s.attempted) * 100 }))} />

          <div className="grid grid-cols-[minmax(0,1fr)] gap-3 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
            <Reveal><RecentExams recentSessions={dashboardMetrics?.recentSessions || []} /></Reveal>
            <div className="flex min-w-0 flex-col gap-3">
              <Reveal><MockStatusCard /></Reveal>
              <Reveal><GithubHeatmap snapshots={snapshots} /></Reveal>
            </div>
          </div>
          <InstallPrompt />
        </>
      )}
    </div>
  );
}
