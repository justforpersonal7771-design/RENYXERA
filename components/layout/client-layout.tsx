"use client";
import { IconWatermarks } from "@/components/layout/icon-watermarks";
import { bookTintFor } from "@/lib/study/catalog";
import "@/lib/time/install-ist";

import { SmoothScroll } from "@/components/system/smooth-scroll";
import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Topbar } from "./topbar";
import { bareKind } from "@/lib/layout/bare";
import { AiBar, IvBar } from "@/components/layout/bare-bar";
import { AppScrollbar } from "@/components/ui/app-scrollbar";
import { BottomTabBar } from "./bottom-tab-bar";
import { startTimeSync } from "@/lib/time/server-time";
import { PlanExpiryNotice } from "@/components/billing/plan-expiry-notice";
import { SpacedRevisionSync } from "@/components/planner/spaced-revision-sync";
import { TelegramActionsSync } from "@/components/planner/telegram-actions-sync";
import { LaunchIntro } from "./launch-intro";
import { useDataStore } from "@/store/use-data-store";
import { checkDueReminders } from "@/lib/notifications/reminder-scheduler";
import { ConfirmHost } from "@/components/ui/confirm-dialog";
import { useToastStore } from "@/store/use-toast-store";
import { SIGNED_OUT_FLAG } from "@/lib/utils";
import { LazyMathJax } from "@/components/layout/lazy-mathjax";
import { MotionPrefs } from "@/components/system/motion-prefs";

import { useState } from "react";
import { useFocusStore } from "@/store/use-focus-store";
import { FocusSession } from "@/components/study/focus-mode";
import dynamic from "next/dynamic";
import { TestCentreBar } from "@/components/layout/test-centre-bar";
import { DeskSync } from "@/components/desk/desk-sync";
import { testCentreTint } from "@/lib/test-centre/brand";
import { useAuthStore } from "@/store/use-auth-store";
import { OnboardingGate } from "@/components/auth/onboarding-gate";
import { GuestLimit } from "@/components/auth/guest-limit";
import { AnnouncementBar } from "@/components/system/announcement-bar";

// Pop-up hosts draw nothing until something opens them, so their code loads after first paint, not before it.
const UpgradeModalHost = dynamic(() => import("@/components/billing/upgrade-modal").then((m) => m.UpgradeModalHost), { ssr: false });
const StudyShopHost = dynamic(() => import("@/components/study/study-shop-modal").then((m) => m.StudyShopHost), { ssr: false });
const PostPurchaseTour = dynamic(() => import("@/components/billing/post-purchase-tour").then((m) => m.PostPurchaseTour), { ssr: false });
const DeviceLimitDialog = dynamic(() => import("@/components/system/device-limit-dialog").then((m) => m.DeviceLimitDialog), { ssr: false });
const BranchModalHost = dynamic(() => import("@/components/branch/branch-modal").then((m) => m.BranchModalHost), { ssr: false });
const AuthModal = dynamic(() => import("@/components/auth/auth-modal").then((m) => m.AuthModal), { ssr: false });

const CommandPalette = dynamic(
  () => import("../exam/command-palette").then(m => m.CommandPalette),
  { ssr: false }
);

const ToastContainer = dynamic(
  () => import("../ui/toast-container").then(m => m.ToastContainer),
  { ssr: false }
);

// The pastel of the section the student is in: drives the page layer and the navbar wash.
/** What identifies the mounted frame. Screens of one section (Mentor and Tutor, the Review tabs, the Test Centre's pages) share a key, so moving between them swaps only the
 * content: the bars stay mounted and nothing fades in again, which is what makes a toggle feel like a toggle and not like a new page. */
function frameKey(p: string | null): string {
  if (!p) return "/";
  if (p.startsWith("/ai-mentor/chat") || p.startsWith("/ai-tutor")) return "desk";
  if (/^\/(mistakes|bookmarks|revision|notes)(\/|$)/.test(p)) return "review";
  if (p.startsWith("/test-centre")) return "test-centre";
  return p;
}

function sectionTint(p: string | null): string {
  // a study chapter takes its book's colour, so navbar, panel and tab agree from the first paint
  { const bt = p ? bookTintFor(p) : null; if (bt) return bt; }
  const path = p ?? "/";
  if (path === "/") return "lilac";
  const tc = testCentreTint(path);
  if (tc) return tc;
  const map: [string, string][] = [["/test-centre", "mint"], ["/setup", "mint"], ["/exam", "mint"], ["/mocks", "peri"], ["/study", "butter"], ["/ai-mentor", "sky"], ["/ai-desk", "sky"], ["/ai-tutor", "sky"],
    ["/mistakes", "rose"], ["/bookmarks", "rose"], ["/notes", "rose"], ["/revision", "rose"], ["/analytics", "mint"], ["/profile", "peri"], ["/plans", "butter"]];
  return map.find(([k]) => path.startsWith(k))?.[1] ?? "sky";
}

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // Focus mode (study pages only): the navbar, tab bar, banners and pop-ups are not drawn; the lesson tools stay.
  const focus = useFocusStore((s) => s.on) && !!pathname?.startsWith("/study");
  const bare = bareKind(pathname);
  useLayoutEffect(() => {
    if (bare) document.documentElement.setAttribute("data-page-bare", bare);
    else document.documentElement.removeAttribute("data-page-bare");
  }, [bare]);
  const loadRepository = useDataStore((state) => state.loadRepository);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  // Page width matches the navbar (owner, 19 Nov): the scroller reserves a scrollbar gutter on both edges, so subtract its
  // measured width from the side padding. Phones have overlay scrollbars (gutter 0); desktops usually ~10px per side.
  useEffect(() => {
    const el = document.getElementById("app-scroll"); if (!el) return;
    const set = () => el.style.setProperty("--sb-gutter", `${Math.max(0, (el.offsetWidth - el.clientWidth) / 2)}px`);
    set(); const ro = new ResizeObserver(set); ro.observe(el); return () => ro.disconnect();
  }, []);

  // Sign-out's redirect (auth-listener.tsx) always lands here fresh — surface the
  // confirmation as a toast on this page rather than a dedicated "you're signed out"
  // screen, which is what the profile page briefly showed before this existed.
  useEffect(() => {
    const flag = sessionStorage.getItem(SIGNED_OUT_FLAG);
    if (flag) {
      sessionStorage.removeItem(SIGNED_OUT_FLAG);
      useToastStore.getState().show(
        flag === "remote" ? "This device was signed out from your account settings." : flag === "idle" ? "Signed out after 30 days without use. Sign in again to continue." : flag === "everywhere" ? "Signed out on all devices" : "Signed out",
        flag === "remote" || flag === "idle" ? "info" : "success"
      );
    }
  }, []);

  // 4I: after a sync pulled other devices' changes, refresh what's on screen.
  useEffect(() => {
    const onSynced = async () => {
      try {
        const { useStudyStore } = await import("@/store/use-study-store");
        await useStudyStore.getState().loadStudyData?.();
        const { useAnalyticsStore } = await import("@/store/use-analytics-store");
        useAnalyticsStore.getState().invalidate();
        // Tests done on another device arrive with the pull, after the first catch-up ran: unlock their answers now.
        const { syncHistoryAnswers } = await import("@/lib/repository/answer-keys");
        if (await syncHistoryAnswers()) useAnalyticsStore.getState().invalidate();
      } catch { /* non-fatal */ }
    };
    window.addEventListener("renyxera:synced", onSynced);
    return () => window.removeEventListener("renyxera:synced", onSynced);
  }, []);

  // Step 9: error monitoring (no-op unless NEXT_PUBLIC_SENTRY_DSN is set).
  // The SDK is about 330 KB, so it loads when the page has been idle for a few seconds, not during first paint. An error before that moment
  // loads it straight away and is reported (see `early`), so nothing is lost.
  useEffect(() => {
    let off = false;
    let unsub: (() => void) | undefined;
    const boot = () => {
      window.removeEventListener("error", early);
      window.removeEventListener("unhandledrejection", early);
      void import("@/lib/monitoring").then(({ initMonitoring, setMonitoringUser }) => {
        if (off) return;
        void initMonitoring();
        setMonitoringUser(useAuthStore.getState().user?.id ?? null);
        unsub = useAuthStore.subscribe((st) => setMonitoringUser(st.user?.id ?? null));
        const markSignedIn = (uid: string | null | undefined) => {
          if (!uid) return;
          try { if (localStorage.getItem("renyxera:signed-in-tracked")) return; localStorage.setItem("renyxera:signed-in-tracked", "1"); } catch { return; }
          void import("@/lib/growth/track").then((m) => m.track("signed_in"));
        };
        markSignedIn(useAuthStore.getState().user?.id);
        useAuthStore.subscribe((st) => markSignedIn(st.user?.id));
      });
    };
    function early(e: Event) {
      const err = e instanceof ErrorEvent ? e.error : (e as PromiseRejectionEvent).reason;
      boot();
      void import("@/lib/monitoring").then(({ reportError }) => reportError(err ?? new Error("Unknown error before monitoring loaded")));
    }
    window.addEventListener("error", early);
    window.addEventListener("unhandledrejection", early);
    const net = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const slow = !!net?.saveData || (!!net?.effectiveType && net.effectiveType !== "4g"); // on a slow link the SDK loads only if an error happens
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    const t = slow ? 0 : w.requestIdleCallback ? w.requestIdleCallback(boot, { timeout: 8000 }) : window.setTimeout(boot, 5000);
    return () => {
      off = true; unsub?.();
      window.removeEventListener("error", early); window.removeEventListener("unhandledrejection", early);
      if (!slow && !w.requestIdleCallback) clearTimeout(t);
    };
  }, []);

  // The device clock is user-controlled: keep an offset to the server clock for every time-based UI.
  useEffect(() => startTimeSync(), []);

  // 7E: remember where this visitor came from (first touch only).
  useEffect(() => {
    void import("@/lib/growth/acquisition").then((m) => m.captureAcquisition());
    void import("@/lib/growth/track").then((m) => m.track("visit"));
  }, []);

  useEffect(() => {
    // The question bank is about 1.3 MB. On Home it is not needed to paint the page, so load it when the browser is idle
    // (a signed-in Home asks for it itself). Every other first page loads it straight away.
    if (window.location.pathname === "/" && "requestIdleCallback" in window) (window as any).requestIdleCallback(() => loadRepository(), { timeout: 2500 });
    else loadRepository();
    // Register PWA Service Worker. This effect runs after hydration, by which point the
    // window's "load" event has typically already fired — a window.addEventListener("load",
    // ...) registered here would never receive it, meaning registration silently never ran
    // at all. Register directly instead; navigator.serviceWorker.register() is safe to call
    // any time.
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js")
        .then((reg) => {
          // Offline warm-up only once the page is loaded and idle (see public/sw.js).
          const warm = () => navigator.serviceWorker.ready.then((r) => r.active?.postMessage("warm-offline"));
          const idle = (cb: () => void) => ("requestIdleCallback" in window ? (window as any).requestIdleCallback(cb, { timeout: 8000 }) : setTimeout(cb, 4000));
          if (document.readyState === "complete") idle(warm); else window.addEventListener("load", () => idle(warm), { once: true });
          return reg;
        })
        .catch((err) => console.warn("SW failed:", err));
    }
  }, [loadRepository]);

  // Study-event reminders are fully opt-in (per-event reminderToggle + startTime);
  // poll every 30s rather than scheduling per-event setTimeouts since the tab may be
  // closed/reopened at any point between now and a reminder's scheduled time.
  useEffect(() => {
    checkDueReminders();
    const intervalId = setInterval(checkDueReminders, 30000);
    return () => clearInterval(intervalId);
  }, []);

  // Remember the last study screen so the Battles "Exit to study" button returns there.
  useEffect(() => {
    if (!pathname || pathname.startsWith("/citadel-clash") || pathname.startsWith("/exam/session")) return;
    try { sessionStorage.setItem("renyxera_study_path", pathname + window.location.search); } catch { /* storage off */ }
  }, [pathname]);

  // Global key listener for Ctrl+K command palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);
  
  const isExamSession = pathname?.startsWith("/exam/session") || pathname?.startsWith("/revision/session") || pathname?.startsWith("/exam/results/review");

  if (isExamSession) {
    return (
      <MotionPrefs><LazyMathJax>
      <div className="h-dvh w-screen overflow-hidden bg-background ambient-gradient text-text-primary font-sans transition-colors selection:bg-accent/30 relative">
        <LaunchIntro />
        <main className="w-full h-full overflow-hidden">
          {children}
        </main>
        <CommandPalette isOpen={isPaletteOpen} onClose={() => setIsPaletteOpen(false)} />
        <ToastContainer />
        <ConfirmHost />
        <BranchModalHost />
        <OnboardingGate />
        <GuestLimit />
      </div>
      </LazyMathJax></MotionPrefs>
    );
  }

  // Battles is a game (R31): its own full-screen shell (app/(dashboard)/citadel-clash/layout.tsx) with game navigation and
  // "Exit to study". The site navbar, dock, banners, challenge pop-ups and Test Centre bar are not drawn here.
  if (pathname?.startsWith("/citadel-clash")) {
    return (
      <MotionPrefs><LazyMathJax>
      <div className="h-dvh w-screen overflow-hidden font-sans relative">
        {children}
        <ToastContainer />
        <AuthModal />
        <DeviceLimitDialog />
        <ConfirmHost />
        <OnboardingGate />
        <GuestLimit />
      </div>
      </LazyMathJax></MotionPrefs>
    );
  }

  return (
    // App-level MathJax context: starts the MathJax download as soon as the app opens
    // (see lib/mathjax-config.ts); page-level contexts reuse it.
    <MotionPrefs><LazyMathJax>
    <div className="h-dvh w-screen overflow-hidden bg-background ambient-gradient text-text-primary font-sans transition-colors selection:bg-accent/30 font-inter relative">
      <LaunchIntro />
      {/* Topbar is fixed (not sticky-in-flow); the ambient body gradient
          (background-attachment: fixed, unaffected by scroll position) still
          shows through its glass/blur regardless of how the content below is
          structured. */}
      {!focus && !bare && <Topbar />}
      {bare === "ai" && <AiBar />}
      {bare === "iv" && <IvBar />}
      <AppScrollbar />
      <SmoothScroll />
      <IconWatermarks />
      <FocusSession />
      {/* <main> itself no longer owns the scroll — it's a full-height,
          non-scrolling passthrough. The actual scrolling element is the inner
          div below, explicitly positioned to start exactly at the topbar's
          own height (top-16 = 64px, matching header.h-16 in topbar.tsx) and
          run to the bottom. That's a structural fix, not a cosmetic one: the
          native scrollbar a browser renders is always sized to match the
          scrolling element's own box: as long as that box spanned the full
          viewport height (the previous h-full + pt-* padding approach), the
          scrollbar necessarily extended up behind the fixed topbar too, no
          matter how the thumb itself was styled. Starting the box below the
          topbar is the only way to keep the scrollbar from ever reaching that
          region. */}
      <main className="relative z-10 w-full h-full overflow-hidden">
        <div id="app-scroll" data-bare={bare ?? undefined} data-section={sectionTint(pathname)} className={`absolute inset-x-0 bottom-0 ${focus ? "top-0 lg:overflow-y-hidden" : bare === "study" ? "top-12 lg:overflow-y-hidden" : bare ? "top-12" : "top-[72px]"} overflow-y-auto overflow-x-hidden overscroll-x-none [scrollbar-gutter:stable_both-edges] custom-scrollbar px-[max(0px,calc(0.5rem-var(--sb-gutter,0px)))] sm:px-[max(0px,calc(1rem-var(--sb-gutter,0px)))] ${focus ? "pt-3 lg:!pb-3" : "pt-3 sm:pt-4"} ${pathname?.startsWith("/exam/results") ? "pb-6" : "pb-[calc(10rem+env(safe-area-inset-bottom))]"} lg:pb-8`}>
          <motion.div
            key={frameKey(pathname)}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="page-shell"
            data-section={sectionTint(pathname)}
          >
            {!focus && <PlanExpiryNotice />}
            {!focus && !bare && <AnnouncementBar />}
            {!focus && <TestCentreBar />}
            {children}
          </motion.div>
        </div>
      </main>
      <TelegramActionsSync />
      <SpacedRevisionSync />
      <DeskSync />
      <UpgradeModalHost />
      <StudyShopHost />
      {!focus && <PostPurchaseTour />}
      {!focus && !bare && !pathname?.startsWith("/exam/results") && <BottomTabBar />}
      <CommandPalette isOpen={isPaletteOpen} onClose={() => setIsPaletteOpen(false)} />
      <ToastContainer />
      <AuthModal />
      <DeviceLimitDialog />
      <ConfirmHost />
        <BranchModalHost />
        <OnboardingGate />
        <GuestLimit />
    </div>
    </LazyMathJax></MotionPrefs>
  );
}

