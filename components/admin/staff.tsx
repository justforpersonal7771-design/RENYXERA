"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { confirmDialog } from "@/components/ui/confirm-dialog";
import { ROLES, type Role } from "@/lib/admin/roles";
import { istDateStr } from "@/lib/time/ist";
import { BTN_MAIN, BTN_SOFT, CodeForm, FIELD, LABEL, Note, Panel, type Me } from "@/components/admin/ui";
import { Loading } from "@/components/ui/states";

type Person = { id: string; role: Role; name: string; username: string | null; email: string | null; lastSignIn: string | null; addedAt: string; reviewedAt: string | null; editable: boolean };
type Change = { method: "POST" | "PATCH" | "DELETE" | "PUT"; body: Record<string, unknown> };

function RolePicker({ roles, value, onChange, name }: { roles: Role[]; value: Role | ""; onChange: (r: Role) => void; name: string }) {
  return (
    <fieldset>
      <legend className={LABEL}>Role</legend>
      <div className="mt-1 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
        {roles.map((r) => (
          <label key={r} className={`cursor-pointer border-2 px-3 py-2 ${value === r ? "border-[var(--text-primary)] bg-[var(--surface-secondary)] shadow-[inset_5px_0_0_#0f6b4a]" : "border-[var(--border)]"}`}>
            <input type="radio" name={name} className="sr-only" checked={value === r} onChange={() => onChange(r)} />
            <span className="block text-[13px] font-extrabold text-[var(--text-primary)]">{ROLES[r].name}</span>
            <span className="block text-[12px] leading-snug text-[var(--text-secondary)]">{ROLES[r].line}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

type Candidate = { id: string; email: string | null; name: string | null; username: string | null };
const who = (c: Candidate) => c.name || (c.username ? `@${c.username}` : c.email) || "No name yet";

/** Search accounts by name, username or email and choose one. */
function PersonPicker({ value, onChange }: { value: Candidate | null; onChange: (c: Candidate | null) => void }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [got, setGot] = useState<{ q: string; people: Candidate[]; more: number } | null>(null);

  useEffect(() => {
    if (!open) return;
    let alive = true;
    const t = setTimeout(() => {
      fetch(`/api/admin/staff?find=${encodeURIComponent(q)}`, { cache: "no-store" })
        .then(async (r) => { const j = r.ok ? await r.json() : { people: [], more: 0 }; if (alive) { setGot({ q, people: j.people, more: j.more }); setActive(0); } })
        .catch(() => { if (alive) setGot({ q, people: [], more: 0 }); });
    }, 250);
    return () => { alive = false; clearTimeout(t); };
  }, [q, open]);

  const people = got?.people ?? [];
  const pick = (c: Candidate) => { onChange(c); setOpen(false); setQ(""); };

  if (value) return (
    <div>
      <span className={LABEL}>Person</span>
      <div className="mt-1 flex items-center gap-3 border-2 border-[var(--text-primary)] bg-[var(--surface-secondary)] px-3 py-2">
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13px] font-extrabold text-[var(--text-primary)]">{who(value)}{value.username && value.name && <span className="ml-2 font-mono text-[11px] font-bold text-[var(--text-secondary)]">@{value.username}</span>}</span>
          <span className="block truncate text-[12px] text-[var(--text-secondary)]">{value.email ?? "No email"}</span>
        </span>
        <button type="button" data-no-wipe onClick={() => { onChange(null); setOpen(true); }} className={`${BTN_SOFT} !h-8 !px-3`}>Change</button>
      </div>
    </div>
  );
  return (
    <div onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <label className="block">
        <span className={LABEL}>Person</span>
        <input role="combobox" aria-expanded={open} aria-controls="staff-people" aria-autocomplete="list" autoComplete="off" autoFocus={open} className={`${FIELD} mt-1`}
          placeholder="Search by name, username or email" value={q} onFocus={() => setOpen(true)} onChange={(e) => { setQ(e.target.value); setOpen(true); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, people.length - 1)); }
            else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
            else if (e.key === "Enter") { e.preventDefault(); if (open && people[active]) pick(people[active]); }
            else if (e.key === "Escape") setOpen(false);
          }} />
      </label>
      {open && (
        <ul id="staff-people" role="listbox" className="max-h-72 overflow-y-auto border-2 border-t-0 border-[var(--text-primary)] bg-[var(--surface)]">
          {!got || got.q !== q ? <li className="p-3"><Loading label="Searching" /></li>
            : !people.length ? <li className="p-3 text-[13px] text-[var(--text-secondary)]">No account matches.</li>
              : people.map((c, i) => (
                <li key={c.id} role="option" aria-selected={i === active}>
                  <button type="button" data-no-wipe tabIndex={-1} onMouseEnter={() => setActive(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => pick(c)}
                    className={`block w-full cursor-pointer border-b border-[var(--border)] px-3 py-2 text-left ${i === active ? "bg-[var(--surface-secondary)] shadow-[inset_5px_0_0_#0f6b4a]" : ""}`}>
                    <span className="block truncate text-[13px] font-extrabold text-[var(--text-primary)]">{who(c)}{c.username && c.name && <span className="ml-2 font-mono text-[11px] font-bold text-[var(--text-secondary)]">@{c.username}</span>}</span>
                    <span className="block truncate text-[12px] text-[var(--text-secondary)]">{c.email ?? "No email"}</span>
                  </button>
                </li>
              ))}
          {!!got?.more && got.q === q && <li className={`px-3 py-2 ${LABEL}`}>{got.more} more. Type to narrow the list.</li>}
        </ul>
      )}
    </div>
  );
}

export function Staff({ me, goSecurity }: { me: Me; goSecurity: () => void }) {
  const [people, setPeople] = useState<Person[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [person, setPerson] = useState<Candidate | null>(null);
  const [role, setRole] = useState<Role | "">("");
  const [reason, setReason] = useState("");
  const [editing, setEditing] = useState<{ id: string; role: Role; reason: string } | null>(null);
  const [pending, setPending] = useState<{ change: Change; factorId: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const canAdd = me.assignable.length > 0 && !me.legacy;
  const [openedAt] = useState(() => Date.now());

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/staff", { cache: "no-store" });
    if (res.ok) setPeople((await res.json()).staff); else setError("Could not load the staff list.");
  }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- loads the list once
  useEffect(() => { void load(); }, [load]);

  /** Sends a change; if the server asks for a fresh code, asks for it and sends the same change again. */
  const send = async (change: Change) => {
    setBusy(true); setError(null);
    const res = await fetch("/api/admin/staff", { method: change.method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(change.body) });
    const out = await res.json().catch(() => ({}));
    setBusy(false);
    if (res.ok) { setPending(null); setEditing(null); setEmail(""); setPerson(null); setRole(""); setReason(""); void load(); return; }
    if (out.need === "code") {
      const factor = (await createClient().auth.mfa.listFactors()).data?.totp?.[0];
      if (factor) setPending({ change, factorId: factor.id });
      else { setError("Set up your authenticator first, under Security."); goSecurity(); }
      return;
    }
    setError(out.error || "That did not work.");
  };

  return (
    <div className="space-y-4">
      {me.legacy && <Note>Roles are not switched on yet. Run <b>supabase/migrations/0075_admin_roles.sql</b> in the Supabase SQL editor, then reload this page. Until then the list is read only.</Note>}
      {error && <p role="alert" className="text-[13px] font-semibold text-rose-700 dark:text-rose-300">{error}</p>}
      {pending && <Panel title="Confirm it is you"><CodeForm factorId={pending.factorId} onCancel={() => setPending(null)} onDone={() => { const c = pending.change; setPending(null); void send(c); }} /></Panel>}

      <Panel title={`Staff${people ? ` · ${people.length}` : ""}`}>
        {!people ? <Loading label="Loading staff" rows={3} /> : (
          <ul className="divide-y divide-[var(--border)]">
            {people.map((p) => (
              <li key={p.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <div className="min-w-0 flex-1 basis-56">
                    <p className="truncate text-[14px] font-extrabold text-[var(--text-primary)]">{p.name}{p.id === me.id && <span className={`ml-2 ${LABEL}`}>You</span>}</p>
                    <p className="truncate text-[12px] text-[var(--text-secondary)]">{p.email ?? (p.username ? `@${p.username}` : "Email hidden")}</p>
                  </div>
                  <span className="border border-[var(--text-primary)] px-2 py-0.5 font-mono text-[10.5px] font-extrabold uppercase tracking-[0.1em] text-[var(--text-primary)]">{ROLES[p.role].name}</span>
                  <span className="w-40 text-[12px] tabular-nums text-[var(--text-secondary)]">{p.lastSignIn ? `Last sign-in ${istDateStr(new Date(p.lastSignIn))}` : "Never signed in"}</span>
                  {p.editable && openedAt - Date.parse(p.reviewedAt ?? p.addedAt) > 90 * 86400_000 && <button type="button" disabled={busy} onClick={() => void send({ method: "PUT", body: { id: p.id } })} className={BTN_SOFT}>Still needed</button>}
                  {p.editable && <button type="button" onClick={() => setEditing(editing?.id === p.id ? null : { id: p.id, role: p.role, reason: "" })} aria-expanded={editing?.id === p.id} className={BTN_SOFT}>Change</button>}
                </div>
                {editing?.id === p.id && (
                  <div className="mt-3 space-y-3 border-t-2 border-dashed border-[var(--border)] pt-3">
                    <RolePicker name={`role-${p.id}`} roles={me.assignable as Role[]} value={editing.role} onChange={(r) => setEditing({ ...editing, role: r })} />
                    <label className="block"><span className={LABEL}>Reason (kept in the log)</span><input className={`${FIELD} mt-1`} value={editing.reason} maxLength={300} onChange={(e) => setEditing({ ...editing, reason: e.target.value })} /></label>
                    <div className="flex flex-wrap gap-2">
                      <button type="button" data-no-wipe disabled={busy || editing.reason.trim().length < 5 || editing.role === p.role} onClick={() => void send({ method: "PATCH", body: { id: p.id, role: editing.role, reason: editing.reason } })} className={BTN_MAIN}>Save role</button>
                      <button type="button" disabled={busy || editing.reason.trim().length < 5} onClick={async () => { if (await confirmDialog({ title: `Remove ${p.name} from staff?`, message: "Their account stays; only the admin access ends.", confirmLabel: "Remove", tone: "danger" })) void send({ method: "DELETE", body: { id: p.id, reason: editing.reason } }); }} className={`${BTN_SOFT} !border-rose-700 !text-rose-700 dark:!border-rose-300 dark:!text-rose-300`}>Remove from staff</button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </Panel>

      {canAdd && (
        <Panel title="Add a person">
          <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); if ((person || email) && role && reason.trim().length >= 5) void send({ method: "POST", body: person ? { userId: person.id, role, reason } : { email, role, reason } }); }}>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-3">
                <PersonPicker value={person} onChange={(c) => { setPerson(c); if (c) setEmail(""); }} />
                {me.role === "owner" && !person && (
                  <label className="block"><span className={LABEL}>Or type their email (Owner only)</span><input type="email" autoComplete="off" className={`${FIELD} mt-1`} value={email} onChange={(e) => setEmail(e.target.value)} /></label>
                )}
              </div>
              <label className="block"><span className={LABEL}>Reason (kept in the log)</span><input className={`${FIELD} mt-1`} maxLength={300} value={reason} onChange={(e) => setReason(e.target.value)} /></label>
            </div>
            <RolePicker name="role-new" roles={me.assignable as Role[]} value={role} onChange={setRole} />
            <button type="submit" data-no-wipe disabled={busy || !(person || email) || !role || reason.trim().length < 5} className={BTN_MAIN}>Add to staff</button>
          </form>
        </Panel>
      )}
    </div>
  );
}
