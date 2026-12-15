"use client";

/**
 * The course map for a long book (Placement Ready: 9 parts, 40 subjects, 280+ lessons).
 * Level 1: one poster cell per part with its hours and progress. Level 2: one part, its subjects as folding groups.
 * Nobody scrolls a 280-row list: you pick a part, then open a subject.
 */
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown, Check } from "lucide-react";
import type { ReactNode } from "react";
import type { IvDoc } from "@/components/interview/interview-gate";
import { partOf } from "@/lib/interview/tracks";
import { Bar } from "@/components/interview/studio-ui";

export type PartGroup = { n: number; name: string; subjects: { name: string; docs: IvDoc[] }[]; docs: IvDoc[] };

export function buildParts(lessons: IvDoc[]): PartGroup[] {
  const m = new Map<number, PartGroup>();
  for (const d of lessons) {
    const p = partOf(d.meta?.part); if (!p) continue;
    const g = m.get(p.n) ?? { n: p.n, name: p.name, subjects: [], docs: [] };
    g.docs.push(d);
    const sn = d.meta?.subject || "Lessons";
    let s = g.subjects.find((x) => x.name === sn); if (!s) { s = { name: sn, docs: [] }; g.subjects.push(s); }
    s.docs.push(d);
    m.set(p.n, g);
  }
  return [...m.values()].sort((a, b) => a.n - b.n);
}

const mins = (ds: IvDoc[]) => ds.reduce((a, d) => a + (d.meta?.minutes ?? 0), 0);
export const hours = (m: number) => (m >= 90 ? `${Math.round(m / 60)} h` : `${m} min`);
const pct = (ds: IvDoc[], done: Set<string>) => (ds.length ? Math.round((ds.filter((d) => done.has(d.id)).length / ds.length) * 100) : 0);

export function PartMap({ parts, done, href, about }: { parts: PartGroup[]; done: Set<string>; href: (n: number) => string; about?: ReactNode }) {
  return (
    <div className="ed">
      {about}
      <ol className="ivp-map" aria-label="Parts of the book">
        {parts.map((p) => {
          const pc = pct(p.docs, done), star = p.docs.filter((d) => d.meta?.star).length;
          return (
            <li key={p.n}>
              <Link href={href(p.n)} className="ed-cell ivp-cell" data-done={pc === 100 || undefined}>
                <div className="flex items-start justify-between gap-3"><small>Part {p.n}</small><span className="ivp-n" aria-hidden>{String(p.n).padStart(2, "0")}</span></div>
                <div>
                  <div className="mid">{p.name}</div>
                  <p>{p.subjects.length} {p.subjects.length === 1 ? "subject" : "subjects"} · {p.docs.length} {p.docs.length === 1 ? "lesson" : "lessons"} · {hours(mins(p.docs))}{star ? ` · ${star} core` : ""}</p>
                  <div className="mt-3 flex items-center gap-3"><span className="flex-1"><Bar pct={pc} label={`Part ${p.n}: ${pc}% read`} /></span><span className="font-num text-xs font-bold">{pc}%</span></div>
                </div>
                <span className="tail">{pc === 0 ? "Open" : pc === 100 ? "Read all" : "Continue"}<ArrowRight className="h-4 w-4" aria-hidden /></span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function PartView({ parts, part, done, href, mapHref, row, openSubject }: { parts: PartGroup[]; part: PartGroup; done: Set<string>; href: (n: number) => string; mapHref: string; row: (d: IvDoc, n: number) => ReactNode; openSubject?: string }) {
  const offsets = part.subjects.reduce<number[]>((a, x, k) => [...a, k ? a[k - 1] + part.subjects[k - 1].docs.length : 0], []);
  const i = parts.findIndex((p) => p.n === part.n), prev = parts[i - 1], next = parts[i + 1];
  return (
    <div className="ed">
      <nav aria-label="Parts" className="ivp-parts">
        <Link href={mapHref} className="ivp-chip">All parts</Link>
        {parts.map((p) => <Link key={p.n} href={href(p.n)} aria-current={p.n === part.n ? "page" : undefined} className="ivp-chip" data-done={pct(p.docs, done) === 100 || undefined}><b>{p.n}</b><span>{p.name}</span></Link>)}
      </nav>
      <div className="ivp-parthead">
        <p className="ed-mono opacity-60">Part {part.n} · {part.docs.length} lessons · {hours(mins(part.docs))}</p>
        <h2>{part.name}</h2>
        <div className="mt-3 flex max-w-md items-center gap-3"><span className="flex-1"><Bar pct={pct(part.docs, done)} label={`Part ${part.n} progress`} /></span><span className="font-num text-sm font-bold">{pct(part.docs, done)}%</span></div>
      </div>
      <div>
        {part.subjects.map((s, si) => {
          const sp = pct(s.docs, done), unread = s.docs.find((d) => !done.has(d.id));
          const open = openSubject ? s.name === openSubject : (part.subjects.length === 1 || (unread && !part.subjects.slice(0, si).some((x) => x.docs.some((d) => !done.has(d.id)))) || false);
          return (
            <details key={s.name} className="ivp-sub" open={open}>
              <summary>
                <span className="ivp-sub-n font-num">{String(si + 1).padStart(2, "0")}</span>
                <span className="min-w-0 flex-1"><span className="ivp-sub-t">{s.name}</span><span className="ivp-sub-m">{s.docs.length} {s.docs.length === 1 ? "lesson" : "lessons"} · {hours(mins(s.docs))}</span></span>
                <span className="hidden w-28 sm:block"><Bar pct={sp} label={`${s.name}: ${sp}% read`} /></span>
                <span className="font-num w-10 text-right text-xs font-bold">{sp === 100 ? <Check className="ml-auto h-4 w-4 text-[var(--iv-ready)]" aria-label="All read" /> : `${sp}%`}</span>
                <ChevronDown className="ivp-chev h-4 w-4" aria-hidden />
              </summary>
              <ol>{s.docs.map((d, k) => row(d, offsets[si] + k + 1))}</ol>
            </details>
          );
        })}
      </div>
      <div className="ivp-pager">
        {prev ? <Link href={href(prev.n)}><ArrowLeft className="h-4 w-4" aria-hidden /><span><small>Previous part</small>{prev.name}</span></Link> : <span />}
        {next ? <Link href={href(next.n)} className="text-right"><span><small>Next part</small>{next.name}</span><ArrowRight className="h-4 w-4" aria-hidden /></Link> : <span />}
      </div>
    </div>
  );
}
