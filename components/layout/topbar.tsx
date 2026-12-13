"use client";

import { bookTintFor } from "@/lib/study/catalog";
import { switchTheme } from "@/lib/theme/switch-theme";
import { LeaderboardButton } from "@/components/layout/leaderboard-panel";
import { motion, AnimatePresence, useMotionValue, useSpring } from "motion/react";
import { confirmDialog } from "@/components/ui/confirm-dialog";
import { Moon, Sun, LayoutDashboard, ClipboardCheck, PieChart, Menu, X, BrainCircuit, Briefcase, Calendar as CalendarIcon, ListTodo, Target, Search, Library, Wrench, BookOpenText, Swords } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarQuickPanel } from "./calendar-quick-panel";
import { TodoQuickPanel } from "./todo-quick-panel";
import dynamic from "next/dynamic";
// Loaded only when opened: it pulls in the chart library, which no other top-bar control needs.
// Focus Target is heavy (charts): its code is fetched in the background once the page is idle, so the
// click opens it instantly; a placeholder frame shows if it is clicked before that finishes.
const loadGoalPanel = () => import("./goal-slider-panel").then((m) => m.GoalSliderPanel);
const GoalSliderPanel = dynamic(loadGoalPanel, {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 z-[90] grid place-items-center bg-black/40 backdrop-blur-sm">
      <div className="popover-surface h-[60vh] w-[min(92vw,1100px)] animate-pulse bg-[var(--surface)]" aria-label="Opening Focus Target" />
    </div>
  ),
});
import { useToastStore } from "@/store/use-toast-store";
import { useGoalSliderStore, GOAL_SLIDER_DEFAULT_PERCENT } from "@/store/use-goal-slider-store";
import { isInsidePortalPopover } from "@/lib/utils";
import { AccountButton } from "./account-button";
import { BrandPlate } from "@/components/brand/wordmark";
import { useAuthStore } from "@/store/use-auth-store";
import { usePendingChallenges } from "@/lib/battles/pending";
import { useEntitlements } from "@/lib/billing/use-entitlements";
import { isReviewPath, lastReviewHref } from "./review-tabs";
import { TOOLS, TOOLS_HOME, isToolPath } from "@/lib/seo/tools";
import { BranchChip } from "./branch-chip";
import { TestCentreMenu } from "@/components/layout/test-centre-menu";
import { useInterviewAccess } from "@/components/interview/interview-gate";
import { MentorNavButton } from "@/components/layout/mentor-nav-button";
import { MentorLogo } from "@/components/brand/mentor-logo";
import { effectiveLookId, useLookStore } from "@/store/use-look-store";
import { lookById } from "@/lib/looks/looks";
import { MENTOR_HOME } from "@/lib/mentor/links";
import { HUB_NAME } from "@/lib/mentor/brand";
import { TEST_CENTRE, TEST_CENTRE_HREF, isTestCentrePath, testCentreTint } from "@/lib/test-centre/brand";
import { CITADEL, CITADEL_HREF, isCitadelPath } from "@/lib/citadel/brand";
import { Castle } from "lucide-react";
import { RollText } from "@/components/ui/roll-text";

const NAV_ITEMS = [
  { label: "Home", href: "/", icon: LayoutDashboard },
  { label: TEST_CENTRE, href: TEST_CENTRE_HREF, icon: ClipboardCheck },
  // Forge lives inside Exam Setup (question source); Tools moved to the icon group.
  { label: "Study", href: "/study", icon: BookOpenText },
  { label: HUB_NAME, href: MENTOR_HOME, icon: BrainCircuit },
  // Mistakes, Bookmarks and Revision are one section with tabs (components/layout/review-tabs).
  { label: "Review", href: "/mistakes", icon: Library },
  { label: "Analytics", href: "/analytics", icon: PieChart },
];

// The navbar always takes the primary card colour of the screen: a navbar section, or the active tool
// (same order and colours as the tools dock in components/seo/sub-nav.tsx).
const TOOL_TINTS = ["mint", "sky", "butter", "peri", "peach", "lilac", "rose", "mint", "sky"];
function screenTint(path: string): string {
  // a study chapter takes its book's colour, so navbar, panel and tab agree from the first paint
  { const bt = path ? bookTintFor(path) : null; if (bt) return bt; }
  const ti = TOOLS.findIndex((t) => path === t.href || (t.also ?? []).some((a) => path.startsWith(a)));
  if (ti >= 0) return TOOL_TINTS[ti % TOOL_TINTS.length];
  if (path === TOOLS_HOME) return "lilac";
  const tc = testCentreTint(path);
  if (tc) return tc;
  const item = NAV_ITEMS.find((n) => (n.label === TEST_CENTRE ? isTestCentrePath(path) : n.href !== "/" ? path.startsWith(n.href.split("?")[0]) : path === "/"));
  return NAV_TINTS[item?.label ?? ""] ?? "sky";
}

// Each section keeps its own pastel when it is the current page (navbar highlight).
const NAV_TINTS: Record<string, string> = {
  Home: "lilac", [TEST_CENTRE]: "mint", Forge: "peach", Study: "butter",
  [HUB_NAME]: "sky", Review: "rose", Analytics: "mint", Tools: "peach", Interview: "butter",
};

export function Topbar() {
  // The private Interview section shows only for the accounts the server lists (see lib/server/interview.ts).
  const interviewAccess = useInterviewAccess();
  // Citadel Clash is the last item, with a look of its own (the game section)
  const navItems = [...NAV_ITEMS, ...(interviewAccess ? [{ label: "Interview", href: "/interview", icon: Briefcase }] : []), { label: CITADEL, href: CITADEL_HREF, icon: Castle }];
  useEffect(() => {
    // The goal panel carries the chart library (about 340 KB). Fetch it ahead of time only on a fast, unmetered connection; elsewhere it loads
    // when the student points at or touches the goal button (see onPointerEnter below), which is still before the click lands.
    const net = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (net?.saveData || (net?.effectiveType && net.effectiveType !== "4g")) return;
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    const go = () => { loadGoalPanel().catch(() => {}); };
    const t = w.requestIdleCallback ? w.requestIdleCallback(go) : window.setTimeout(go, 2500);
    return () => { if (!w.requestIdleCallback) clearTimeout(t); };
  }, []);
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const signedIn = useAuthStore((st) => !!st.user);
  const pendingChallenges = usePendingChallenges(signedIn);
  const tier = useEntitlements().tier;
  const [hovered, setHovered] = useState<string | null>(null);
  // Tooltips on the main items appear only when the names are hidden (below 1280px); at full width the name is already on screen.
  const [compactNav, setCompactNav] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1339px)");
    const f = () => setCompactNav(mq.matches);
    f(); mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  // "Review" reopens the tab used last; read after mount so SSR and hydration agree.
  const [reviewHref, setReviewHref] = useState("/mistakes");
  useEffect(() => { const id = requestAnimationFrame(() => setReviewHref(lastReviewHref())); return () => cancelAnimationFrame(id); }, [pathname]);
  const [scrolled, setScrolled] = useState(false);
  // Scroll progress of the page's own scroller (<main>'s inner div — html/body never
  // scroll in this app), shown as a thin brand-gradient line under the bar.
  const progressRaw = useMotionValue(0);
  const progress = useSpring(progressRaw, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    // One update per frame, and the scroll height is measured at most every 300 ms: reading it on every scroll event forced a layout of the
    // whole page each time, which made long lessons stutter.
    let raf = 0, last: HTMLElement | null = null, lastMeasured: HTMLElement | null = null, max = 0, maxAt = 0;
    const onScroll = (e: Event) => {
      const el = e.target as HTMLElement;
      if (!(el instanceof HTMLElement) || !el.closest("main")) return;
      last = el;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0; const t = last; if (!t) return;
        const top = t.scrollTop; setScrolled(top > 8);
        const now = performance.now();
        if (maxAt === 0 || t !== lastMeasured || now - maxAt > 2500) { max = t.scrollHeight - t.clientHeight; maxAt = now; lastMeasured = t; }
        progressRaw.set(max > 0 ? top / max : 0);
      });
    };
    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    return () => { cancelAnimationFrame(raf); document.removeEventListener("scroll", onScroll, { capture: true } as any); };
  }, [progressRaw]);

  // New page → starts at the top.
  useEffect(() => {
    const id = requestAnimationFrame(() => setScrolled(false));
    progressRaw.set(0);
    return () => cancelAnimationFrame(id);
  }, [pathname, progressRaw]);

  // Gliding hover highlight inside the action cluster.
  const clusterRef = useRef<HTMLDivElement>(null);
  const [actPill, setActPill] = useState<{ x: number; w: number } | null>(null);
  const onClusterOver = (e: React.MouseEvent) => {
    const btn = (e.target as HTMLElement).closest(".nav-act") as HTMLElement | null;
    const box = clusterRef.current;
    if (!btn || !box) return;
    const b = btn.getBoundingClientRect();
    const c = box.getBoundingClientRect();
    setActPill({ x: b.left - c.left, w: b.width });
  };

  const openPalette = () =>
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true }));

  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const lookState = useLookStore();
  const lookModes = lookById(effectiveLookId(lookState)).modes;
  const calendarRef = useRef<HTMLDivElement>(null);
  const [isTodoOpen, setIsTodoOpen] = useState(false);
  const todoRef = useRef<HTMLDivElement>(null);
  // Desktop Workspace menu: Planner, To-do, Focus Target, AI chat and Tools live under one labelled button.
  const wsRef = useRef<HTMLDivElement>(null);
  const [wsOpen, setWsOpen] = useState(false);
  const [isGoalSliderOpen, setIsGoalSliderOpen] = useState(false);
  const { targetPercent, load: loadGoalSlider } = useGoalSliderStore();
  const isFocusTargetActive = targetPercent < GOAL_SLIDER_DEFAULT_PERCENT;

  useEffect(() => {
    loadGoalSlider();
  }, [loadGoalSlider]);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!isCalendarOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (isInsidePortalPopover(event.target)) return;
      if (calendarRef.current && !calendarRef.current.contains(event.target as Node) && !wsRef.current?.contains(event.target as Node)) {
        setIsCalendarOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isCalendarOpen]);

  // The full-screen mobile menu (components/layout/bottom-tab-bar.tsx) opens the Workspace panels from here.
  useEffect(() => {
    const onWs = (e: Event) => {
      const w = (e as CustomEvent<string>).detail;
      if (w === "planner") setIsCalendarOpen(true);
      else if (w === "todo") setIsTodoOpen(true);
      else if (w === "focus") { loadGoalPanel().catch(() => {}); setIsGoalSliderOpen(true); }
    };
    window.addEventListener("renyxera:ws", onWs);
    return () => window.removeEventListener("renyxera:ws", onWs);
  }, []);
  // Mobile menu: tapping anywhere outside it (or its toggle) closes it.
  useEffect(() => {
    const toggle = () => setMobileMenuOpen((o) => !o);
    window.addEventListener("renyxera:open-more-menu", toggle);
    return () => window.removeEventListener("renyxera:open-more-menu", toggle);
  }, []);
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (t?.closest("[data-mobile-menu], [data-mobile-menu-toggle]")) return;
      setMobileMenuOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!isTodoOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (isInsidePortalPopover(event.target)) return;
      if (todoRef.current && !todoRef.current.contains(event.target as Node) && !wsRef.current?.contains(event.target as Node)) {
        setIsTodoOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isTodoOpen]);

  useEffect(() => {
    if (!wsOpen) return;
    const down = (e: MouseEvent) => { if (!wsRef.current?.contains(e.target as Node)) setWsOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setWsOpen(false); };
    document.addEventListener("mousedown", down); document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", down); document.removeEventListener("keydown", key); };
  }, [wsOpen]);
  useEffect(() => { const id = requestAnimationFrame(() => setWsOpen(false)); return () => cancelAnimationFrame(id); }, [pathname]);

  const toggleTheme = (e?: React.MouseEvent) => {
    if (!mounted) return;
    const rect = (e?.currentTarget as HTMLElement | undefined)?.getBoundingClientRect();
    switchTheme(resolvedTheme === "light" ? "dark" : "light", setTheme, rect ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 } : undefined);
  };



  return (
    <>
    {/* Stays genuinely translucent (you can see content move underneath) but at a tint
        strong enough to hold text contrast. The bar is fixed over a scrolling page, so
        the backdrop behind the labels keeps changing — a near-black hero one moment, a
        white card the next — while the label colour is fixed per theme. At 45% the
        labels visibly dissolved into dark content passing under. Heavier blur turns that
        content into a smooth wash rather than hard shapes, and the extra tint keeps the
        labels readable at every scroll position. */}
    <header
      data-scrolled={scrolled ? "" : undefined}
      // R18: a floating island (8px from the top, 56px tall, so content still starts at 64px).
      style={{ ["--nav-sec" as string]: `var(--tint-${screenTint(pathname ?? "/")})` }}
      className={`topbar-island h-14 fixed top-2 left-2 right-2 sm:left-4 sm:right-4 z-40 rounded-[20px] transition-shadow duration-300 ${
        scrolled ? "shadow-[0_14px_36px_-18px_rgba(12,34,75,0.35)]" : "shadow-[0_4px_16px_-10px_rgba(12,34,75,0.18)]"
      }`}
    >
      {/* Scroll progress */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="hidden"
      />
      <div className="w-full h-full px-2.5 sm:px-4 md:px-5 flex items-center justify-between gap-1.5 sm:gap-4">

        {/* Logo */}
        {/* Logo hover (.logo-fx): the mark spins once in 3D inside a glowing halo with an
            expanding ripple, and a light sweeps across the wordmark while its "ERA"
            gradient starts flowing. */}
        <Link href="/" aria-label="RENYXERA, Home" className="brand-chip shrink-0 flex items-center gap-2.5">
          <BrandPlate />
        </Link>

        {/* Desktop nav — a floating glass dock with a hover highlight that glides
            between items and a gradient pill on the active page. */}
        <div className="topbar-nav hidden lg:flex flex-1 justify-center min-w-0 lg:pl-3">
          <nav
            onMouseLeave={() => setHovered(null)}
            className="main-dock flex items-center gap-0.5"
          >
            {navItems.map((item) => {
              const isActive = item.label === "Review" ? isReviewPath(pathname) : item.label === TEST_CENTRE ? isTestCentrePath(pathname) : item.label === "Tools" ? isToolPath(pathname) : item.label === "AI Mentor" ? pathname.startsWith("/ai-mentor") : item.label === "Interview" ? pathname.startsWith("/interview") : item.label === CITADEL ? isCitadelPath(pathname) : pathname === item.href;
              const link = (
                <Link
                  key={item.href}
                  href={item.label === "Review" ? reviewHref : item.href}
                  aria-label={item.label}
                  aria-current={isActive ? "page" : undefined}
                  onMouseEnter={() => setHovered(item.href)}
                  onFocus={() => setHovered(item.href)}
                  data-tint={NAV_TINTS[item.label]}
                  title={compactNav ? item.label : undefined}
                  className={`group relative flex items-center px-1.5 min-[1700px]:px-3 py-2 rounded-xl font-semibold text-[12px] min-[1700px]:text-[13px] gap-1.5 min-[1700px]:gap-2 whitespace-nowrap transition-colors z-10 ${
                    item.label === CITADEL ? `citadel-nav ml-1.5 ${isActive ? "is-on" : ""}` : isActive ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label !== CITADEL && hovered === item.href && !isActive && (
                    <motion.span
                      layoutId="topbar-hover-pill"
                      className="absolute inset-0 rounded-xl bg-[var(--surface-secondary)] -z-10"
                      transition={{ type: "spring", stiffness: 500, damping: 38 }}
                    />
                  )}
                  {item.label !== CITADEL && isActive && (
                    <motion.span
                      layoutId="topbar-active-pill"
                      className="absolute inset-0 rounded-xl -z-10 nav-active-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative">
                    {item.label === CITADEL && pendingChallenges > 0 ? <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-rose-500 px-1 text-[10px] font-extrabold leading-none text-white" aria-label={`${pendingChallenges} challenges waiting`}>{pendingChallenges}</span> : null}
                    <RollText>{item.label}</RollText>
                  </span>
                </Link>
              );
              return item.label === TEST_CENTRE && pathname !== TEST_CENTRE_HREF ? <div key={item.href} className="group/tc relative">{link}<TestCentreMenu /></div> : link;
            })}
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Action cluster: brand comet circling the border (.nav-cluster), a highlight
              that glides to whichever icon is hovered, and icons that re-draw their
              strokes on hover (.nav-act). */}
          {/* Desktop (lg and up): a labelled, ordered set. Search, Results, Theme, Workspace menu, branch, account. */}
          <div className="nav-desk hidden lg:flex items-center gap-1">
            <button type="button" onClick={openPalette} className="nav-text-btn" aria-label="Search and commands (Ctrl+K)"><Search className="h-3.5 w-3.5" aria-hidden /><RollText>Search</RollText><kbd>Ctrl K</kbd></button>
            <LeaderboardButton />
            {lookModes === "both" && <button type="button" onClick={(e) => toggleTheme(e)} className="nav-text-btn" aria-label="Toggle theme" suppressHydrationWarning><Sun className="hidden h-3.5 w-3.5 dark:block" aria-hidden /><Moon className="block h-3.5 w-3.5 dark:hidden" aria-hidden /></button>}
            <div className="relative" ref={wsRef}>
              <button type="button" onClick={() => setWsOpen((o) => !o)} aria-haspopup="dialog" aria-expanded={wsOpen} className={`nav-menu-btn ${wsOpen || isCalendarOpen || isTodoOpen ? "is-on" : ""}`}>
                <span className="nm-bars" aria-hidden><i /><i /></span><RollText>Workspace</RollText>
              </button>
              <AnimatePresence>
                {wsOpen && (
                  <motion.div role="dialog" aria-label="Workspace" initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }} animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }} exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.38, ease: [0.23, 1, 0.32, 1] }} className="desk-sheet">
                    <div className="desk-grid">
                      <Link href="/ai-mentor/chat?new=1&from=bar" className="desk-tile"><small>01</small><b>AI Mentor chat</b><span>Ask about any question or topic</span></Link>
                      <button type="button" onClick={() => { setWsOpen(false); setIsCalendarOpen(true); }} className="desk-tile"><small>02</small><b>Study planner</b><span>Today&apos;s blocks and your calendar</span></button>
                      <button type="button" onClick={() => { setWsOpen(false); setIsTodoOpen(true); }} className="desk-tile"><small>03</small><b>To-do list</b><span>Quick tasks beside your plan</span></button>
                      <button type="button" onPointerEnter={() => { loadGoalPanel().catch(() => {}); }} onClick={() => { setWsOpen(false); setIsGoalSliderOpen(true); }} className="desk-tile"><small>04</small><b>{`Focus target${isFocusTargetActive ? ` · ${targetPercent}%` : ""}`}</b><span>Study only what carries marks</span></button>
                      <Link href={TOOLS_HOME} className="desk-tile"><small>05</small><b>Tools</b><span>Calculators, planners and downloads</span></Link>
                    </div>
                    <div className="desk-foot"><span>Your paper</span><BranchChip variant="row" /></div>
                  </motion.div>
                )}
              </AnimatePresence>
              <AnimatePresence>{isCalendarOpen && <CalendarQuickPanel onClose={() => setIsCalendarOpen(false)} />}</AnimatePresence>
              <AnimatePresence>{isTodoOpen && <TodoQuickPanel />}</AnimatePresence>
            </div>
            <div className="mx-1 h-5 w-px bg-[var(--border)]" />
            <AccountButton />
          </div>
          <div
            ref={clusterRef}
            onMouseOver={onClusterOver}
            onMouseLeave={() => setActPill(null)}
            className="tools-cluster relative flex lg:hidden min-w-0 items-center gap-0.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1 shadow-[0_2px_8px_-4px_rgba(12,34,75,0.15)]"
          >
             <AnimatePresence>
                {actPill && (
                   <motion.span
                      aria-hidden="true"
                      initial={{ opacity: 0, x: actPill.x, width: actPill.w }}
                      animate={{ opacity: 1, x: actPill.x, width: actPill.w }}
                      exit={{ opacity: 0 }}
                      transition={{ type: "spring", stiffness: 520, damping: 38 }}
                      className="absolute top-1 bottom-1 left-0 rounded-lg bg-[var(--surface-secondary)] pointer-events-none"
                   />
                )}
             </AnimatePresence>
             <MentorNavButton />
             <button type="button" data-mobile-menu-toggle onClick={() => window.dispatchEvent(new Event("renyxera:open-more-menu"))} aria-label="Workspace and menu" aria-haspopup="dialog" className="nav-menu-btn nm-mobile">
                <span className="nm-bars" aria-hidden><i /><i /></span><span>Workspace</span>
             </button>
             <button
                onClick={openPalette}
                className="nav-act relative z-10 hidden items-center gap-2 p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                aria-label="Search and commands (Ctrl+K)"
                title="Search & commands (Ctrl+K)"
             >
                <Search className="w-4 h-4" />
             </button>
             <div className="relative" ref={calendarRef}>
                <button
                   onClick={() => setIsCalendarOpen(prev => !prev)}
                   className={`nav-act relative z-10 p-2 rounded-lg transition-colors cursor-pointer max-lg:hidden ${
                     isCalendarOpen
                       ? "nav-active-pill text-[var(--text-primary)]"
                       : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                   }`}
                   aria-label="Study Planner Quick Access"
                   title="Study Planner"
                >
                   <CalendarIcon className="w-4 h-4" />
                </button>
                {/* Already renders as a fixed, full-width bottom-anchored sheet below
                    sm: (calendar-quick-panel.tsx), so this stays visible at every
                    width rather than moving into the mobile menu. */}
                <AnimatePresence>
                   {isCalendarOpen && (
                      <CalendarQuickPanel onClose={() => setIsCalendarOpen(false)} />
                   )}
                </AnimatePresence>
             </div>

             <div className="relative" ref={todoRef}>
                <button
                   onClick={() => setIsTodoOpen(prev => !prev)}
                   className={`nav-act relative z-10 p-2 rounded-lg transition-colors cursor-pointer max-lg:hidden ${
                     isTodoOpen
                       ? "nav-active-pill text-[var(--text-primary)]"
                       : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                   }`}
                   aria-label="To-Do List Quick Access"
                   title="To-Do List"
                >
                   <ListTodo className="w-4 h-4" />
                </button>
                <AnimatePresence>
                   {isTodoOpen && <TodoQuickPanel />}
                </AnimatePresence>
             </div>

             {/* Focus Target and Dev Reset move into the mobile menu below sm:/lg: —
                 with Calendar + Todo already taking two slots, keeping all five
                 (plus theme toggle, account, hamburger) in one row left every icon
                 nearly untappable on a phone, and Sign In specifically label-less
                 (its text is hidden below sm: — see AccountButton). GoalSliderPanel
                 itself renders as a centered fixed modal outside this row (not
                 anchored to this button), so triggering it from the mobile menu
                 instead needs no extra plumbing. */}
             <button
                onPointerEnter={() => { loadGoalPanel().catch(() => {}); }}
                onFocus={() => { loadGoalPanel().catch(() => {}); }}
                onClick={() => setIsGoalSliderOpen(true)}
                className={`nav-act z-10 flex relative p-2 rounded-lg transition-colors cursor-pointer max-lg:hidden ${
                  isGoalSliderOpen
                    ? "nav-active-pill text-[var(--text-primary)]"
                    : isFocusTargetActive
                      ? "text-amber-600 dark:text-amber-400 bg-amber-500/15 ring-1 ring-amber-500/40 hover:bg-amber-500/25"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
                aria-label="Focus Target"
                title={isFocusTargetActive ? `Focus Target active — ${targetPercent}% syllabus` : "Focus Target"}
             >
                <Target className="w-4 h-4" />
                {/* "A goal is configured" is a persistent state, so it gets its own amber
                    treatment (tinted fill + ring + dot) rather than reusing the indigo fill
                    that means "this panel is currently open" on the Calendar/To-Do buttons.
                    The dot alone was too easy to miss. */}
                {isFocusTargetActive && (
                   <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-400 border border-[var(--surface)]" />
                )}
             </button>

             <LeaderboardButton />
             {/* Tools (Downloads is one of the tools on the Tools page). */}
             <Link
                href={TOOLS_HOME}
                className={`nav-act z-10 hidden relative p-2 rounded-lg transition-colors ${
                  isToolPath(pathname ?? "") || pathname === TOOLS_HOME || pathname?.startsWith("/downloads") ? "nav-active-pill text-[var(--text-primary)]" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
                aria-label="Tools"
                title="Tools"
             >
                <Wrench className="w-4 h-4" />
             </Link>

             <div className="relative z-10 hidden sm:block w-px h-5 bg-[var(--border)] mx-0.5" />

             {lookModes === "both" && <button
                onClick={(e) => toggleTheme(e)}
                className="nav-act relative z-10 p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] rounded-lg transition-colors cursor-pointer overflow-hidden"
                aria-label="Toggle Theme"
                suppressHydrationWarning
             >
                {/* Pure-CSS swap keyed off the <html> dark class: the right icon is correct from the
                    first paint, so navigating between layouts never replays a sun/moon animation. */}
                <Sun className="hidden dark:block w-4 h-4" />
                <Moon className="block dark:hidden w-4 h-4" />
             </button>}

             <div className="relative z-10 flex items-center"><BranchChip variant="row" compact /></div>

             <div className="relative z-10 w-px h-5 bg-[var(--border)] mx-0.5" />

             <div className="relative z-10 flex items-center"><AccountButton /></div>

          </div>
        </div>
      </div>

    </header>

    <AnimatePresence>
      {isGoalSliderOpen && <GoalSliderPanel onClose={() => setIsGoalSliderOpen(false)} />}
    </AnimatePresence>
    </>
  );
}
