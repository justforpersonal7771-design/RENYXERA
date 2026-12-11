"use client";

/**
 * Navigation (redesign concept C, chosen 12 Dec 2026): a floating dock at the bottom of every screen with the five places, search and the
 * Mentor. The current place's own pages are underline tabs under the top bar (SectionStrip). Same pattern on laptop and phone.
 * Places and pages: lib/nav/destinations.ts.
 */
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { MessageCircle, Search } from "lucide-react";
import { SocialDot } from "@/components/friends/social-dot";
import { DESTINATIONS, destinationOf } from "@/lib/nav/destinations";
import { useInterviewAccess } from "@/components/interview/interview-gate";
import { MENTOR_HOME } from "@/lib/mentor/links";
import { lastReviewHref } from "./review-tabs";

const openPalette = () => window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true }));

export function NavDock() {
  const path = usePathname() ?? "/";
  const interview = useInterviewAccess();
  const cur = destinationOf(path);
  const list = DESTINATIONS.filter((d) => !d.gated || interview);
  return (
    <nav aria-label="Main" className="nav-dock fixed left-1/2 z-40 -translate-x-1/2" style={{ bottom: "calc(14px + env(safe-area-inset-bottom))" }}>
      <ul className="nav-dock__bar">
        {list.map((d) => (
          <li key={d.id}>
            <Link href={d.href} aria-label={d.label} aria-current={cur?.id === d.id ? "page" : undefined} className="nav-dock__item">
              <span className="relative"><d.icon className="h-[18px] w-[18px]" aria-hidden />{d.id === "clash" ? <SocialDot className="absolute -right-1.5 -top-1" /> : null}</span>
              <span className="nav-dock__label">{d.label}</span>
            </Link>
          </li>
        ))}
        <li aria-hidden className="nav-dock__sep" />
        <li className="hidden md:block"><button type="button" onClick={openPalette} className="nav-dock__search" aria-label="Search lessons, questions and pages (Ctrl+K)"><Search className="h-4 w-4" aria-hidden /><span>Search or ask</span></button></li>
        <li className="md:hidden"><button type="button" onClick={openPalette} className="nav-dock__item" aria-label="Search"><Search className="h-[18px] w-[18px]" aria-hidden /></button></li>
        <li><Link href={MENTOR_HOME} aria-label="Mentor" aria-current={path.startsWith("/ai-mentor") ? "page" : undefined} className="nav-dock__item"><MessageCircle className="h-[18px] w-[18px]" aria-hidden /><span className="nav-dock__label">Mentor</span></Link></li>
      </ul>
    </nav>
  );
}

function Strip() {
  const path = usePathname() ?? "/";
  const q = useSearchParams();
  const [reviewHref, setReviewHref] = useState("/mistakes");
  // eslint-disable-next-line react-hooks/set-state-in-effect -- "Review" reopens the tab used last
  useEffect(() => { setReviewHref(lastReviewHref()); }, [path]);
  const cur = destinationOf(path);
  useEffect(() => { document.querySelector<HTMLElement>(".section-strip [aria-current='page']")?.scrollIntoView({ block: "nearest", inline: "center" }); }, [path]);
  if (!cur || cur.pages.length < 2) return null;
  return (
    <nav aria-label={`${cur.label} pages`} className="section-strip">
      {cur.pages.map((pg) => (
        <Link key={pg.href} href={pg.label === "Review" && cur.id === "study" ? reviewHref : pg.href} aria-current={pg.on(path, q) ? "page" : undefined} className="strip-tab">{pg.label}</Link>
      ))}
    </nav>
  );
}
export function SectionStrip() { return <Suspense fallback={null}><Strip /></Suspense>; }
