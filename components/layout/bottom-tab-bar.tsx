"use client";

import { TEST_CENTRE, TEST_CENTRE_HREF, isTestCentrePath } from "@/lib/test-centre/brand";
import { MENTOR_HOME } from "@/lib/mentor/links";
import { HUB_NAME } from "@/lib/mentor/brand";
import { useEffect, useState } from "react";
import { MobileMenu, type MenuTile } from "./mobile-menu";
import { LayoutGroup, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SocialDot } from "@/components/friends/social-dot";
import { useInterviewAccess } from "@/components/interview/interview-gate";
import { Briefcase, BrainCircuit, LayoutDashboard, Library, ListTree, Menu, PieChart, ClipboardCheck, X, BookOpenText, Swords } from "lucide-react";
import { isReviewPath, lastReviewHref } from "./review-tabs";
import { useAuthStore } from "@/store/use-auth-store";
import { CITADEL, CITADEL_HREF, isCitadelPath } from "@/lib/citadel/brand";
import { Castle } from "lucide-react";

/**
 * Phone/tablet tab bar (below lg): the four places a student goes most, within thumb reach. "More" slides a sheet up
 * from the bottom with only the pages that aren't already in the bar (Review, Analytics, Interview, Browse topics, Tools).
 */
export function BottomTabBar() {
  const pathname = usePathname() ?? "";
  const interview = useInterviewAccess();   // only the allowed accounts get the Interview door
  const [reviewHref, setReviewHref] = useState("/mistakes");
  const [more, setMore] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    // Hide the dock while reading down, bring it back on any scroll up (and near the top). Scroll containers do not bubble, so listen in the capture phase.
    const last = new WeakMap<EventTarget, number>();
    const onScroll = (e: Event) => {
      const t = e.target as HTMLElement | Document;
      const y = t instanceof Document ? window.scrollY : (t as HTMLElement).scrollTop;
      const p = last.get(t) ?? y;
      last.set(t, y);
      if (y < 80 || y < p - 6) setHidden(false);
      else if (y > p + 6) setHidden(true);
    };
    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    return () => document.removeEventListener("scroll", onScroll, true);
  }, []);
  useEffect(() => { setHidden(false); }, [pathname]);
  // other floating bars (the profile's save bar) sit lower while the dock is tucked away, instead of hovering over a gap
  useEffect(() => { const d = document.documentElement; if (hidden) d.setAttribute("data-dock-hidden", ""); else d.removeAttribute("data-dock-hidden"); return () => d.removeAttribute("data-dock-hidden"); }, [hidden]);
  useEffect(() => {
    const toggle = () => setMore((o) => !o);
    window.addEventListener("renyxera:open-more-menu", toggle);
    return () => window.removeEventListener("renyxera:open-more-menu", toggle);
  }, []);
  useEffect(() => { setReviewHref(lastReviewHref()); }, [pathname]);
  useEffect(() => { setMore(false); }, [pathname]);
  useEffect(() => {
    if (!more) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMore(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [more]);

  const on = "text-[#0f6b4a] dark:text-[#4af5bf]";
  const tabs = [
    // Four places, Citadel Clash and More: the name shows under the active icon only, so the bar stays calm. Citadel Clash is last, with its own look.
    { label: "Home", short: "Home", href: "/", icon: LayoutDashboard, active: pathname === "/" },
    { label: TEST_CENTRE, short: "Tests", href: TEST_CENTRE_HREF, icon: ClipboardCheck, active: isTestCentrePath(pathname) },
    { label: HUB_NAME, short: "Desk", href: MENTOR_HOME, icon: BrainCircuit, active: (pathname.startsWith("/ai-mentor") || pathname.startsWith("/ai-desk") || pathname.startsWith("/ai-tutor")) },
    { label: "Study materials", short: "Study", href: "/study", icon: BookOpenText, active: pathname.startsWith("/study") },
    { label: CITADEL, short: "Clash", href: CITADEL_HREF, icon: Castle, active: isCitadelPath(pathname), citadel: true },
  ];
  const rest: MenuTile[] = [
    { label: "Review", hint: "Mistakes, bookmarks, notes, revision", tint: "rose", href: reviewHref, icon: Library, active: isReviewPath(pathname) },
    { label: "Analytics", hint: "Your progress", tint: "peri", href: "/analytics", icon: PieChart, active: pathname.startsWith("/analytics") },
    ...(interview ? [{ label: "Interview", hint: "Books, flashcards, code lab, mock interviews", tint: "butter", wide: true, href: "/interview", icon: Briefcase, active: pathname.startsWith("/interview") }] : []),
    { label: "Browse topics", hint: "Every topic, one tap", tint: "sky", href: "/browse", icon: ListTree, active: pathname.startsWith("/browse") },
  ];
  const moreActive = rest.some((r) => r.active);

  return (
    <>
      {/* Floating glass dock (research: a floating pill, 3 to 5 items, an expanding label on the active one, safe-area spacing). The active page is a dark
          pill that glides between items and shows its name; the rest are icons. */}
      <nav aria-label="Main" data-hidden={hidden && !more ? "" : undefined} className={`bottom-dock lg:hidden fixed inset-x-3 z-40`} style={{ bottom: "calc(12px + env(safe-area-inset-bottom))" }}>
        <LayoutGroup id="bottom-dock">
          <ul className="bottom-dock__bar mx-auto flex max-w-md items-stretch justify-between gap-0.5 p-1.5">
            {tabs.map((t) => (
              <li key={t.label} className="min-w-0 flex-1">
                <Link href={t.href} aria-label={t.label} aria-current={t.active ? "page" : undefined} data-active={t.active && !more ? "" : undefined} className={`dock-item ${"citadel" in t && t.citadel ? "citadel-nav dock-citadel" : ""} ${"citadel" in t && t.citadel && t.active ? "is-on" : ""}`}>
                  {t.active && !more && !("citadel" in t && t.citadel) && <motion.span layoutId="bottom-dock-pill" className="dock-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                  <span className="relative"><t.icon className="dock-icon h-5 w-5" />{"citadel" in t && t.citadel ? <SocialDot className="absolute -right-1.5 -top-1" /> : null}</span>
                  <span className="dock-label">{t.short ?? t.label}</span>
                </Link>
              </li>
            ))}
            <li className="min-w-0 flex-1">
              <button type="button" aria-haspopup="dialog" aria-expanded={more} aria-label="More pages" onClick={() => setMore((o) => !o)} data-active={more || moreActive ? "" : undefined} className="dock-item cursor-pointer">
                {(more || moreActive) && <motion.span layoutId="bottom-dock-pill" className="dock-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className="relative">{more ? <X className="dock-icon h-5 w-5" /> : <Menu className="dock-icon h-5 w-5" />}{!more ? <SocialDot plain className="absolute -right-1 -top-0.5" /> : null}</span>
                <span className="dock-label">More</span>
              </button>
            </li>
          </ul>
        </LayoutGroup>
      </nav>

      <MobileMenu open={more} onClose={() => setMore(false)} rest={rest} />
    </>
  );
}
