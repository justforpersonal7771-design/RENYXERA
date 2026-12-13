"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { StudyStripMini } from "@/components/study/study-loop";
import { useDeskLoad, useRevisionDue } from "@/lib/desk/revision";

export const REVIEW_TABS = [
  { href: "/mistakes", label: "Mistakes" },
  { href: "/bookmarks", label: "Bookmarks" },
  { href: "/notes", label: "Notes" },
  { href: "/revision", label: "Revision" },
] as const;

const LAST_KEY = "review:last-tab";
export const isReviewPath = (p: string | null) => !!p && REVIEW_TABS.some((t) => p === t.href || p.startsWith(`${t.href}/`));
/** Where the navbar "Review" item goes: the tab the student used last (mistakes by default). */
export function lastReviewHref() {
  try { const v = localStorage.getItem(LAST_KEY); if (v && REVIEW_TABS.some((t) => t.href === v)) return v; } catch {}
  return "/mistakes";
}

/**
 * One "Review" section: Mistakes, Bookmarks and Revision were three near-identical navbar
 * entries; they now share this tab bar and a single navbar item. The URLs stay the same so
 * every existing link and bookmark still works. Hidden inside a running revision session.
 */
export function ReviewTabs() {
  const path = usePathname();
  const current = REVIEW_TABS.find((t) => path === t.href)?.href;
  useDeskLoad(); const rev = useRevisionDue();
  useEffect(() => { if (current) try { localStorage.setItem(LAST_KEY, current); } catch {} }, [current]);
  if (!current) return null;
  return (
    <>
    <div className="ed review-head shrink-0 mb-3">
      <nav aria-label="Review" className="ed-tabs no-scrollbar">
        {REVIEW_TABS.map((t) => {
          const on = t.href === current;
          return (
            <Link key={t.href} href={t.href} aria-current={on ? "page" : undefined} data-cur className={on ? "on" : ""}>
              <span>{t.label}</span>
              {t.href === "/revision" && rev.due > 0 && <b aria-label={`${rev.due} due today`}>{rev.due > 99 ? "99+" : rev.due}</b>}
            </Link>
          );
        })}
      </nav>
    </div>
    {/* study sits under the heading and toggle on all three review screens; room around it so its shadows are not clipped */}
    <div className="shrink-0 px-1.5 pb-2.5"><StudyStripMini /></div>
    </>
  );
}
