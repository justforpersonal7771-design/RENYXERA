"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Landing } from "@/components/landing/landing";
import { InstallPrompt } from "@/components/growth/install-prompt";
import { useAuthStore, useDisplayName } from "@/store/use-auth-store";
import { useDataStore } from "@/store/use-data-store";
import { useExamRuntimeStore } from "@/store/use-exam-runtime-store";
import { useAnalyticsStore } from "@/store/use-analytics-store";
import { useDaysToGate } from "@/lib/goals/use-days-to-gate";

// Home is one page for everyone: the premium landing. Signed-in students get a personal greeting, their own numbers and a
// "Today" row on top of it. The dashboard itself (today, needs-attention cards, recent tests) lives on Analytics.
export default function Home() {
  const authUser = useAuthStore((s) => s.user);
  const authLoading = useAuthStore((s) => s.loading);
  const router = useRouter();
  const { first } = useDisplayName();
  const { loadRepository, isInitialized } = useDataStore();
  const { activeSession, isHydrated, initializeStore } = useExamRuntimeStore();
  const dashboardMetrics = useAnalyticsStore((s) => s.dashboardMetrics);
  const daysToGate = useDaysToGate();

  useEffect(() => {
    if (!authUser) return;
    loadRepository();
    if (!isHydrated) initializeStore();
  }, [authUser, loadRepository, initializeStore, isHydrated]);
  useEffect(() => {
    if (authUser && isInitialized) useAnalyticsStore.getState().loadAnalytics();
  }, [authUser, isInitialized]);

  if (authLoading) return <div className="min-h-[60vh]" aria-busy />;
  if (!authUser) return <Landing />;

  const o = dashboardMetrics?.overview;
  const weakest = (dashboardMetrics?.topicPerformance ?? []).filter((t) => t.attempted >= 2).sort((a, b) => a.correct / a.attempted - b.correct / b.attempted)[0] ?? null;
  return (
    <>
    <Landing me={{
      first: first ?? "", solved: o?.totalQuestionsSolved ?? 0, accuracy: o?.overallAccuracy ?? 0, streak: o?.currentStreak ?? 0,
      weakest: weakest?.topic ?? null, hasActiveSession: !!activeSession && activeSession.status !== "SUBMITTED", daysToGate,
      onResume: () => router.push("/exam/session"),
    }} />
    <div className="fixed inset-x-3 bottom-24 z-40 md:inset-x-auto md:bottom-6 md:left-6 md:w-[400px]"><InstallPrompt /></div>
    </>
  );
}
