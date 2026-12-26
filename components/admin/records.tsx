"use client";

/** Audit log and the signed-in staff member's two-factor setup. */
import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { ROLES, isRole } from "@/lib/admin/roles";
import { istDateStr } from "@/lib/time/ist";
import { actionLine, when } from "@/components/admin/format";
import { BTN_MAIN, CodeForm, LABEL, Note, Panel } from "@/components/admin/ui";
import { CsvButton } from "@/components/admin/extra";
import { Loading } from "@/components/ui/states";

type Entry = { id: number; at: string; actor: string | null; actor_role: string; action: string; target: string | null; detail: Record<string, unknown> & { role?: string; from?: string; to?: string | null; action?: string; question?: string; code?: string }; reason: string | null };

const roleName = (r?: string | null) => (r && isRole(r) ? ROLES[r].name : r ?? "");
const say = (e: Entry) =>
  e.action === "staff.add" ? `added ${e.target} as ${roleName(e.detail.role)}`
  : e.action === "staff.remove" ? `removed ${e.target} (was ${roleName(e.detail.from)})`
  : e.action === "staff.role" ? `changed ${e.target} from ${roleName(e.detail.from)} to ${roleName(e.detail.to)}`
  : e.action === "learner.note" ? `wrote a support note on ${e.target}`
  : e.action === "approval.request" ? `asked to: ${actionLine(String(e.detail.action), e.detail)} · ${e.target ?? e.detail.question ?? e.detail.code ?? e.detail.name}`
  : e.action === "approval.approve" || e.action === "approval.reject" ? `${e.action === "approval.reject" ? "rejected" : "approved"}: ${actionLine(String(e.detail.action), {})} · ${e.target ?? e.detail.question ?? e.detail.code}`
  : e.action === "question.key" ? `changed the answer key of ${e.detail.question} from ${e.detail.from} to ${e.detail.to}`
  : e.action === "question.status" ? `${e.detail.to === "retired" ? "retired" : "approved"} ${e.detail.question}`
  : e.action.startsWith("report.") ? `marked the reports on ${e.detail.question} as ${e.action === "report.open" ? "open again" : e.action === "report.accepted" ? "to be fixed" : e.action.slice(7)}`
  : e.action === "money.check" ? `checked an order of ${e.target} with the payment company`
  : e.action === "money.coupon" ? `created the coupon ${e.detail.code}`
  : e.action === "money.coupon.active" ? `${e.detail.on ? "resumed" : "paused"} the coupon ${e.detail.code}`
  : e.action === "ops.switch" ? `turned ${e.detail.off ? "off" : "on"} ${e.detail.name}`
  : e.action === "ops.run" ? `ran the job: ${e.detail.job}`
  : e.action === "announce.save" ? `wrote an announcement: ${e.detail.text}`
  : e.action === "announce.status" ? `${e.detail.to === "live" ? "published" : "took down"} an announcement: ${e.detail.text}`
  : e.action === "staff.review" ? `confirmed that ${e.target} is still needed`
  : e.action.startsWith("learner.") ? `${actionLine(e.action, e.detail)} · ${e.target}`
  : `${e.action} ${e.target ?? ""}`;

export function Audit({ legacy, canExport }: { legacy: boolean; canExport: boolean }) {
  const [rows, setRows] = useState<Entry[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => { fetch("/api/admin/audit", { cache: "no-store" }).then(async (r) => (r.ok ? setRows((await r.json()).entries) : setFailed(true))).catch(() => setFailed(true)); }, []);
  return (
    <div className="space-y-4">
      {legacy && <Note>The log starts once <b>0075_admin_roles.sql</b> has been run.</Note>}
      <Panel title="Audit log · newest first" aside={canExport ? <CsvButton name="audit-log" rows={[["Time (IST)", "Who", "Role", "What", "Reason"], ...(rows ?? []).map((e) => [when(e.at), e.actor, roleName(e.actor_role), say(e), e.reason])]} /> : undefined}>
        {failed ? <p className="text-[13px] text-[var(--text-secondary)]">Could not load the log.</p>
          : !rows ? <Loading rows={3} />
          : !rows.length ? <p className="text-[13px] text-[var(--text-secondary)]">Nothing has been changed from this console yet.</p>
          : <ul className="divide-y divide-[var(--border)]">
              {rows.map((e) => (
                <li key={e.id} className="py-2 first:pt-0">
                  <p className="text-[13px] text-[var(--text-primary)]"><b>{e.actor}</b> ({roleName(e.actor_role)}) {say(e)}</p>
                  <p className="text-[12px] tabular-nums text-[var(--text-secondary)]">{when(e.at)}{e.reason ? ` · ${e.reason}` : ""}</p>
                </li>
              ))}
            </ul>}
      </Panel>
    </div>
  );
}

export function Security({ required }: { required: boolean }) {
  const [factorId, setFactorId] = useState<string | null | undefined>(undefined); // undefined: still looking
  const [setup, setSetup] = useState<{ id: string; qr: string; secret: string } | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const look = useCallback(async () => {
    const { data, error: err } = await createClient().auth.mfa.listFactors();
    if (err) setError("Could not read your two-factor setting.");
    setFactorId(data?.totp?.[0]?.id ?? null);
  }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the factor list once
  useEffect(() => { void look(); }, [look]);

  const start = async () => {
    setError(null);
    const mfa = createClient().auth.mfa;
    // A setup left half done would block a new one, so clear it first.
    const all = (await mfa.listFactors()).data?.all ?? [];
    for (const f of all) if (f.status !== "verified") await mfa.unenroll({ factorId: f.id });
    const { data, error: err } = await mfa.enroll({ factorType: "totp", friendlyName: `Admin ${istDateStr()}` });
    if (err || !data) { setError("Could not start the setup. Check that TOTP is enabled in Supabase."); return; }
    setSetup({ id: data.id, qr: data.totp.qr_code, secret: data.totp.secret });
  };

  return (
    <div className="space-y-4">
      {required && factorId === null && !setup && <Note>Your role needs two-factor before it can change anything.</Note>}
      {error && <p role="alert" className="text-[13px] font-semibold text-rose-700 dark:text-rose-300">{error}</p>}
      <Panel title="Two-factor (authenticator app)">
        {factorId === undefined ? <Loading rows={3} />
          : factorId ? (
            <div className="space-y-3">
              <p className="text-[13px] text-[var(--text-primary)]">Two-factor is <b>on</b> for this account.</p>
              {confirmed ? <p className="text-[13px] font-semibold text-[var(--text-primary)]">Confirmed. Changes are open for 10 minutes.</p> : <CodeForm factorId={factorId} onDone={() => setConfirmed(true)} />}
              <p className="text-[12px] text-[var(--text-secondary)]">Lost the phone? Remove the factor for your user in the Supabase dashboard, then set it up again here.</p>
            </div>
          ) : setup ? (
            <div className="flex flex-wrap items-start gap-5">
              {/* eslint-disable-next-line @next/next/no-img-element -- an inline SVG data URI from Supabase */}
              <img src={setup.qr} alt="QR code for your authenticator app" width={180} height={180} className="border-2 border-[var(--text-primary)] bg-white p-2" />
              <div className="min-w-0 flex-1 basis-60 space-y-3">
                <p className="text-[13px] text-[var(--text-primary)]">1. Scan this with Google Authenticator, Microsoft Authenticator or any TOTP app. 2. Type the 6 digits it shows.</p>
                <p><span className={LABEL}>Or type this key</span><code className="mt-1 block break-all font-mono text-[13px] text-[var(--text-primary)]">{setup.secret}</code></p>
                <CodeForm factorId={setup.id} onDone={() => { setSetup(null); setConfirmed(true); void look(); }} />
              </div>
            </div>
          ) : <button type="button" data-no-wipe onClick={() => void start()} className={BTN_MAIN}>Set up two-factor</button>}
      </Panel>
    </div>
  );
}
