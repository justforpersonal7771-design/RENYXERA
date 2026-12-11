"use client";

/**
 * Last night: the calm pack for the evening before. The rule is no new topics. First a short plan for tonight (read your role's
 * revision sheet, say your intro out loud once, tick the morning checklist, stop on time), then every book's revision sheet, traps,
 * snippets and glossary, filtered by role, folding open one at a time, printable, with the PDF packs when they are uploaded.
 */
import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, ChevronDown, Download, Printer } from "lucide-react";
import { IvMarkdown } from "@/components/interview/iv-markdown";
import { CustomDropdown } from "@/components/ui/custom-dropdown";
import { TRACKS, trackOf } from "@/lib/interview/tracks";
import { useIvDate, ivDateLabel } from "@/lib/interview/date";
import { accent } from "@/components/interview/studio-ui";

const KINDS = [
  { id: "revision", label: "Revision sheets", blurb: "Each book on one page: what you must be able to say in two minutes.", pack: "last-moments" },
  { id: "traps", label: "Traps", blurb: "The mistakes interviewers wait for, and how to avoid them.", pack: "traps" },
  { id: "snippets", label: "Snippets", blurb: "The key code to recall from memory.", pack: "snippets" },
  { id: "glossary", label: "Glossary", blurb: "Every term in one line.", pack: "" },
] as const;
type Doc = { id: string; book: string; book_title: string; title: string; body: string };
type Kit = { intro?: Record<string, string>; day?: Record<string, boolean> };

function LastNight() {
  const sp = useSearchParams();
  const router = useRouter();
  const kind = KINDS.find((k) => k.id === sp.get("kind")) ?? KINDS[0];
  const track = TRACKS.find((t) => t.id === sp.get("track"))?.id ?? "all";
  const [docs, setDocs] = useState<Doc[] | null>(null);
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [packs, setPacks] = useState<string[]>([]);
  const [kit, setKit] = useState<Kit>({});
  const { date, days } = useIvDate();
  const set = (k: string, t: string) => router.replace(`/interview/last-moments?kind=${k}&track=${t}`);

  useEffect(() => {
    void fetch("/api/interview/pack?list=1", { cache: "no-store" }).then((r) => (r.ok ? r.json() : { available: [] })).then((d: { available: string[] }) => setPacks(d.available ?? []));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads your Stories answers from this device after mount
    try { setKit(JSON.parse(localStorage.getItem("renyxera_iv_kit") ?? "{}") as Kit); } catch { /* private mode */ }
  }, []);
  useEffect(() => {
    let off = false;
    const books = track === "all" ? "" : (TRACKS.find((t) => t.id === track)?.books ?? []).join(",");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- show the loading state while a new filter loads
    setDocs(null);
    void fetch(`/api/interview/docs?kind=${kind.id}${books ? `&books=${encodeURIComponent(books)}` : ""}`, { cache: "no-store" }).then((r) => (r.ok ? r.json() : { docs: [] }))
      .then((d: { docs: Doc[] }) => { if (off) return; const order = TRACKS.flatMap((t) => t.books); const list = [...d.docs].sort((a, b) => order.indexOf(a.book) - order.indexOf(b.book)); setDocs(list); setOpen(new Set(list.slice(0, 1).map((x) => x.id))); });
    return () => { off = true; };
  }, [kind.id, track]);

  const all = useMemo(() => (docs ?? []).map((d) => d.id), [docs]);
  const toggle = (id: string) => setOpen((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const allOpen = docs && docs.length > 0 && open.size >= docs.length;
  const intro = Object.values(kit.intro ?? {}).map((v) => v?.trim()).filter(Boolean).join(" ");
  const ticked = Object.values(kit.day ?? {}).filter(Boolean).length;
  const eve = days === 1, today = days === 0;
  const plan = [
    { label: "Read the revision sheet for your role", meta: "20 min", href: "#pack", note: "Below. Only what you already studied; nothing new tonight." },
    { label: "Say your introduction out loud, once", meta: "1 min", href: "/interview/kit?tab=intro", note: intro ? `“${intro.length > 180 ? intro.slice(0, 180) + "…" : intro}”` : "You have not written it yet. Three short boxes in Stories." },
    { label: "Tick the morning checklist", meta: "5 min", href: "/interview/kit?tab=day", note: ticked ? `${ticked} ticked so far.` : "Documents, charger, route or link, water." },
    { label: "Stop and sleep", meta: "by 11 PM IST", href: "", note: "Seven hours of sleep does more than one more topic." },
  ];

  return (
    <div className="space-y-3">
      <section className="ivs-sheet overflow-hidden" aria-label="Last night">
        <div className="px-5 pb-4 pt-5 sm:px-7">
          <p className="ivs-label">{date && days != null && days >= 0 ? `Interview ${ivDateLabel(date)}` : "Interview date not set"}</p>
          <h1 className="mt-0.5 text-[26px] font-semibold leading-tight tracking-[-0.018em]">{today ? "It is today. Calm, short, done." : eve ? "Your interview is tomorrow." : "Last night"}</h1>
          <p className="mt-1 max-w-3xl text-[15px] text-[var(--iv-ink-2)]">The rule for tonight: no new topics. Refresh what you already know, say your answers once, and stop on time.{!date ? <> <Link href="/interview#date" className="font-medium underline underline-offset-4">Set your interview date</Link> and this page opens itself on the eve.</> : null}</p>
        </div>
        <ol>{plan.map((s, i) => {
          const body = (<>
            <span className="ivs-stamp mt-0.5">{i + 1}</span>
            <span className="min-w-0"><span className="block text-[15px] font-medium">{s.label}</span><span className="mt-0.5 block text-sm text-[var(--iv-ink-2)]">{s.note}</span></span>
            <span className="iv-num shrink-0 pt-0.5 text-xs text-[var(--iv-ink-3)]">{s.meta}</span>
          </>);
          return <li key={i} className="border-t border-[var(--iv-rule)]">{s.href ? <Link href={s.href} className="ivs-row grid grid-cols-[1.75rem_minmax(0,1fr)_auto] items-start gap-x-4 px-5 py-3.5 sm:px-7">{body}</Link> : <div className="grid grid-cols-[1.75rem_minmax(0,1fr)_auto] items-start gap-x-4 px-5 py-3.5 sm:px-7">{body}</div>}</li>;
        })}</ol>
        <div className="flex flex-wrap items-center gap-2 border-t border-[var(--iv-rule)] bg-[var(--iv-rail)] px-5 py-2.5 sm:px-7">
          <Link href="/interview-cards?cram=1" className="btn-main !h-10 text-sm">10-minute cram: due and starred cards<ArrowRight className="h-4 w-4" aria-hidden /></Link>
          <button type="button" onClick={() => window.print()} className="pill-soft !h-10 text-sm"><Printer className="h-4 w-4" aria-hidden />Print</button>
          {packs.map((p) => <a key={p} href={`/api/interview/pack?name=${p}`} className="pill-soft !h-10 text-sm"><Download className="h-4 w-4" aria-hidden />{p === "last-moments" ? "Revision pack (PDF)" : p === "traps" ? "Traps (PDF)" : "Snippets (PDF)"}</a>)}
        </div>
      </section>

      <section id="pack" className="ivs-sheet scroll-mt-4 overflow-hidden" aria-label="The pack">
        <div className="flex flex-wrap items-center gap-2 bg-[var(--iv-rail)] px-4 py-2.5 sm:px-5">
          <div className="ivs-seg flex max-w-full overflow-x-auto" role="tablist" aria-label="What to revise">
            {KINDS.map((k) => <button key={k.id} type="button" role="tab" aria-selected={kind.id === k.id} aria-current={kind.id === k.id ? "page" : undefined} onClick={() => set(k.id, track)} className="shrink-0">{k.label}</button>)}
          </div>
          <div className="w-full sm:ml-auto sm:w-64"><CustomDropdown value={track} onChange={(v) => set(kind.id, v)} options={[{ label: "Every role", value: "all" }, ...TRACKS.map((t) => ({ label: t.title, value: t.id }))]} /></div>
        </div>
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-[var(--iv-rule)] px-5 py-3">
          <p className="text-sm text-[var(--iv-ink-2)]">{kind.blurb}</p>
          {docs && docs.length > 0 && <button type="button" onClick={() => setOpen(allOpen ? new Set() : new Set(all))} className="text-sm font-medium underline underline-offset-4">{allOpen ? "Fold all" : `Open all ${docs.length}`}</button>}
        </div>
        {docs === null ? <div className="skeleton-shimmer m-5 h-48" aria-hidden /> : docs.length === 0 ? <p className="border-t border-[var(--iv-rule)] px-5 py-5 text-sm text-[var(--iv-ink-2)]">Nothing of this kind for that role yet.</p> : (
          <ul>{docs.map((d) => {
            const t = trackOf(d.book), isOpen = open.has(d.id);
            return (
              <li key={d.id} className="border-t border-[var(--iv-rule)]" style={accent(t.tint)}>
                <button type="button" onClick={() => toggle(d.id)} aria-expanded={isOpen} className="ivs-row flex w-full items-center gap-3 px-5 py-3 text-left">
                  <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-[3px] bg-[var(--track-accent)]" />
                  <span className="min-w-0 flex-1"><span className="block truncate text-[15px] font-medium">{d.book_title}</span><span className="block text-xs text-[var(--iv-ink-3)]">{t.title}</span></span>
                  <ChevronDown className={`h-4 w-4 shrink-0 text-[var(--iv-ink-3)] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} aria-hidden />
                </button>
                {isOpen && (
                  <div className="border-t border-[var(--iv-rule)] bg-[color-mix(in_srgb,var(--iv-rail)_55%,transparent)] px-5 py-5 sm:px-8">
                    <IvMarkdown body={d.body} />
                    <Link href={`/interview/read?book=${encodeURIComponent(d.book)}`} className="pill-soft mt-5 !h-9 text-sm">Open the whole book</Link>
                  </div>
                )}
              </li>
            );
          })}</ul>
        )}
      </section>
    </div>
  );
}
export default function LastNightPage() { return <Suspense fallback={null}><LastNight /></Suspense>; }
