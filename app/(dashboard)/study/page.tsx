"use client";

/**
 * Study library home: your reading numbers on top (read-only tilt cards), the study loop, then the bookshelf.
 * Study is a separate product from Plus and Pro (docs/study-materials/13, migration 0063): everyone reads the sample topics;
 * bought packs open the rest. Packs and bundles open in a window (components/study/study-shop-modal.tsx) from "Get books",
 * a book's page and the unlock cards; /study?shop=1 and /study#packs open it directly.
 */
import { useEffect, useState } from "react";
import { EdHead } from "@/components/ui/editorial";
import { Bookshelf } from "@/components/study/bookshelf";
import { CS_SHELF } from "@/lib/study/catalog";
import { FREE_TOPICS } from "@/lib/study/packs";
import { highlightCount, readSeen } from "@/lib/study/progress";
import { useStudyAccess } from "@/lib/study/use-study-access";
import { openStudyShop } from "@/store/use-study-shop-store";
import { BranchSoon } from "@/components/branch/branch-soon";
import { getCurrentBranch } from "@/lib/branch/current";

const readyChapters = CS_SHELF.flatMap((b) => b.chapters.filter((c) => c.href).map((c) => ({ b, c, topics: Number(/(\d+)\s+topics?/.exec(c.ready ?? "")?.[1] ?? 0) })));
const totalTopics = readyChapters.reduce((s, x) => s + x.topics, 0);
const readyBooks = CS_SHELF.filter((b) => b.chapters.some((c) => c.href)).length;
const subjectsWithBooks = CS_SHELF.filter((b) => b.chapters.some((c) => c.href));
const sampleTopics = CS_SHELF.filter((b) => b.chapters.some((c) => c.href)).length * FREE_TOPICS;

export default function StudyPage() {
  const access = useStudyAccess();
  const [soon, setSoon] = useState(false); // study books exist for Computer Science only so far
  // eslint-disable-next-line react-hooks/set-state-in-effect -- the branch is read from this browser after mount
  useEffect(() => { setSoon(getCurrentBranch() !== "CSE"); }, []);
  const [stats, setStats] = useState<{ read: number; chapters: number; subjects: number; hl: number } | null>(null);
  useEffect(() => {
    const seen = readSeen();
    const chs = new Set(Object.values(seen).map((v) => v.ch));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- device-only progress, read once after mount
    setStats({ read: Object.keys(seen).length, chapters: chs.size, subjects: subjectsWithBooks.filter((b) => b.chapters.some((c) => c.href && chs.has(c.href))).length, hl: highlightCount() });
    if (new URLSearchParams(window.location.search).has("shop") || window.location.hash === "#packs") openStudyShop("Study packs and bundles");
  }, []);
  const open = access.all ? totalTopics : sampleTopics;
  const pct = stats && subjectsWithBooks.length ? Math.min(100, Math.round((stats.subjects / subjectsWithBooks.length) * 100)) : 0;
  if (soon) return <div className="p-4 sm:p-6"><BranchSoon feature="study" /></div>;
  return (
    <div className="space-y-0 pb-8">
      <EdHead meta={["The GATE CS library", "10 books · 69 chapters · a lab in every topic"]} line1="Read it once," line2={<><em>properly.</em></>} />
      <div className="ed"><Bookshelf aside={
        <section aria-label="Your reading" className="grid grid-cols-2 border-l border-[var(--e-ink)]">
          <div className="ed-cell !min-h-[150px] !gap-3 border-b border-[var(--e-ink)]"><small>Subject progress</small><div><div className="mid"><span className="font-num">{stats?.subjects ?? 0}</span><span className="text-[.45em] opacity-60"> / {subjectsWithBooks.length}</span></div><div className="mt-3 h-[3px] bg-[color-mix(in_srgb,currentColor_16%,transparent)]"><div className="h-full bg-[var(--e-acc)]" style={{ width: `${pct}%` }} /></div></div></div>
          <div className="ed-cell !min-h-[150px] !gap-3 border-b border-[var(--e-ink)]"><small>Chapters started</small><div className="mid"><span className="font-num">{stats?.chapters ?? 0}</span><span className="text-[.45em] opacity-60"> / {readyChapters.length}</span></div></div>
          <div className="ed-cell !min-h-[150px] !gap-3"><small>Highlights saved</small><div><div className="mid font-num">{stats?.hl ?? 0}</div><p className="!mt-1 text-xs">select text in a lesson</p></div></div>
          <div className="ed-cell !min-h-[150px] !gap-3"><small>Library so far</small><div><div className="mid"><span className="font-num">{totalTopics}</span><span className="ml-2 text-[.45em] opacity-60">topics</span></div><p className="!mt-1 text-xs">{readyBooks} books · {readyChapters.length} chapters</p></div></div>
        </section>
      } /></div>
    </div>
  );
}
