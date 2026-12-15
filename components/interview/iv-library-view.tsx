"use client";

/**
 * The Studio Library. Not a bookshelf: a ledger you pick from in three steps, role, then book, then lesson.
 * Lessons are ranked by how often interviewers ask them (from each book's front matter), with time and your status beside each.
 * Desktop: roles and books in a left column, the ranked list on the right. Phones: role chips, a book picker, then the list.
 */
import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Search, X } from "lucide-react";
import { CustomDropdown } from "@/components/ui/custom-dropdown";
import type { IvDoc } from "@/components/interview/interview-gate";
import { useIvLibrary } from "@/components/interview/use-iv-library";
import { TRACKS, trackOf, chanceOf, type Track } from "@/lib/interview/tracks";
import { accent, Bar, Chance } from "@/components/interview/studio-ui";
import { PartMap, PartView, buildParts } from "@/components/interview/iv-parts";

const lessonHref = (id: string) => `/interview/read?doc=${encodeURIComponent(id)}`;
const libHref = (track: string, book?: string) => `/interview/read?track=${track}${book ? `&book=${encodeURIComponent(book)}` : ""}`;
type Sort = "chance" | "order";

function Row({ d, n, status, tint }: { d: IvDoc; n: number; status: "done" | "reading" | ""; tint?: string }) {
  return (
    <li className="border-t border-[var(--iv-rule)]" style={tint ? accent(tint) : undefined}>
      <Link href={lessonHref(d.id)} className="ivs-row grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 px-4 py-3 sm:grid-cols-[2.25rem_minmax(0,1fr)_9.5rem_3.5rem_5.5rem] sm:px-5">
        <span className="iv-num text-sm text-[var(--iv-ink-3)]">{String(n).padStart(2, "0")}</span>
        <span className="min-w-0">
          <span className={`block truncate text-[15px] ${status === "done" ? "text-[var(--iv-ink-2)]" : "font-medium text-[var(--iv-ink)]"}`}>{d.title}</span>
          <span className="mt-0.5 flex items-center gap-3 sm:hidden"><Chance level={chanceOf(d)} short />{d.meta?.minutes ? <span className="iv-num text-xs text-[var(--iv-ink-3)]">{d.meta.minutes} min</span> : null}</span>
        </span>
        <span className="hidden sm:block"><Chance level={chanceOf(d)} /></span>
        <span className="iv-num hidden text-right text-[13px] text-[var(--iv-ink-3)] sm:block">{d.meta?.minutes ? `${d.meta.minutes} min` : ""}</span>
        <span className="flex items-center justify-end gap-1.5 text-[13px]">
          {status === "done" ? <><Check className="h-3.5 w-3.5 text-[var(--iv-ready)]" aria-hidden /><span className="text-[var(--iv-ink-2)]">Read</span></>
            : status === "reading" ? <span className="font-medium text-[var(--track-accent)]">Reading</span>
            : <ArrowRight className="h-4 w-4 text-[var(--iv-ink-3)]" aria-label="Open" />}
        </span>
      </Link>
    </li>
  );
}

export function IvLibraryView({ track: trackParam, book: bookParam, part: partParam }: { track?: string | null; book?: string | null; part?: string | null }) {
  const router = useRouter();
  const { ready, docs, done, progress } = useIvLibrary();
  const [q, setQ] = useState("");
  const [sortPick, setSort] = useState<Sort | null>(null);
  const [short, setShort] = useState(false);
  const reading = useMemo(() => new Set(progress.filter((p) => p.status === "reading").map((p) => p.doc_id)), [progress]);
  const status = (id: string): "done" | "reading" | "" => (done.has(id) ? "done" : reading.has(id) ? "reading" : "");

  const byBook = useMemo(() => { const m = new Map<string, IvDoc[]>(); for (const d of docs) m.set(d.book, [...(m.get(d.book) ?? []), d]); return m; }, [docs]);
  const tracks: Track[] = useMemo(() => {
    const known = new Set(TRACKS.flatMap((t) => t.books)), extra = [...byBook.keys()].filter((b) => !known.has(b));
    return [...TRACKS, ...(extra.length ? [{ id: "more", title: "More", blurb: "", tint: "sky" as const, books: extra }] : [])].map((t) => ({ ...t, books: t.books.filter((b) => byBook.has(b)) })).filter((t) => t.books.length);
  }, [byBook]);
  const lastDoc = useMemo(() => { const p = [...progress].sort((a, b) => b.updated_at.localeCompare(a.updated_at))[0]; return docs.find((d) => d.id === p?.doc_id); }, [progress, docs]);
  const book0 = bookParam && byBook.has(bookParam) ? bookParam : null;
  const t = (book0 ? tracks.find((x) => x.books.includes(book0)) : tracks.find((x) => x.id === trackParam)) ?? (lastDoc ? tracks.find((x) => x.books.includes(lastDoc.book)) : undefined) ?? tracks[0];
  const hits = useMemo(() => { const n = q.trim().toLowerCase(); return n.length < 2 ? [] : docs.filter((d) => (d.title + " " + d.book_title).toLowerCase().includes(n)).sort((a, b) => chanceOf(b) - chanceOf(a)).slice(0, 40); }, [q, docs]);

  if (!ready || !t) return <div className="skeleton-shimmer h-[70vh]" aria-hidden />;
  // a role with a single book (Placement Ready) opens straight into that book
  const book = book0 ?? (t.books.length === 1 ? t.books[0] : null);

  const scope = book ? byBook.get(book)! : t.books.flatMap((b) => byBook.get(b)!);
  const lessons = scope.filter((d) => d.kind === "chapter" && (!short || d.meta?.star));
  // Books with parts (Placement Ready) open in book order, grouped by part and subject.
  const grouped = !!book && lessons.some((d) => d.meta?.part);
  const sort: Sort = sortPick ?? (grouped ? "order" : "chance");
  const ranked = sort === "chance" ? [...lessons].sort((a, b) => chanceOf(b) - chanceOf(a) || a.book.localeCompare(b.book) || a.ord - b.ord) : [...lessons].sort((a, b) => a.book.localeCompare(b.book) || a.ord - b.ord);
  const back = book ? scope.filter((d) => d.kind !== "chapter") : [];
  const readN = scope.filter((d) => d.kind === "chapter" && done.has(d.id)).length, chN = scope.filter((d) => d.kind === "chapter").length;
  const resume = scope.find((d) => reading.has(d.id) && !done.has(d.id)) ?? ranked.find((d) => !done.has(d.id));
  const title = book ? byBook.get(book)![0].book_title : t.title;
  const parts = grouped ? buildParts(lessons) : [];
  const showParts = grouped && sort === "order" && q.trim().length < 2 && parts.length > 0;
  const partNo = partParam != null && partParam !== "" ? Number(partParam) : null;
  const activePart = showParts && partNo != null ? parts.find((p) => p.n === partNo) : undefined;
  const partHref = (n: number) => `${libHref(t.id, book ?? undefined)}&part=${n}`;
  const about = lessons.concat(scope.filter((d) => d.kind === "chapter")).find((d) => d.kind === "chapter" && !d.meta?.part);
  const pctOf = (ds: IvDoc[]) => { const c = ds.filter((d) => d.kind === "chapter"); return c.length ? Math.round((c.filter((d) => done.has(d.id)).length / c.length) * 100) : 0; };

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-3 lg:grid-cols-[17rem_minmax(0,1fr)]" style={accent(t.tint)}>
      {/* roles and books */}
      <aside aria-label="Roles and books" className="hidden lg:block">
        <div className="ivs-sheet sticky top-[var(--sticky-top,0px)] max-h-[calc(100dvh-7rem)] overflow-y-auto py-2">
          <p className="px-4 pb-1 pt-2 ivs-label">Roles</p>
          <ul>{tracks.map((x) => {
            const on = x.id === t.id, all = x.books.flatMap((b) => byBook.get(b)!);
            return (
              <li key={x.id} style={accent(x.tint)}>
                <Link href={libHref(x.id)} aria-current={on && !book ? "page" : undefined} className={`ivs-row flex items-center gap-2.5 px-4 py-2 text-sm ${on ? "font-semibold text-[var(--iv-ink)]" : "text-[var(--iv-ink-2)]"}`}>
                  <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-[3px] bg-[var(--track-accent)]" /><span className="min-w-0 flex-1 truncate">{x.title}</span><span className="iv-num text-xs text-[var(--iv-ink-3)]">{pctOf(all)}%</span>
                </Link>
                {on && (
                  <ul className="mb-1.5 ml-[1.35rem] border-l border-[var(--iv-rule)]">{x.books.map((b) => (
                    <li key={b}><Link href={libHref(x.id, b)} aria-current={book === b ? "page" : undefined} className={`flex items-center gap-2 py-1.5 pl-3 pr-4 text-[13px] hover:text-[var(--iv-ink)] ${book === b ? "font-semibold text-[var(--iv-ink)] [box-shadow:inset_2px_0_0_var(--track-accent)]" : "text-[var(--iv-ink-2)]"}`}><span className="min-w-0 flex-1 truncate">{byBook.get(b)![0].book_title}</span><span className="iv-num text-[11px] text-[var(--iv-ink-3)]">{pctOf(byBook.get(b)!)}%</span></Link></li>
                  ))}</ul>
                )}
              </li>
            );
          })}</ul>
        </div>
      </aside>

      <div className="min-w-0 space-y-3">
        {/* phones: role chips and a book picker */}
        <div className="space-y-2 lg:hidden">
          <div className="ivs-seg flex w-full overflow-x-auto">{tracks.map((x) => <Link key={x.id} href={libHref(x.id)} aria-current={x.id === t.id ? "page" : undefined}>{x.title.replace(": start here", "")}</Link>)}</div>
          {t.books.length > 1 && <CustomDropdown value={book ?? ""} onChange={(v) => router.push(libHref(t.id, v || undefined))} options={[{ label: `Every book in ${t.title}`, value: "" }, ...t.books.map((b) => ({ label: byBook.get(b)![0].book_title, value: b }))]} />}
        </div>

        <section aria-label={title} className="ivs-sheet overflow-hidden">
          <header className="relative px-5 pb-4 pt-5 sm:px-6">
            <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-[var(--track-accent)]" />
            <p className="ivs-label">{book ? t.title : "Role"}</p>
            <div className="mt-1 flex flex-wrap items-end gap-x-6 gap-y-3">
              <div className="min-w-[min(100%,16rem)] flex-1">
                <h1 className="ivp-title">{title}</h1>
                {!book && t.blurb && <p className="mt-1 max-w-3xl text-sm text-[var(--iv-ink-2)]">{t.blurb}</p>}
                <div className="mt-3 flex max-w-md items-center gap-3"><span className="flex-1"><Bar pct={chN ? (readN / chN) * 100 : 0} label={`${readN} of ${chN} lessons read`} /></span><span className="iv-num text-xs text-[var(--iv-ink-3)]">{readN}/{chN} read</span></div>
              </div>
              {resume && <Link href={lessonHref(resume.id)} className="btn-main !h-10 !px-4 text-sm"><span>{readN || reading.size ? "Continue" : "Start"}<span className="hidden sm:inline">: {resume.title.length > 30 ? resume.title.slice(0, 30) + "…" : resume.title}</span></span><ArrowRight className="h-4 w-4" aria-hidden /></Link>}
            </div>
          </header>

          {/* tools: search, sort, short path */}
          <div className="flex flex-wrap items-center gap-2 border-t border-[var(--iv-rule)] bg-[var(--iv-rail)] px-4 py-2.5 sm:px-5">
            <label className="flex min-w-[14rem] flex-1 items-center gap-2 rounded-[8px] border border-[var(--iv-rule)] bg-[var(--iv-stage)] px-3 py-2">
              <Search className="h-4 w-4 shrink-0 text-[var(--iv-ink-3)]" aria-hidden />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search every lesson, for example: indexes, closures, CAP" aria-label="Search every lesson" className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--iv-ink-3)]" />
              {q && <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="grid h-6 w-6 place-items-center rounded-[6px] hover:bg-[var(--iv-well)]"><X className="h-3.5 w-3.5" /></button>}
            </label>
            {!q && <>
              <div className="ivs-seg inline-flex" role="group" aria-label="Sort lessons">
                <button type="button" aria-pressed={sort === "chance"} onClick={() => setSort("chance")}>Most asked first</button>
                <button type="button" aria-pressed={sort === "order"} onClick={() => setSort("order")}>Book order</button>
              </div>
              <button type="button" aria-pressed={short} onClick={() => setShort((s) => !s)} className={`ivs-chip !h-9 !px-3 ${short ? "!border-[var(--iv-ink)] !text-[var(--iv-ink)] font-semibold" : ""}`}>{short && <Check className="h-3.5 w-3.5" aria-hidden />}Short path only</button>
            </>}
          </div>

          {q.trim().length >= 2 ? (
            hits.length === 0 ? <p className="border-t border-[var(--iv-rule)] px-5 py-6 text-sm text-[var(--iv-ink-2)]">No lesson matches &ldquo;{q}&rdquo;. Try a shorter word, or clear the search to browse {t.title}.</p> : (
              <ol>{hits.map((d, i) => <Row key={d.id} d={d} n={i + 1} status={status(d.id)} tint={trackOf(d.book).tint} />)}</ol>
            )
          ) : (
            <>
              {showParts ? (
                activePart
                  ? <PartView parts={parts} part={activePart} done={done} href={partHref} mapHref={libHref(t.id, book ?? undefined)} row={(d, n) => <Row key={d.id} d={d} n={n} status={status(d.id)} />} />
                  : <PartMap parts={parts} done={done} href={partHref} about={about ? <Link href={lessonHref(about.id)} className="ivp-about"><span className="ed-mono">Before you start</span><b>About this book: how to use the {parts.length} parts</b><ArrowRight className="h-4 w-4" aria-hidden /></Link> : null} />
              ) : (<>
              <div className="hidden grid-cols-[2.25rem_minmax(0,1fr)_9.5rem_3.5rem_5.5rem] gap-x-4 border-t border-[var(--iv-rule)] px-5 py-2 text-xs font-medium text-[var(--iv-ink-3)] sm:grid"><span>#</span><span>Lesson</span><span>How often asked</span><span className="text-right">Time</span><span className="text-right">You</span></div>
              {ranked.length === 0 ? <p className="border-t border-[var(--iv-rule)] px-5 py-6 text-sm text-[var(--iv-ink-2)]">No lessons on the short path here. Switch off Short path only to see every lesson.</p> : <ol>{ranked.map((d, i) => {
                const prev = ranked[i - 1], show = grouped && sort === "order";
                const newPart = show && d.meta?.part && d.meta.part !== prev?.meta?.part;
                const newSub = show && d.meta?.subject && (newPart || d.meta.subject !== prev?.meta?.subject);
                return [
                  newPart && <li key={d.id + ":p"} className="border-t border-[var(--iv-rule)] bg-[var(--iv-rail)] px-5 pb-2 pt-4 text-[15px] font-semibold text-[var(--iv-ink)]">{d.meta!.part}</li>,
                  newSub && <li key={d.id + ":s"} className="border-t border-[var(--iv-rule)] px-5 pb-1 pt-3 text-xs font-medium uppercase tracking-wide text-[var(--iv-ink-3)]">{d.meta!.subject}</li>,
                  <Row key={d.id} d={d} n={i + 1} status={status(d.id)} />,
                ];
              })}</ol>}
              </>)}
              {back.length > 0 && <>
                <p className="border-t border-[var(--iv-rule)] bg-[var(--iv-rail)] px-5 py-2 text-xs font-medium text-[var(--iv-ink-3)]">Revision pages: summary, traps, snippets and glossary</p>
                <ol>{back.map((d, i) => <Row key={d.id} d={d} n={ranked.length + i + 1} status={status(d.id)} />)}</ol>
              </>}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
