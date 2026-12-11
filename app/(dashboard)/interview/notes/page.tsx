"use client";

/** Review, notebook: every highlight and note you made across all books, grouped by lesson, searchable, editable, copyable as Markdown. */
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Copy, Search, Trash2 } from "lucide-react";
import { ReviewHead } from "@/components/interview/review-head";
import { useIvLibrary } from "@/components/interview/use-iv-library";
import { HL_COLORS, type HlColor } from "@/components/interview/iv-highlights";

type Note = { id: number; doc_id: string; quote: string; note: string; color: HlColor; created_at: string; study?: boolean };
type StudyNote = { id: number; lesson: string; quote: string; note: string; color: HlColor; created_at: string };
const SWATCH: Record<HlColor, string> = { yellow: "#facc15", green: "#4ade80", pink: "#f472b6", blue: "#60a5fa" };

export default function NotebookPage() {
  const { docs } = useIvLibrary();
  const [own, setOwn] = useState<Note[] | null>(null);
  const [fromStudy, setFromStudy] = useState<StudyNote[]>([]);
  const [gone, setGone] = useState<Set<number>>(new Set());
  const [edits, setEdits] = useState<Record<number, string>>({});
  const [q, setQ] = useState("");
  const [color, setColor] = useState<HlColor | "all">("all");
  const [copied, setCopied] = useState(false);
  useEffect(() => { void fetch("/api/interview/notes", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).then((d: { notes: Note[] } | null) => setOwn(d?.notes ?? [])); void fetch("/api/study/notes", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).then((d: { notes: StudyNote[] } | null) => setFromStudy(d?.notes ?? [])); }, []);
  // highlights made in the Study-style lesson shell are kept under "Book title: Lesson title"; they join the notebook here
  const notes = useMemo<Note[] | null>(() => {
    if (!own) return null;
    const byLesson = new Map(docs.map((d) => [`${d.book_title}: ${d.title}`, d.id]));
    const extra = fromStudy.filter((n) => byLesson.has(n.lesson) && !gone.has(n.id)).map((n) => ({ id: n.id, doc_id: byLesson.get(n.lesson)!, quote: n.quote, note: edits[n.id] ?? n.note, color: n.color, created_at: n.created_at, study: true }));
    return [...own, ...extra].sort((a, c) => c.created_at.localeCompare(a.created_at));
  }, [own, fromStudy, docs, gone, edits]);

  const title = (id: string) => docs.find((d) => d.id === id);
  const shown = useMemo(() => (notes ?? []).filter((n) => (color === "all" || n.color === color) && (!q.trim() || (n.quote + " " + n.note).toLowerCase().includes(q.toLowerCase()))), [notes, q, color]);
  const groups = useMemo(() => { const m = new Map<string, Note[]>(); for (const n of shown) m.set(n.doc_id, [...(m.get(n.doc_id) ?? []), n]); return [...m.entries()].sort((a, b) => (title(a[0])?.book_title ?? "").localeCompare(title(b[0])?.book_title ?? "")); }, [shown, docs]); // eslint-disable-line react-hooks/exhaustive-deps
  const save = (n: Note, note: string) => { if (n.study) { setEdits((x) => ({ ...x, [n.id]: note })); void fetch("/api/study/notes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: n.id, note }) }); return; } setOwn((x) => (x ?? []).map((y) => (y.id === n.id ? { ...y, note } : y))); void fetch("/api/interview/notes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: n.id, note }) }); };
  const del = (n: Note) => { if (n.study) { setGone((g) => new Set(g).add(n.id)); void fetch(`/api/study/notes?id=${n.id}`, { method: "DELETE" }); return; } setOwn((x) => (x ?? []).filter((y) => y.id !== n.id)); void fetch(`/api/interview/notes?id=${n.id}`, { method: "DELETE" }); };
  const exportMd = async () => {
    const md = groups.map(([id, ns]) => `## ${title(id)?.book_title ?? ""}: ${title(id)?.title ?? id}\n\n` + ns.map((n) => `> ${n.quote}\n${n.note ? `\n${n.note}\n` : ""}`).join("\n")).join("\n");
    try { await navigator.clipboard.writeText(md); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { /* clipboard blocked */ }
  };

  return (
    <div className="space-y-3">
      <ReviewHead on="notes" notes={notes?.length} summary={notes === null ? "Loading your notes…" : notes.length ? "Everything you highlighted or wrote in a lesson, grouped by lesson. Edit a note in place; it saves when you click away." : "Nothing yet. In any lesson, select text and pick a colour; it appears here."}
        tools={<>
          <label className="flex items-center gap-2 rounded-[8px] border border-[var(--iv-rule)] bg-[var(--iv-stage)] px-3 py-1.5"><Search aria-hidden className="h-4 w-4 text-[var(--iv-ink-3)]" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search your notes" aria-label="Search your notes" className="w-44 bg-transparent text-sm outline-none placeholder:text-[var(--iv-ink-3)]" /></label>
          <div className="flex items-center gap-1" role="group" aria-label="Filter by colour">{(["all", ...HL_COLORS] as const).map((c) => <button key={c} type="button" onClick={() => setColor(c)} aria-pressed={color === c} aria-label={c === "all" ? "All colours" : c} className={`grid h-8 min-w-8 place-items-center rounded-[7px] border px-1.5 text-xs font-medium ${color === c ? "border-[var(--iv-ink)] bg-[var(--iv-stage)]" : "border-transparent"}`}>{c === "all" ? "All" : <span className="h-3.5 w-3.5 rounded-[3px]" style={{ background: SWATCH[c] }} />}</button>)}</div>
          <button type="button" onClick={() => void exportMd()} className="pill-soft !h-9 text-sm"><Copy className="h-4 w-4" aria-hidden />{copied ? "Copied" : "Copy as Markdown"}</button>
        </>} />
      {notes && notes.length > 0 && groups.length === 0 && <p className="ivs-sheet px-5 py-4 text-sm text-[var(--iv-ink-2)]">No notes match. Clear the search or the colour filter.</p>}
      <div className="grid grid-cols-[minmax(0,1fr)] gap-3 xl:grid-cols-2">
        {groups.map(([id, ns]) => (
          <section key={id} className="ivs-sheet self-start overflow-hidden" aria-label={title(id)?.title}>
            <Link href={`/interview/read?doc=${encodeURIComponent(id)}`} className="ivs-row flex items-baseline justify-between gap-3 px-5 pb-3 pt-4">
              <span className="min-w-0"><span className="block text-xs text-[var(--iv-ink-3)]">{title(id)?.book_title ?? id.split(":")[0]}</span><span className="block truncate text-[16px] font-semibold">{title(id)?.title ?? "Lesson"}</span></span>
              <span className="iv-num shrink-0 text-xs text-[var(--iv-ink-3)]">{ns.length}</span>
            </Link>
            <ul>{ns.map((n) => (
              <li key={`${n.study ? "s" : "i"}${n.id}`} className="border-t border-[var(--iv-rule)] px-5 py-3.5">
                <blockquote className="text-[15px] leading-relaxed" style={{ boxShadow: `inset 3px 0 0 ${SWATCH[n.color]}`, paddingLeft: 12 }}>{n.quote}</blockquote>
                <textarea defaultValue={n.note} onBlur={(e) => { if (e.target.value !== n.note) save(n, e.target.value); }} rows={2} placeholder="Add a note…" aria-label="Note" className="mt-2.5 w-full resize-y rounded-[8px] border border-[var(--iv-rule)] bg-[var(--iv-rail)] px-3 py-2 text-sm outline-none placeholder:text-[var(--iv-ink-3)] focus:border-[var(--iv-rule-strong)]" />
                <div className="mt-1.5 flex items-center justify-between text-xs text-[var(--iv-ink-3)]"><span>{new Date(n.created_at).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short" })}</span><button type="button" onClick={() => del(n)} aria-label="Delete this note" className="-mr-2 grid h-9 w-9 place-items-center rounded-[8px] hover:bg-[var(--iv-well)]"><Trash2 className="h-4 w-4" aria-hidden /></button></div>
              </li>))}</ul>
          </section>
        ))}
      </div>
    </div>
  );
}
