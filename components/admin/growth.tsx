"use client";

/** Growth: announcements, saved campaign links with their numbers, the social posting calendar, referrals. */
import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { BTN_MAIN, BTN_SOFT, FIELD, LABEL, Note, Panel, type Me } from "@/components/admin/ui";
import { CsvButton, Tabs, Waiting, useSection } from "@/components/admin/extra";
import { useSend } from "@/components/admin/use-send";
import { day } from "@/components/admin/format";

type Ann = { id: number; body: string; link: string | null; paper: string | null; audience: string | null; ends_at: string; status: string };
type Data = {
  announcements: Ann[];
  campaigns: { id: number; name: string; source: string; medium: string; campaign: string }[];
  funnel: { source: string; visitors: number; tested: number; signed_in: number; paid: number }[];
  social: { id: string; date: string; time: string; title: string; status: string; channels: string[]; error: string | null }[];
  referrals: { total: number | null; last30: number | null };
  papers: { code: string; paper: string }[];
};

const SITE = "https://gate.renyxera.workers.dev";
const QUIET = "text-[13px] text-[var(--text-secondary)]";
const linkOf = (c: { source: string; medium: string; campaign: string }) => `${SITE}/?${new URLSearchParams({ utm_source: c.source, ...(c.medium ? { utm_medium: c.medium } : {}), utm_campaign: c.campaign })}`;

export function Growth({ me, goSecurity }: { me: Me; goSecurity: () => void }) {
  const { data, problem, load } = useSection<Data>("/api/admin/growth");
  const [copied, setCopied] = useState<number | null>(null);
  const [form, setForm] = useState<"announce" | "campaign" | null>(null);
  const { send, busy, notice } = useSend(goSecurity);
  const [openedAt] = useState(() => Date.now());
  if (!data) return <Waiting problem={problem} label="Loading growth" />;
  const has = (p: string) => me.permissions.includes(p);
  const post = (body: Record<string, unknown>) => void send("/api/admin/growth", body, () => { setForm(null); void load(); });
  const stats = (source: string) => data.funnel.find((f) => f.source === source);
  const audience = (a: Ann) => [a.paper ?? "All papers", a.audience === "free" ? "Start plan" : a.audience === "paid" ? "Paid plans" : "All plans"].join(" · ");

  return (
    <div className="space-y-4">
      {problem && <Note>{problem}</Note>}
      {notice}
      <Panel title="Announcements" aside={has("announce.draft") && form !== "announce" ? <button type="button" onClick={() => setForm("announce")} className={`${BTN_SOFT} !h-8 !px-3`}>Write one</button> : undefined}>
        {form === "announce" && <AnnounceForm papers={data.papers} busy={busy} cancel={() => setForm(null)} save={(body) => post({ kind: "announce.save", ...body })} />}
        {!data.announcements.length ? <p className={QUIET}>None yet. A published announcement shows as a bar at the top of the app until its end date.</p> : (
          <ul className="divide-y divide-[var(--border)]">
            {data.announcements.map((a) => {
              const over = Date.parse(a.ends_at) < openedAt;
              return (
                <li key={a.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-2.5 first:pt-0">
                  <div className="min-w-0 flex-1 basis-56">
                    <p className="break-words text-[14px] font-extrabold text-[var(--text-primary)]">{a.body}</p>
                    <p className="text-[12px] tabular-nums text-[var(--text-secondary)]">{audience(a)} · ends {day(a.ends_at)}{a.link ? ` · ${a.link}` : ""}</p>
                  </div>
                  <span className={LABEL}>{over ? "Ended" : a.status === "live" ? "Live" : a.status === "draft" ? "Waiting to publish" : "Taken down"}</span>
                  {has("announce.publish") && !over && (a.status === "live"
                    ? <button type="button" disabled={busy} onClick={() => post({ kind: "announce.status", id: a.id, status: "off" })} className={`${BTN_SOFT} !h-8 !px-3`}>Take down</button>
                    : <button type="button" data-no-wipe disabled={busy} onClick={() => post({ kind: "announce.status", id: a.id, status: "live" })} className={`${BTN_MAIN} !h-8 !px-3`}>Publish</button>)}
                </li>
              );
            })}
          </ul>
        )}
      </Panel>

      <Panel title="Saved campaign links · last 30 days" aside={<div className="flex gap-2">
        <CsvButton name="campaigns" rows={[["Name", "Source", "Medium", "Campaign", "Link"], ...data.campaigns.map((c) => [c.name, c.source, c.medium, c.campaign, linkOf(c)])]} />
        {has("campaigns.edit") && form !== "campaign" && <button type="button" onClick={() => setForm("campaign")} className={`${BTN_SOFT} !h-8 !px-3`}>Save a link</button>}
      </div>}>
        {form === "campaign" && <CampaignForm busy={busy} cancel={() => setForm(null)} save={(body) => post({ kind: "campaign.save", ...body })} />}
        {!data.campaigns.length ? <p className={QUIET}>Save each link you post, so you can copy it again and see what its source brought.</p> : (
          <ul className="divide-y divide-[var(--border)]">
            {data.campaigns.map((c) => {
              const s = stats(c.source);
              return (
                <li key={c.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-2.5 first:pt-0">
                  <div className="min-w-0 flex-1 basis-56">
                    <p className="truncate text-[14px] font-extrabold text-[var(--text-primary)]">{c.name}</p>
                    <p className="break-all text-[12px] text-[var(--text-secondary)]">{linkOf(c)}</p>
                  </div>
                  <span className="text-[12px] tabular-nums text-[var(--text-primary)]">{c.source}: {s ? `${s.visitors} visitors · ${s.tested} tested · ${s.signed_in} signed in · ${s.paid} paid` : "no visits yet"}</span>
                  <button type="button" aria-label={`Copy the link for ${c.name}`} onClick={async () => { try { await navigator.clipboard.writeText(linkOf(c)); setCopied(c.id); setTimeout(() => setCopied(null), 1500); } catch {} }} className={`${BTN_SOFT} !h-8 !px-3`}>{copied === c.id ? <Check className="h-3.5 w-3.5" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}</button>
                  {has("campaigns.edit") && <button type="button" disabled={busy} onClick={() => post({ kind: "campaign.delete", id: c.id })} className={`${BTN_SOFT} !h-8 !px-3`}>Delete</button>}
                </li>
              );
            })}
          </ul>
        )}
      </Panel>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <Panel title="Social calendar · as of the last deploy">
          {!data.social.length ? <p className={QUIET}>content/calendar.json has no posts.</p> : (
            <ul className="divide-y divide-[var(--border)]">
              {data.social.slice(0, 40).map((p) => (
                <li key={p.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-2 first:pt-0">
                  <span className="w-36 text-[12px] tabular-nums text-[var(--text-secondary)]">{p.date} {p.time}</span>
                  <span className="min-w-0 flex-1 basis-48 text-[13px] font-bold text-[var(--text-primary)]">{p.title}{p.error && <span className="block text-[12px] font-semibold text-rose-700 dark:text-rose-300">{p.error}</span>}</span>
                  <span className="text-[12px] text-[var(--text-secondary)]">{p.channels.join(", ")}</span>
                  <span className={`w-20 ${LABEL}`}>{p.status}</span>
                </li>
              ))}
            </ul>
          )}
          <p className={`mt-3 ${QUIET}`}>Posts are edited in content/calendar.json. To stop scheduled posting, use the Social posting switch under Operations.</p>
        </Panel>
        <Panel title="Referrals">
          <dl className="grid grid-cols-2 gap-3">
            {([["All time", data.referrals.total], ["Last 30 days", data.referrals.last30]] as const).map(([k, v]) => <div key={k}><dt className={LABEL}>{k}</dt><dd className="font-display text-3xl font-extrabold tabular-nums text-[var(--text-primary)]">{v ?? "-"}</dd></div>)}
          </dl>
          <p className={`mt-2 ${QUIET}`}>People who joined through someone&apos;s invite.</p>
        </Panel>
      </div>
    </div>
  );
}

function AnnounceForm({ papers, busy, save, cancel }: { papers: Data["papers"]; busy: boolean; save: (b: Record<string, unknown>) => void; cancel: () => void }) {
  const [body, setBody] = useState("");
  const [link, setLink] = useState("");
  const [paper, setPaper] = useState("");
  const [audience, setAudience] = useState<"all" | "free" | "paid">("all");
  const [days, setDays] = useState<"1" | "3" | "7" | "30">("7");
  const linkOk = !link || /^\/(?![\/\\])[^\s]*$/.test(link);
  return (
    <form className="mb-3 space-y-2 border-b-2 border-dashed border-[var(--border)] pb-3" onSubmit={(e) => { e.preventDefault(); if (body.trim().length >= 3 && linkOk) save({ body: body.trim(), link: link || null, paper: paper || null, audience: audience === "all" ? null : audience, days: Number(days) }); }}>
      <label className="block"><span className={LABEL}>Message · {body.length}/200</span><input autoFocus className={`${FIELD} mt-1`} maxLength={200} value={body} onChange={(e) => setBody(e.target.value)} /></label>
      <label className="block"><span className={LABEL}>Page in the app it opens (optional, starts with /)</span><input className={`${FIELD} mt-1`} maxLength={200} placeholder="/mocks" value={link} onChange={(e) => setLink(e.target.value.trim())} /></label>
      <div className="flex flex-wrap gap-4">
        <div><span className={LABEL}>Paper</span><div className="mt-1"><Tabs label="Paper" value={paper} set={setPaper} options={[["", "All"], ...papers.map((p) => [p.code, p.paper] as [string, string])]} /></div></div>
        <div><span className={LABEL}>Plan</span><div className="mt-1"><Tabs label="Plan" value={audience} set={setAudience} options={[["all", "All"], ["free", "Start"], ["paid", "Paid"]]} /></div></div>
        <div><span className={LABEL}>Days it stays</span><div className="mt-1"><Tabs label="Days" value={days} set={setDays} options={[["1", "1"], ["3", "3"], ["7", "7"], ["30", "30"]]} /></div></div>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="submit" data-no-wipe disabled={busy || body.trim().length < 3 || !linkOk} className={BTN_MAIN}>Save draft</button>
        <button type="button" onClick={cancel} className={BTN_SOFT}>Cancel</button>
      </div>
    </form>
  );
}

function CampaignForm({ busy, save, cancel }: { busy: boolean; save: (b: Record<string, unknown>) => void; cancel: () => void }) {
  const [v, setV] = useState({ name: "", source: "instagram", medium: "bio", campaign: "" });
  const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9_-]+/g, "-").slice(0, 40);
  const ok = v.name.trim().length >= 3 && v.source && v.campaign;
  return (
    <form className="mb-3 space-y-2 border-b-2 border-dashed border-[var(--border)] pb-3" onSubmit={(e) => { e.preventDefault(); if (ok) save({ ...v, name: v.name.trim() }); }}>
      <div className="grid gap-2 sm:grid-cols-4">
        {([["name", "Name"], ["source", "Source (where)"], ["medium", "Medium (what)"], ["campaign", "Campaign (which)"]] as const).map(([k, label]) => (
          <label key={k} className="block"><span className={LABEL}>{label}</span><input autoFocus={k === "name"} className={`${FIELD} mt-1`} maxLength={k === "name" ? 80 : 40} value={v[k]} onChange={(e) => setV({ ...v, [k]: k === "name" ? e.target.value : clean(e.target.value) })} /></label>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="submit" data-no-wipe disabled={busy || !ok} className={BTN_MAIN}>Save link</button>
        <button type="button" onClick={cancel} className={BTN_SOFT}>Cancel</button>
      </div>
    </form>
  );
}
