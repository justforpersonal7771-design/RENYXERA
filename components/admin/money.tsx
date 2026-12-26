"use client";

/** Money: orders (check an unfinished one with the payment company), paid plans ending soon, coupons. */
import { useState } from "react";
import { FIELD, LABEL, Note, Panel, BTN_MAIN, BTN_SOFT, type Me } from "@/components/admin/ui";
import { CsvButton, Reason, Tabs, Waiting, useSection } from "@/components/admin/extra";
import { useSend } from "@/components/admin/use-send";
import { day, planName, when } from "@/components/admin/format";
import { DatePicker } from "@/components/ui/date-picker";
import { checkCoupon, type CouponInput } from "@/lib/admin/ops";
import { istDateStr } from "@/lib/time/ist";

type Order = { id: number; userId: string; who: string; plan: string; paise: number; offPaise: number; coupon: string | null; status: string; mode: string; at: string; paidAt: string | null; order: string | null; payment: string | null };
type Coupon = { code: string; percentOff: number | null; amountOffPaise: number | null; maxUses: number | null; expiresAt: string | null; active: boolean; note: string | null; paidUses: number };
type Data = { orders: Order[]; ending: { userId: string; who: string; plan: string; until: string; source: string | null }[]; coupons: Coupon[] | null; paymentsReady: boolean; given: { userId: string; who: string; what: string; until: string | null; packs: number }[] };
type Filter = "paid" | "created" | "failed" | "all";

const rupees = (paise: number) => `₹${(paise / 100).toLocaleString("en-IN")}`;
const STATUS: Record<string, string> = { paid: "Paid", created: "Unfinished", failed: "Failed" };
const QUIET = "text-[13px] text-[var(--text-secondary)]";

export function Money({ me, goSecurity, openLearner, findLearner }: { me: Me; goSecurity: () => void; openLearner: (id: string) => void; findLearner: () => void }) {
  const { data, problem, load } = useSection<Data>("/api/admin/money");
  const [filter, setFilter] = useState<Filter>("paid");
  const [test, setTest] = useState(false);
  const [said, setSaid] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [toggling, setToggling] = useState<string | null>(null);
  const { send, busy, notice } = useSend(goSecurity);
  const [openedAt] = useState(() => Date.now());
  if (!data) return <Waiting problem={problem} label="Loading orders" />;

  const inMode = data.orders.filter((o) => test || o.mode === "live");
  const shown = inMode.filter((o) => filter === "all" || o.status === filter);
  const check = (order: string) => { setSaid(null); void send("/api/admin/money", { kind: "check", order }, (out) => { setSaid((out as { result?: string }).result === "paid" ? "It was paid. The plan is now applied." : "The payment company says it was not paid."); void load(); }); };

  return (
    <div className="space-y-4">
      {problem && <Note>{problem}</Note>}
      {said && <Note>{said}</Note>}
      {notice}
      <Panel title={`Orders · ${shown.length}`} aside={<CsvButton name="orders" rows={[["Date (IST)", "Learner", "Plan", "Amount INR", "Discount INR", "Coupon", "Status", "Mode", "Order", "Payment"], ...shown.map((o) => [when(o.at), o.who, o.plan, o.paise / 100, o.offPaise / 100, o.coupon, STATUS[o.status] ?? o.status, o.mode, o.order, o.payment])]} />}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Tabs label="Order status" value={filter} set={setFilter} options={[["paid", "Paid"], ["created", "Unfinished"], ["failed", "Failed"], ["all", "All"]]} />
          <label className="flex cursor-pointer items-center gap-2 text-[13px] text-[var(--text-primary)]"><input type="checkbox" checked={test} onChange={(e) => setTest(e.target.checked)} />Include test orders</label>
        </div>
        {!shown.length ? <p className={`mt-3 ${QUIET}`}>No orders here.</p> : (
          <ul className="mt-3 divide-y divide-[var(--border)] border-t border-[var(--border)]">
            {shown.map((o) => (
              <li key={o.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-2.5">
                <div className="min-w-0 flex-1 basis-56">
                  <p className="truncate text-[14px] font-extrabold text-[var(--text-primary)]">{o.who}</p>
                  <p className="truncate text-[12px] text-[var(--text-secondary)]">{o.plan}{o.coupon ? ` · ${o.coupon}` : ""}{o.mode === "test" ? " · test" : ""}</p>
                </div>
                <span className="w-24 text-[14px] font-extrabold tabular-nums text-[var(--text-primary)]">{rupees(o.paise)}</span>
                <span className="w-24 font-mono text-[11px] font-extrabold uppercase text-[var(--text-primary)]">{STATUS[o.status] ?? o.status}</span>
                <span className="w-44 text-[12px] tabular-nums text-[var(--text-secondary)]">{when(o.at)}</span>
                {o.status !== "paid" && o.order && data.paymentsReady && me.permissions.includes("money.check") && <button type="button" disabled={busy} onClick={() => check(o.order!)} className={`${BTN_SOFT} !h-8 !px-3`}>Check</button>}
              </li>
            ))}
          </ul>
        )}
      </Panel>

      <Panel title={`Access given by hand · ${data.given.length}`} aside={<button type="button" onClick={findLearner} className={`${BTN_SOFT} !h-8 !px-3`}>Give access</button>}>
        {!data.given.length ? <p className={QUIET}>Nobody has a plan or study pack that staff gave. Use Give access, pick the person, then choose Plan or Study materials.</p> : (
          <ul className="divide-y divide-[var(--border)]">
            {data.given.map((g) => (
              <li key={`${g.userId}-${g.what}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-2 first:pt-0">
                <span className="min-w-0 flex-1 basis-48 truncate text-[13px] font-bold text-[var(--text-primary)]">{g.who}</span>
                <span className="text-[13px] tabular-nums text-[var(--text-primary)]">{g.what === "study" ? `${g.packs} study pack${g.packs === 1 ? "" : "s"}` : `${planName(g.what)} until ${day(g.until)}`}</span>
                <button type="button" onClick={() => openLearner(g.userId)} className={`${BTN_SOFT} !h-8 !px-3`}>Manage</button>
              </li>
            ))}
          </ul>
        )}
      </Panel>

      <div className="grid gap-4 xl:grid-cols-2">
        <Panel title={`Plans ending in 30 days · ${data.ending.length}`} aside={<CsvButton name="plans-ending" rows={[["Learner", "Plan", "Ends (IST)", "Came from"], ...data.ending.map((e) => [e.who, planName(e.plan), day(e.until), e.source])]} />}>
          {!data.ending.length ? <p className={QUIET}>No paid plan ends in the next 30 days.</p> : (
            <ul className="divide-y divide-[var(--border)]">
              {data.ending.map((e) => (
                <li key={e.userId} className="flex flex-wrap justify-between gap-2 py-2 text-[13px] text-[var(--text-primary)] first:pt-0">
                  <span className="min-w-0 truncate font-bold">{e.who}</span>
                  <span className="tabular-nums">{planName(e.plan)} · {day(e.until)}{e.source ? ` · ${e.source}` : ""}</span>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Coupons" aside={me.permissions.includes("coupons.create") && !adding ? <button type="button" onClick={() => setAdding(true)} className={`${BTN_SOFT} !h-8 !px-3`}>New coupon</button> : undefined}>
          {!data.coupons ? <p className={QUIET}>Coupons need the database change 0036_coupons_and_goals.sql.</p> : (
            <div className="space-y-3">
              {adding && <CouponForm ask={!me.permissions.includes("coupons.manage")} busy={busy} cancel={() => setAdding(false)} save={(coupon, reason) => { setSaid(null); void send("/api/admin/money", { kind: "coupon.create", coupon, reason }, (out) => { setAdding(false); setSaid(out.requested ? "Sent to the Owner. It is under Approvals until it is decided." : "Coupon created."); void load(); }); }} />}
              {!data.coupons.length ? <p className={QUIET}>No coupons yet.</p> : (
                <ul className="divide-y divide-[var(--border)]">
                  {data.coupons.map((c) => {
                    const over = !!c.expiresAt && Date.parse(c.expiresAt) < openedAt;
                    return (
                      <li key={c.code} className="space-y-2 py-2 first:pt-0">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                          <div className="min-w-0 flex-1 basis-40">
                            <p className="break-all font-mono text-[14px] font-extrabold text-[var(--text-primary)]">{c.code}</p>
                            <p className="text-[12px] tabular-nums text-[var(--text-secondary)]">{c.percentOff !== null ? `${c.percentOff}% off` : `${rupees(c.amountOffPaise ?? 0)} off`} · {c.paidUses}{c.maxUses ? ` of ${c.maxUses}` : ""} paid uses · {c.expiresAt ? `until ${day(c.expiresAt)}` : "no end date"}{c.note ? ` · ${c.note}` : ""}</p>
                          </div>
                          <span className={LABEL}>{!c.active ? "Paused" : over ? "Expired" : "Live"}</span>
                          {me.permissions.includes("coupons.manage") && <button type="button" onClick={() => setToggling(toggling === c.code ? null : c.code)} className={`${BTN_SOFT} !h-8 !px-3`}>{c.active ? "Pause" : "Resume"}</button>}
                        </div>
                        {toggling === c.code && <Reason busy={busy} confirm={c.active ? "Pause coupon" : "Resume coupon"} onCancel={() => setToggling(null)} onConfirm={(reason) => void send("/api/admin/money", { kind: "coupon.active", code: c.code, active: !c.active, reason }, () => { setToggling(null); void load(); })} />}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}
        </Panel>
      </div>
      <p className={QUIET}>Refunds are not in the console yet: make them in the payment company&apos;s dashboard, then revoke the plan under Learners.</p>
    </div>
  );
}

function CouponForm({ ask, busy, save, cancel }: { ask: boolean; busy: boolean; save: (c: CouponInput, reason: string) => void; cancel: () => void }) {
  const [code, setCode] = useState("");
  const [kind, setKind] = useState<"percent" | "amount">("percent");
  const [value, setValue] = useState("");
  const [uses, setUses] = useState("");
  const [last, setLast] = useState("");
  const [note, setNote] = useState("");
  const [reason, setReason] = useState("");
  const coupon: CouponInput = {
    code: code.trim().toUpperCase(),
    percentOff: kind === "percent" && value ? Number(value) : null,
    amountOffPaise: kind === "amount" && value ? Number(value) * 100 : null,
    maxUses: uses ? Number(uses) : null,
    expiresOn: last || null,
    note: note.trim(),
  };
  const why = checkCoupon(coupon, istDateStr());
  const digits = (s: string) => s.replace(/\D/g, "").slice(0, 6);
  return (
    <form className="space-y-2 border-b-2 border-dashed border-[var(--border)] pb-3" onSubmit={(e) => { e.preventDefault(); if (!why && reason.trim().length >= 5) save(coupon, reason.trim()); }}>
      <div className="grid gap-2 sm:grid-cols-2">
        <label className="block"><span className={LABEL}>Code</span><input autoFocus className={`${FIELD} mt-1 font-mono uppercase`} maxLength={32} value={code} onChange={(e) => setCode(e.target.value)} /></label>
        <div><span className={LABEL}>Discount</span>
          <div className="mt-1 flex gap-2"><Tabs label="Discount type" value={kind} set={setKind} options={[["percent", "%"], ["amount", "₹"]]} /><input inputMode="numeric" aria-label={kind === "percent" ? "Percent off" : "Rupees off"} className={FIELD} value={value} onChange={(e) => setValue(digits(e.target.value))} /></div>
        </div>
        <label className="block"><span className={LABEL}>Total uses (empty: no limit)</span><input inputMode="numeric" className={`${FIELD} mt-1`} value={uses} onChange={(e) => setUses(digits(e.target.value))} /></label>
        <div><span className={LABEL}>Last day (empty: no end)</span><DatePicker className="mt-1" value={last} onChange={setLast} min={istDateStr()} placeholder="No end date" /></div>
        <label className="block"><span className={LABEL}>Note (only staff see it)</span><input className={`${FIELD} mt-1`} maxLength={200} value={note} onChange={(e) => setNote(e.target.value)} /></label>
        <label className="block"><span className={LABEL}>Reason (kept in the log)</span><input className={`${FIELD} mt-1`} maxLength={300} value={reason} onChange={(e) => setReason(e.target.value)} /></label>
      </div>
      {code && value && why && <p role="alert" className="text-[13px] font-semibold text-rose-700 dark:text-rose-300">{why}</p>}
      <div className="flex flex-wrap gap-2">
        <button type="submit" data-no-wipe disabled={busy || !!why || reason.trim().length < 5} className={BTN_MAIN}>{ask ? "Ask the Owner" : "Create coupon"}</button>
        <button type="button" onClick={cancel} className={BTN_SOFT}>Cancel</button>
      </div>
    </form>
  );
}
