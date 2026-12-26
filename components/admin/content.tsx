"use client";

/** Look up a question with its key, correct the key, retire Forge questions, and see the state of the study books. */
import { useCallback, useEffect, useState } from "react";
import { MathJaxContext } from "better-react-mathjax";
import { ArrowLeft } from "lucide-react";
import { checkKey, keyText, reportTarget, type Key, type QType } from "@/lib/admin/content";
import { canDecide, isRole } from "@/lib/admin/roles";
import { MATHJAX_CONFIG } from "@/lib/mathjax-config";
import { CS_SHELF } from "@/lib/study/catalog";
import { ForgeText } from "@/components/forge/forge-text";
import { BTN_MAIN, BTN_SOFT, FIELD, LABEL, Note, Panel, type Me } from "@/components/admin/ui";
import { useSend } from "@/components/admin/use-send";
import type { Report } from "@/components/admin/reports";
import { Loading } from "@/components/ui/states";

type Question = {
  id: string; bank: "pyq" | "forge"; type: QType; branch: string; subject: string; topic: string; marks: number; text: string;
  options: { id: string; text: string }[]; key: Key; solution: unknown; status: string | null; page: string | null;
};
type Hit = { id: string; subject: string; topic: string };
const QUIET = "text-[13px] text-[var(--text-secondary)]";

export function Content({ me, goSecurity, id, open }: { me: Me; goSecurity: () => void; id: string | null; open: (id: string | null) => void }) {
  if (id) return <MathJaxContext config={MATHJAX_CONFIG}><QuestionView key={id} id={id} me={me} goSecurity={goSecurity} back={() => open(null)} /></MathJaxContext>;
  return <div className="space-y-4"><Search open={open} /><Study me={me} /></div>;
}

function Search({ open }: { open: (id: string) => void }) {
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<Hit[] | null>(null);
  const [said, setSaid] = useState<string | null>(null);
  const look = async (query: string) => {
    setSaid(null);
    const res = await fetch(`/api/admin/content?${query}`, { cache: "no-store" }).catch(() => null);
    if (res?.ok) setHits((await res.json()).results); else setSaid("Could not search.");
  };
  return (
    <Panel title="Find a question">
      <form className="flex flex-wrap items-end gap-2" onSubmit={(e) => { e.preventDefault(); if (q.trim().length < 3) { setSaid("Type at least 3 letters."); return; } void look(`q=${encodeURIComponent(q.trim())}`); }}>
        <label className="block min-w-0 flex-1 basis-56"><span className={LABEL}>Question id or topic</span><input className={`${FIELD} mt-1`} value={q} onChange={(e) => setQ(e.target.value)} placeholder="GATE_CS_2021_FN_Q27 or deadlock" /></label>
        <button type="submit" data-no-wipe className={BTN_MAIN}>Search</button>
        <button type="button" onClick={() => void look("forge=retired")} className={BTN_SOFT}>Retired</button>
        <button type="button" onClick={() => void look("forge=draft")} className={BTN_SOFT}>Drafts</button>
      </form>
      {said && <p role="alert" className={`mt-2 ${QUIET}`}>{said}</p>}
      {hits && (!hits.length ? <p className={`mt-3 ${QUIET}`}>Nothing found.</p> : (
        <ul className="mt-3 divide-y divide-[var(--border)]">
          {hits.map((h) => (
            <li key={h.id}>
              <button type="button" onClick={() => open(h.id)} className="flex w-full cursor-pointer flex-wrap items-baseline justify-between gap-2 py-2 text-left hover:bg-[var(--surface-secondary)]">
                <span className="break-all text-[13px] font-extrabold text-[var(--text-primary)]">{h.id}</span>
                <span className={QUIET}>{h.subject} · {h.topic}</span>
              </button>
            </li>
          ))}
        </ul>
      ))}
    </Panel>
  );
}

function Solution({ value }: { value: unknown }) {
  if (typeof value === "string") return <div className="text-[14px] text-[var(--text-primary)]"><ForgeText text={value} /></div>;
  const s = (value ?? {}) as Record<string, unknown>;
  const parts = Object.entries(s).filter(([, v]) => (Array.isArray(v) ? v.length : !!v));
  if (!parts.length) return <p className={QUIET}>No written solution.</p>;
  return (
    <dl className="space-y-2">
      {parts.map(([k, v]) => (
        <div key={k}>
          <dt className={LABEL}>{k}</dt>
          {(Array.isArray(v) ? v : [v]).map((line, i) => <dd key={i} className="break-words text-[14px] text-[var(--text-primary)]"><ForgeText text={String(line)} /></dd>)}
        </div>
      ))}
    </dl>
  );
}

function QuestionView({ id, me, goSecurity, back }: { id: string; me: Me; goSecurity: () => void; back: () => void }) {
  const [q, setQ] = useState<Question | null>(null);
  const [failed, setFailed] = useState(false);
  const [said, setSaid] = useState<string | null>(null);
  const [round, setRound] = useState(0);
  const { send, busy, notice } = useSend(goSecurity);
  const load = useCallback(async () => {
    const res = await fetch(`/api/admin/content?id=${encodeURIComponent(id)}`, { cache: "no-store" }).catch(() => null);
    if (res?.ok) { setQ((await res.json()).question); setRound((n) => n + 1); } else setFailed(true);
  }, [id]);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- loads the question once
  useEffect(() => { void load(); }, [load]);

  const backBtn = <button type="button" onClick={back} className={BTN_SOFT}><ArrowLeft className="h-4 w-4" aria-hidden />Back to search</button>;
  if (failed) return <div className="space-y-3">{backBtn}<p className={QUIET}>No question with that id.</p></div>;
  if (!q) return <div className="space-y-3">{backBtn}<Loading label="Loading the question" rows={3} /></div>;

  const run = (body: Record<string, unknown>) => {
    setSaid(null);
    void send("/api/admin/content", { ...body, id: q.id }, (out) => { setSaid(out.requested ? "Sent for approval. It is under Approvals until it is decided." : "Done."); void load(); });
  };
  const can = (p: string) => !me.legacy && me.permissions.includes(p);

  return (
    <div className="space-y-4">
      {backBtn}
      <Panel title={q.id} aside={<span className={LABEL}>{q.type} · {q.marks} {q.marks === 1 ? "mark" : "marks"}{q.status ? ` · ${q.status}` : ""}</span>}>
        <p className={LABEL}>{q.branch} · {q.subject} · {q.topic}</p>
        <div className="mt-2 overflow-x-auto break-words text-[15px] text-[var(--text-primary)]"><ForgeText text={q.text} /></div>
        {q.options.length > 0 && (
          <ul className="mt-3 space-y-1">
            {q.options.map((o) => {
              const right = q.key.options.includes(o.id);
              return (
                <li key={o.id} className={`flex gap-3 border-2 px-3 py-2 text-[14px] text-[var(--text-primary)] ${right ? "border-[#0f6b4a]" : "border-[var(--border)]"}`}>
                  <b>{o.id}</b><span className="min-w-0 flex-1 break-words"><ForgeText text={o.text} inline /></span>{right && <span className={LABEL}>Key</span>}
                </li>
              );
            })}
          </ul>
        )}
        {q.type === "NAT" && <p className="mt-3 text-[14px] font-extrabold text-[var(--text-primary)]">Key: {keyText(q.key)}</p>}
        {q.page && <a href={q.page} target="_blank" rel="noreferrer" className={`${BTN_SOFT} mt-3`}>Page with figures</a>}
      </Panel>

      <Panel title="Written solution"><Solution value={q.solution} /></Panel>

      {said && <Note>{said}</Note>}
      {notice}
      {can("content.key") && <KeyForm key={round} q={q} me={me} busy={busy} run={run} />}
      {can("content.publish") && q.bank === "forge" && <Publish key={`p${round}`} q={q} busy={busy} run={run} />}
    </div>
  );
}

function KeyForm({ q, me, busy, run }: { q: Question; me: Me; busy: boolean; run: (b: Record<string, unknown>) => void }) {
  const [picked, setPicked] = useState<string[]>(q.key.options);
  const [ranges, setRanges] = useState(q.key.ranges.map((r) => r.join(" ")).join("\n"));
  const [reason, setReason] = useState("");
  const [confirm, setConfirm] = useState("");
  const direct = isRole(me.role) && canDecide(me.role, "content.key");
  const owner = me.role === "owner";
  // One range per line: "2" or "2 2.5".
  const parsed: [number, number][] = ranges.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
    const n = l.split(/\s+/).map(Number);
    return n.length === 1 ? [n[0], n[0]] : n.length === 2 ? [n[0], n[1]] : [NaN, NaN];
  });
  const checked = checkKey(q.type, q.options.map((o) => o.id), q.type === "NAT" ? { ranges: parsed } : { options: picked });
  const changed = "key" in checked && keyText(checked.key) !== keyText(q.key);
  const ready = changed && reason.trim().length >= 5 && (!owner || confirm === "KEY");

  return (
    <Panel title="Correct the answer key">
      <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); if (ready && "key" in checked) run({ op: "key", key: checked.key, reason: reason.trim(), confirm }); }}>
        {q.type === "NAT" ? (
          <label className="block"><span className={LABEL}>Accepted answers, one per line: a number, or lowest and highest</span><textarea rows={3} className={`${FIELD} mt-1 !h-auto max-w-sm py-2 font-mono`} value={ranges} onChange={(e) => setRanges(e.target.value)} /></label>
        ) : (
          <fieldset className="flex flex-wrap gap-2">
            <legend className={`mb-1 ${LABEL}`}>{q.type === "MCQ" ? "The one correct option" : "Every correct option"}</legend>
            {q.options.map((o) => (
              <label key={o.id} className="flex h-10 cursor-pointer items-center gap-2 border-2 border-[var(--text-primary)] px-4 text-[13px] font-extrabold text-[var(--text-primary)]">
                <input type={q.type === "MCQ" ? "radio" : "checkbox"} name="key" className="accent-[#0f6b4a]" checked={picked.includes(o.id)}
                  onChange={(e) => setPicked(q.type === "MCQ" ? [o.id] : e.target.checked ? [...picked, o.id] : picked.filter((x) => x !== o.id))} />{o.id}
              </label>
            ))}
          </fieldset>
        )}
        {"error" in checked ? <p className={QUIET}>{checked.error}</p> : changed && <p className="text-[13px] font-extrabold text-[var(--text-primary)]">{keyText(q.key)} → {keyText(checked.key)}</p>}
        <label className="block"><span className={LABEL}>Why (saved in the log)</span><input className={`${FIELD} mt-1`} maxLength={300} value={reason} onChange={(e) => setReason(e.target.value)} /></label>
        {owner && <label className="block"><span className={LABEL}>Type KEY to confirm</span><input className={`${FIELD} mt-1 block max-w-40 font-mono`} value={confirm} onChange={(e) => setConfirm(e.target.value.toUpperCase())} /></label>}
        <button type="submit" data-no-wipe disabled={busy || !ready} className={BTN_MAIN}>{direct ? "Change the key" : "Ask for approval"}</button>
        <p className={QUIET}>Tests taken before now keep their old score. The written solution is not rewritten, so read it above.</p>
      </form>
    </Panel>
  );
}

function Publish({ q, busy, run }: { q: Question; busy: boolean; run: (b: Record<string, unknown>) => void }) {
  const [reason, setReason] = useState("");
  const next = q.status === "approved" ? "retired" : "approved";
  return (
    <Panel title={next === "retired" ? "Retire this question" : "Approve this question"}>
      <form className="flex flex-wrap items-end gap-2" onSubmit={(e) => { e.preventDefault(); if (reason.trim().length >= 5) run({ op: "status", status: next, reason: reason.trim() }); }}>
        <label className="block min-w-0 flex-1 basis-56"><span className={LABEL}>Why (saved in the log)</span><input className={`${FIELD} mt-1`} maxLength={300} value={reason} onChange={(e) => setReason(e.target.value)} /></label>
        <button type="submit" data-no-wipe disabled={busy || reason.trim().length < 5} className={BTN_MAIN}>{next === "retired" ? "Retire" : "Approve"}</button>
      </form>
      <p className={`mt-2 ${QUIET}`}>{next === "retired" ? "A retired question is no longer shown to learners. You can approve it again." : "An approved question is shown to learners from its release date."}</p>
    </Panel>
  );
}

/** Which chapters are written, and where reports are waiting. */
function Study({ me }: { me: Me }) {
  const [counts, setCounts] = useState<Record<string, number> | null>(null);
  useEffect(() => {
    if (!me.permissions.includes("reports.view")) return;
    fetch("/api/admin/reports", { cache: "no-store" }).then(async (r) => {
      if (!r.ok) return;
      const out: Record<string, number> = {};
      for (const item of (await r.json()).items as Report[]) { const t = reportTarget(item.id); if (t.kind === "study") out[t.slug] = (out[t.slug] ?? 0) + item.notes.length; }
      setCounts(out);
    }).catch(() => {});
  }, [me]);
  return (
    <Panel title="Study books" aside={<span className={LABEL}>{counts ? "Open reports shown" : "Report counts not loaded"}</span>}>
      <div className="grid gap-x-6 gap-y-4 md:grid-cols-2 2xl:grid-cols-3">
        {CS_SHELF.map((b) => (
          <div key={b.id} className="min-w-0">
            <p className="border-b-2 border-[var(--text-primary)] pb-1 text-[13px] font-extrabold text-[var(--text-primary)]">{b.title} <span className={LABEL}>{b.chapters.filter((c) => c.ready).length}/{b.chapters.length} written</span></p>
            <ul className="divide-y divide-[var(--border)]">
              {b.chapters.map((c) => {
                const n = c.href ? counts?.[c.href.split("/")[2]] : 0;
                return (
                  <li key={c.id} className="flex items-baseline justify-between gap-2 py-1 text-[13px] text-[var(--text-primary)]">
                    {c.href ? <a href={c.href} target="_blank" rel="noreferrer" className="min-w-0 hover:underline">{c.title}</a> : <span className="min-w-0 text-[var(--text-secondary)]">{c.title}</span>}
                    <span className={`shrink-0 ${LABEL}`}>{n ? `${n} to check` : c.ready ? "Written" : "Not written"}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </Panel>
  );
}
