"use client";

/**
 * Desktop navigation (lg and up): a quiet rail with the five places. The place you are in lists its own pages beneath it.
 * Collapses to icons (remembered on this device) for small laptops; the width is the CSS variable --rail-w on <html>, which the
 * top bar and the page scroller read, so nothing overlaps.
 */
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { BrandMark, Wordmark } from "@/components/brand/wordmark";
import { DESTINATIONS, destinationOf } from "@/lib/nav/destinations";
import { useInterviewAccess } from "@/components/interview/interview-gate";
import { lastReviewHref } from "./review-tabs";

const KEY = "renyxera:rail-mini";

function Rail() {
  const path = usePathname() ?? "/";
  const q = useSearchParams();
  const interview = useInterviewAccess();
  const [mini, setMini] = useState(false);
  const [reviewHref, setReviewHref] = useState("/mistakes");
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the folded state is kept on this device
    try { setMini(localStorage.getItem(KEY) === "1"); } catch { /* storage off */ }
  }, []);
  useEffect(() => { document.documentElement.classList.toggle("rail-mini", mini); try { localStorage.setItem(KEY, mini ? "1" : "0"); } catch { /* storage off */ } }, [mini]);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- "Review" reopens the tab used last
  useEffect(() => { setReviewHref(lastReviewHref()); }, [path]);
  const cur = destinationOf(path);
  const list = DESTINATIONS.filter((d) => !d.gated || interview);

  return (
    <nav aria-label="Main" className="app-rail fixed bottom-2 left-2 top-2 z-40 hidden w-[var(--rail-w)] flex-col lg:flex">
      <Link href="/" aria-label="RENYXERA, Today" className={`flex h-14 shrink-0 items-center gap-2.5 ${mini ? "justify-center" : "px-4"}`}>
        <BrandMark className="h-8 w-8 shrink-0" />
        {!mini && <span className="rail-word"><Wordmark /></span>}
      </Link>
      <ul className={`mt-2 flex-1 space-y-0.5 overflow-y-auto overflow-x-hidden ${mini ? "px-2" : "px-2.5"} [scrollbar-width:none]`}>
        {list.map((d) => {
          const on = cur?.id === d.id;
          return (
            <li key={d.id}>
              <Link href={d.href} aria-current={on && d.pages.every((pg) => !pg.on(path, q)) ? "page" : undefined} data-on={on ? "" : undefined} title={mini ? d.label : undefined} aria-label={mini ? d.label : undefined} className={`rail-dest ${mini ? "justify-center !px-0" : ""}`}>
                <d.icon className="h-[18px] w-[18px] shrink-0" aria-hidden />
                {!mini && <span className="truncate">{d.label}</span>}
              </Link>
              {on && !mini && d.pages.length > 0 && (
                <ul className="mb-2 ml-[1.15rem] mt-0.5 border-l border-[var(--border)] pl-2">
                  {d.pages.map((pg) => (
                    <li key={pg.href}><Link href={pg.label === "Review" && d.id === "study" ? reviewHref : pg.href} aria-current={pg.on(path, q) ? "page" : undefined} className="rail-page">{pg.label}</Link></li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
      <button type="button" onClick={() => setMini((m) => !m)} aria-label={mini ? "Show the menu names" : "Fold the menu to icons"} title={mini ? "Show names" : "Fold to icons"} className={`m-2.5 flex h-10 shrink-0 items-center gap-2 rounded-[10px] text-sm text-[var(--text-secondary)] hover:bg-[var(--surface-secondary)] hover:text-[var(--text-primary)] ${mini ? "justify-center" : "px-3"}`}>
        {mini ? <PanelLeftOpen className="h-4 w-4" aria-hidden /> : <><PanelLeftClose className="h-4 w-4" aria-hidden />Fold</>}
      </button>
    </nav>
  );
}

export function AppRail() { return <Suspense fallback={null}><Rail /></Suspense>; }

/** Phones and tablets: the current place's pages as one scrolling strip at the top of the screen. */
function Strip() {
  const path = usePathname() ?? "/";
  const q = useSearchParams();
  const [reviewHref, setReviewHref] = useState("/mistakes");
  // eslint-disable-next-line react-hooks/set-state-in-effect -- "Review" reopens the tab used last
  useEffect(() => { setReviewHref(lastReviewHref()); }, [path]);
  const cur = destinationOf(path);
  useEffect(() => {
    const el = document.querySelector<HTMLElement>(".section-strip [aria-current='page']");
    el?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [path]);
  if (!cur || cur.pages.length < 2) return null;
  return (
    <nav aria-label={`${cur.label} pages`} className="section-strip -mx-1 mb-3 flex gap-1 overflow-x-auto px-1 [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden">
      {cur.pages.map((pg) => (
        <Link key={pg.href} href={pg.label === "Review" && cur.id === "study" ? reviewHref : pg.href} aria-current={pg.on(path, q) ? "page" : undefined} className="strip-tab">{pg.label}</Link>
      ))}
    </nav>
  );
}
export function SectionStrip() { return <Suspense fallback={null}><Strip /></Suspense>; }
