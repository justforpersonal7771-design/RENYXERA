"use client";

/** Learner search and profile: facts, support notes, and the actions the role may take. */
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { CREDIT_DAILY_CAP, CREDIT_DAYS, MAX_CREDITS, MAX_DAYS, needsApproval, planAfter, type ActionKind } from "@/lib/admin/learners";
import { BRANCHES } from "@/lib/branches";
import { BUNDLES, PACKS } from "@/lib/study/packs";
import { BTN_MAIN, BTN_SOFT, FIELD, LABEL, Note, Panel, type Me } from "@/components/admin/ui";
import { useSend } from "@/components/admin/use-send";
import { day, planName, when } from "@/components/admin/format";
import { Loading } from "@/components/ui/states";

type Hit = { id: string; username: string | null; name: string | null; email: string | null; paper: string; joined: string; plan: string };
type Profile = {
  id: string; username: string | null; name: string | null; email: string | null; paper: string; year: number | null; status: string | null;
  setUp: boolean; joined: string; lastSignIn: string | null; banned: boolean; isStaff: boolean;
  plan: { plan: string; validUntil: string | null; branch: string | null; source: string | null } | null;
  credits: number; tests: { total: number; recent: { id: string; server_started_at: string; status: string; server_score: number | null; server_max: number | null; mode: string }[] };
  orders: { id: string; plan_id: string; amount_paise: number; status: string; mode: string; created_at: string }[] | null;
  study: { pack: string; until: string; bought: boolean }[] | null;
  notes: { id: number; at: string; author: string; body: string }[] | null; notesReady: boolean;
};

const title = (x: { name: string | null; username: string | null }) => x.name || (x.username ? `@${x.username}` : "No name yet");
const planRunning = (p: Profile["plan"]) => !!p?.validUntil && Date.parse(p.validUntil) > Date.now() && p.plan !== "free";
const QUIET = "text-[13px] text-[var(--text-secondary)]";

export function Learners({ me, goSecurity, first = null }: { me: Me; goSecurity: () => void; first?: string | null }) {
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<Hit[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState<string | null>(first);

  useEffect(() => {
    const t = setTimeout(async () => {
      const res = await fetch(`/api/admin/learners?q=${encodeURIComponent(q)}`, { cache: "no-store" }).catch(() => null);
      setFailed(!res?.ok);
      if (res?.ok) setHits((await res.json()).learners);
    }, q ? 350 : 0);
    return () => clearTimeout(t);
  }, [q]);

  if (open) return <LearnerView id={open} me={me} goSecurity={goSecurity} back={() => setOpen(null)} />;
  return (
    <Panel title={q ? "Learners · matches" : "Learners · newest first"}>
      <label className="block">
        <span className={LABEL}>{me.permissions.includes("learners.email") ? "Username, name or email" : "Username or name"}</span>
        <input type="search" autoComplete="off" className={`${FIELD} mt-1`} value={q} onChange={(e) => setQ(e.target.value)} />
      </label>
      <div className="mt-3" aria-live="polite">
        {failed ? <p className={QUIET}>Could not search. Try again.</p>
          : !hits ? <Loading label="Loading learners" rows={3} />
          : !hits.length ? <p className={QUIET}>No learner matches that.</p>
          : <ul className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
              {hits.map((h) => (
                <li key={h.id}>
                  <button type="button" data-no-wipe onClick={() => setOpen(h.id)} className="flex w-full cursor-pointer flex-wrap items-center gap-x-4 gap-y-1 px-1 py-2.5 text-left hover:bg-[var(--surface-secondary)]">
                    <span className="min-w-0 flex-1 basis-52">
                      <span className="block truncate text-[14px] font-extrabold text-[var(--text-primary)]">{title(h)}</span>
                      <span className="block truncate text-[12px] text-[var(--text-secondary)]">{h.email ?? (h.username ? `@${h.username}` : "No username")}</span>
                    </span>
                    <span className={LABEL}>{h.paper}</span>
                    <span className="w-16 font-mono text-[11px] font-extrabold uppercase text-[var(--text-primary)]">{planName(h.plan)}</span>
                    <span className="w-32 text-[12px] tabular-nums text-[var(--text-secondary)]">Joined {day(h.joined)}</span>
                  </button>
                </li>
              ))}
            </ul>}
      </div>
    </Panel>
  );
}

function Fact({ k, v, wide }: { k: string; v: string; wide?: boolean }) {
  return <div className={`min-w-0 ${wide ? "col-span-2 sm:col-span-1" : ""}`}><dt className={LABEL}>{k}</dt><dd className="break-words text-[14px] font-extrabold text-[var(--text-primary)]">{v}</dd></div>;
}

function LearnerView({ id, me, goSecurity, back }: { id: string; me: Me; goSecurity: () => void; back: () => void }) {
  const [p, setP] = useState<Profile | null>(null);
  const [failed, setFailed] = useState(false);
  const [note, setNote] = useState("");
  const [said, setSaid] = useState<string | null>(null);
  const { send, busy, notice } = useSend(goSecurity);
  const url = `/api/admin/learners/${id}`;
  const load = useCallback(async () => {
    const res = await fetch(url, { cache: "no-store" }).catch(() => null);
    if (res?.ok) setP(await res.json()); else setFailed(true);
  }, [url]);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- loads the profile once per learner
  useEffect(() => { void load(); }, [load]);

  const backBtn = <button type="button" onClick={back} className={BTN_SOFT}><ArrowLeft className="h-4 w-4" aria-hidden />All learners</button>;
  if (failed) return <div className="space-y-3">{backBtn}<p className={QUIET}>Could not open that account.</p></div>;
  if (!p) return <div className="space-y-3">{backBtn}<Loading label="Loading learners" rows={3} /></div>;

  const acts = !me.legacy && ["learners.plan", "learners.ban", "learners.credits"].some((x) => me.permissions.includes(x));
  return (
    <div className="space-y-4">
      {backBtn}
      <Panel title={title(p)} aside={<span className={LABEL}>{p.banned ? "Sign-in blocked" : p.isStaff ? "Staff account" : p.paper}</span>}>
        <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Fact k="Username" v={p.username ? `@${p.username}` : "none"} />
          {p.email && <Fact k="Email" v={p.email} wide />}
          <Fact k="Paper" v={`${p.paper}${p.year ? ` · ${p.year}` : ""}`} />
          <Fact k="Plan" v={planRunning(p.plan) ? `${planName(p.plan!.plan)} until ${day(p.plan!.validUntil)}` : "Start"} />
          <Fact k="AI credits left" v={String(p.credits)} />
          <Fact k="Tests taken" v={String(p.tests.total)} />
          <Fact k="Joined" v={day(p.joined)} />
          <Fact k="Last sign-in" v={day(p.lastSignIn)} />
          <Fact k="Setup" v={p.setUp ? "Finished" : "Not finished"} />
          {p.status && <Fact k="Status" v={p.status.replace(/_/g, " ")} />}
        </dl>
      </Panel>

      {said && <Note>{said}</Note>}
      {notice}
      {acts && <Actions p={p} me={me} busy={busy} run={(body, done) => { setSaid(null); void send(url, body, (out) => { setSaid(out.requested ? "Sent to the Owner. It is under Approvals until it is decided." : "Done."); done(); void load(); }); }} />}

      <div className="grid gap-4 xl:grid-cols-2">
        <Panel title="Recent tests">
          {!p.tests.recent.length ? <p className={QUIET}>No tests yet.</p> : (
            <ul className="divide-y divide-[var(--border)]">
              {p.tests.recent.map((t) => (
                <li key={t.id} className="flex flex-wrap justify-between gap-2 py-2 text-[13px] text-[var(--text-primary)] first:pt-0">
                  <span className="tabular-nums">{when(t.server_started_at)} · {t.mode}</span>
                  <b className="tabular-nums">{t.status === "submitted" ? `${t.server_score ?? 0} / ${t.server_max ?? 0}` : t.status.replace("_", " ")}</b>
                </li>
              ))}
            </ul>
          )}
        </Panel>
        {p.study && (
          <Panel title="Study materials">
            {!p.study.length ? <p className={QUIET}>No study packs.</p> : (
              <ul className="divide-y divide-[var(--border)]">
                {p.study.map((s) => (
                  <li key={s.pack} className="flex flex-wrap justify-between gap-2 py-2 text-[13px] text-[var(--text-primary)] first:pt-0">
                    <span className="font-bold">{PACKS.find((x) => x.id === s.pack)?.name ?? s.pack}</span>
                    <span className="tabular-nums">until {day(s.until)} · {s.bought ? "bought" : "given"}</span>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        )}
        {p.orders && (
          <Panel title="Payments">
            {!p.orders.length ? <p className={QUIET}>No orders.</p> : (
              <ul className="divide-y divide-[var(--border)]">
                {p.orders.map((o) => (
                  <li key={o.id} className="flex flex-wrap justify-between gap-2 py-2 text-[13px] text-[var(--text-primary)] first:pt-0">
                    <span className="tabular-nums">{day(o.created_at)} · {o.plan_id}{o.mode === "test" ? " (test)" : ""}</span>
                    <b className="tabular-nums">₹{(o.amount_paise / 100).toLocaleString("en-IN")} · {o.status}</b>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        )}
        {p.notes && (
          <Panel title="Support notes">
            {!p.notesReady ? <Note>Notes need one database change: run <b>supabase/migrations/0076_admin_learners.sql</b> in the Supabase SQL editor.</Note> : (
              <>
                <form className="space-y-2" onSubmit={(e) => { e.preventDefault(); if (note.trim().length >= 3) void send(url, { kind: "note", body: note }, () => { setNote(""); void load(); }); }}>
                  <label className="block"><span className={LABEL}>New note (only staff see it)</span>
                    <textarea className={`${FIELD} mt-1 !h-20 py-2`} maxLength={2000} value={note} onChange={(e) => setNote(e.target.value)} /></label>
                  <button type="submit" data-no-wipe disabled={busy || note.trim().length < 3} className={BTN_MAIN}>Save note</button>
                </form>
                <ul className="mt-3 divide-y divide-[var(--border)]">
                  {p.notes.map((n) => (
                    <li key={n.id} className="py-2">
                      <p className="whitespace-pre-wrap break-words text-[13px] text-[var(--text-primary)]">{n.body}</p>
                      <p className="text-[12px] tabular-nums text-[var(--text-secondary)]">{n.author} · {when(n.at)}</p>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </Panel>
        )}
      </div>
    </div>
  );
}

const CHOICE = "cursor-pointer border-2 px-3 py-2 text-[13px] font-extrabold text-[var(--text-primary)]";
function Choices<T extends string>({ legend, name, value, onChange, options }: { legend: string; name: string; value: T; onChange: (v: T) => void; options: [T, string][] }) {
  return (
    <fieldset>
      <legend className={LABEL}>{legend}</legend>
      <div className="mt-1 flex flex-wrap gap-2">
        {options.map(([v, text]) => (
          <label key={v} className={`${CHOICE} ${value === v ? "border-[var(--text-primary)] bg-[var(--surface-secondary)] shadow-[inset_0_-4px_0_#0f6b4a]" : "border-[var(--border)]"}`}>
            <input type="radio" name={name} className="sr-only" checked={value === v} onChange={() => onChange(v)} />{text}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** One action at a time: pick it, fill it in, say why. The line under the fields says what will happen. */
function Actions({ p, me, busy, run }: { p: Profile; me: Me; busy: boolean; run: (body: Record<string, unknown>, done: () => void) => void }) {
  const has = (x: string) => me.permissions.includes(x);
  const kinds: [ActionKind, string][] = [
    ...(has("learners.plan") ? [["plan", "Plan"], ["study", "Study materials"]] as [ActionKind, string][] : []),
    ...(has("learners.credits") ? [["credits", "AI credits"], ["branch", "Paper"]] as [ActionKind, string][] : []),
    ...(has("learners.ban") && !p.isStaff ? [["ban", p.banned ? "Unblock" : "Block"] as [ActionKind, string]] : []),
  ];
  const [kind, setKind] = useState<ActionKind>(kinds[0][0]);
  const [op, setOp] = useState<"grant" | "revoke">("grant");
  const [tier, setTier] = useState<"plus" | "pro">("plus");
  const [days, setDays] = useState("30");
  const [amount, setAmount] = useState("10");
  const [to, setTo] = useState("");
  const [reason, setReason] = useState("");
  const [typed, setTyped] = useState("");
  const [packs, setPacks] = useState<string[]>([]);
  const [term, setTerm] = useState<"season" | "days">("season");

  const [now] = useState(() => Date.now());
  const owner = me.role === "owner";
  const asks = needsApproval(me.role, kind, 0);
  const mustType = owner && (kind === "plan" || kind === "study" || kind === "ban");
  const word = kind.toUpperCase();
  const change = op === "grant" ? { op, tier, days: Number(days) } : { op };
  const next = kind === "plan" ? planAfter(p.plan && { plan: p.plan.plan, validUntil: p.plan.validUntil, branch: p.plan.branch }, change, p.paper, now) : null;
  const numberOk = (v: string, max: number) => Number.isInteger(Number(v)) && Number(v) >= 1 && Number(v) <= max;
  const termOk = op === "revoke" || term === "season" || numberOk(days, MAX_DAYS);
  const valid = kind === "study" ? packs.length > 0 && termOk : kind === "plan" ? !("error" in next!) && (op === "revoke" || numberOk(days, MAX_DAYS)) : kind === "credits" ? numberOk(amount, MAX_CREDITS) : kind === "branch" ? !!to : true;
  const packNames = packs.map((id) => PACKS.find((x) => x.id === id)?.name).join(", ");
  const preview =
    kind === "study" ? (!packs.length ? "Pick at least one pack." : op === "revoke" ? `Ends now: ${packNames}.` : !termOk ? `Days: 1 to ${MAX_DAYS}.` : `${packs.length} pack${packs.length === 1 ? "" : "s"} ${term === "season" ? "to the end of their GATE season" : `for ${days} days`}. A pack running longer keeps its date.`)
    : kind === "plan" ? ("error" in next! ? next!.error : op === "revoke" ? `${planName(next!.plan)} ends now.` : numberOk(days, MAX_DAYS) ? `${planName(next!.plan)} until ${day(next!.validUntil)}.` : `Days: 1 to ${MAX_DAYS}.`)
    : kind === "credits" ? `${amount || 0} AI credits, usable for ${CREDIT_DAYS} days.${owner ? "" : ` Admins get ${CREDIT_DAILY_CAP} top-ups and paper moves a day; after that the Owner decides.`}`
    : kind === "branch" ? (to ? `${p.paper} to ${to}. A running plan moves with it, and their own free change is not used up.` : "Pick the new paper.")
    : p.banned ? "They can sign in again." : "They cannot sign in again. A screen already open can keep working for up to an hour.";

  return (
    <Panel title="Actions">
      <form className="space-y-3" onSubmit={(e) => {
        e.preventDefault();
        const body = kind === "study" ? { kind, change: { op, packs, days: op === "grant" && term === "days" ? Number(days) : null }, reason, confirm: typed } : kind === "plan" ? { kind, change, reason, confirm: typed } : kind === "ban" ? { kind, on: !p.banned, reason, confirm: typed } : kind === "credits" ? { kind, amount: Number(amount), reason } : { kind, to, reason };
        run(body, () => { setReason(""); setTyped(""); });
      }}>
        <Choices legend="What to do" name="action" value={kind} onChange={(v) => { setKind(v); setTyped(""); }} options={kinds} />
        {kind === "plan" && (
          <div className="flex flex-wrap items-end gap-3">
            <Choices legend="Change" name="op" value={op} onChange={setOp} options={[["grant", "Give or extend"], ["revoke", "Revoke"]]} />
            {op === "grant" && <>
              <Choices legend="Plan" name="tier" value={tier} onChange={setTier} options={[["plus", "Rank"], ["pro", "Topper"]]} />
              <label className="block"><span className={`block ${LABEL}`}>Days</span><input inputMode="numeric" className={`${FIELD} mt-1 !w-28`} value={days} onChange={(e) => setDays(e.target.value.replace(/\D/g, ""))} /></label>
            </>}
          </div>
        )}
        {kind === "study" && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-end gap-3">
              <Choices legend="Change" name="op" value={op} onChange={setOp} options={[["grant", "Give or extend"], ["revoke", "Revoke"]]} />
              {op === "grant" && <Choices legend="How long" name="term" value={term} onChange={setTerm} options={[["season", "Till season end"], ["days", "Number of days"]]} />}
              {op === "grant" && term === "days" && <label className="block"><span className={`block ${LABEL}`}>Days</span><input inputMode="numeric" className={`${FIELD} mt-1 !w-28`} value={days} onChange={(e) => setDays(e.target.value.replace(/\D/g, ""))} /></label>}
            </div>
            <fieldset>
              <legend className={LABEL}>Packs · {packs.length} picked</legend>
              <div className="mt-1 flex flex-wrap gap-2">
                {PACKS.map((x) => (
                  <label key={x.id} className={`${CHOICE} has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#0f6b4a] ${packs.includes(x.id) ? "border-[var(--text-primary)] bg-[var(--surface-secondary)] shadow-[inset_0_-4px_0_#0f6b4a]" : "border-[var(--border)]"}`}>
                    <input type="checkbox" className="sr-only" checked={packs.includes(x.id)} onChange={(e) => setPacks(e.target.checked ? [...packs, x.id] : packs.filter((i) => i !== x.id))} />{x.name}
                  </label>
                ))}
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {BUNDLES.filter((b) => ["core", "maths", "everything"].includes(b.id)).map((b) => <button key={b.id} type="button" onClick={() => setPacks(b.packs)} className={`${BTN_SOFT} !h-8 !px-3`}>{b.name}</button>)}
                <button type="button" onClick={() => setPacks([])} className={`${BTN_SOFT} !h-8 !px-3`}>Clear</button>
              </div>
            </fieldset>
          </div>
        )}
        {kind === "credits" && <label className="block"><span className={`block ${LABEL}`}>Credits (1 to {MAX_CREDITS})</span><input inputMode="numeric" className={`${FIELD} mt-1 !w-28`} value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))} /></label>}
        {kind === "branch" && <Choices legend="New paper" name="to" value={to} onChange={setTo} options={BRANCHES.filter((b) => b.live && b.code !== p.paper).map((b) => [b.code as string, b.paper] as [string, string])} />}
        <p className="text-[13px] font-semibold text-[var(--text-primary)]">{preview}</p>
        <label className="block"><span className={LABEL}>Reason (kept in the log)</span><input className={`${FIELD} mt-1`} maxLength={300} value={reason} onChange={(e) => setReason(e.target.value)} /></label>
        {mustType && <label className="block"><span className={`block ${LABEL}`}>Type {word} to confirm</span><input autoComplete="off" className={`${FIELD} mt-1 !w-40 uppercase`} value={typed} onChange={(e) => setTyped(e.target.value.toUpperCase())} /></label>}
        <button type="submit" data-no-wipe disabled={busy || !valid || reason.trim().length < 5 || (mustType && typed !== word)} className={BTN_MAIN}>
          {busy ? "Working" : asks ? "Ask the Owner" : "Apply"}
        </button>
      </form>
    </Panel>
  );
}
