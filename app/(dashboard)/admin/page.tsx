"use client";

/**
 * The admin console (docs/roadmap/R31-ADMIN-REBUILD-PLAN.md, phases 1 to 8). A rail of sections, only those the role may open.
 * The server checks every request again; anyone who is not staff sees the app's "not found" screen.
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import { Activity, BarChart3, BookOpen, ChevronDown, Filter, Flag, Home, IndianRupee, Link2, Inbox, Megaphone, ScrollText, Search, ShieldCheck, UserSearch, Users, type LucideIcon } from "lucide-react";
import { ROLES, isRole, needsSecondFactor } from "@/lib/admin/roles";
import { LABEL, Note, type Me } from "@/components/admin/ui";
import { Insights, LinkBuilder } from "@/components/admin/insights";
import { Staff } from "@/components/admin/staff";
import { Learners } from "@/components/admin/learners";
import { Approvals } from "@/components/admin/approvals";
import { Reports } from "@/components/admin/reports";
import { Content } from "@/components/admin/content";
import { Audit, Security } from "@/components/admin/records";
import { Analytics } from "@/components/admin/analytics";
import { Money } from "@/components/admin/money";
import { Growth } from "@/components/admin/growth";
import { Operations } from "@/components/admin/operations";
import { NeedsYou, Palette } from "@/components/admin/needs";
import { PageLoading, PageState, STATE_MAIN } from "@/components/ui/states";

type Id = "home" | "insights" | "reports" | "content" | "learners" | "approvals" | "money" | "growth" | "ops" | "funnel" | "links" | "staff" | "audit" | "security";
const SECTIONS: { id: Id; label: string; icon: LucideIcon; needs: string | null }[] = [
  { id: "home", label: "Home", icon: Home, needs: "insights.view" },
  { id: "insights", label: "Insights", icon: BarChart3, needs: "content.view" },
  { id: "reports", label: "Reports", icon: Flag, needs: "reports.view" },
  { id: "content", label: "Content", icon: BookOpen, needs: "content.view" },
  { id: "learners", label: "Learners", icon: UserSearch, needs: "learners.view" },
  { id: "approvals", label: "Approvals", icon: Inbox, needs: "approvals.view" },
  { id: "money", label: "Money", icon: IndianRupee, needs: "money.view" },
  { id: "growth", label: "Growth", icon: Megaphone, needs: "growth.view" },
  { id: "ops", label: "Operations", icon: Activity, needs: "ops.view" },
  { id: "funnel", label: "Funnel", icon: Filter, needs: "funnel.view" },
  { id: "links", label: "Links", icon: Link2, needs: "links.use" },
  { id: "staff", label: "Staff and roles", icon: Users, needs: "staff.view" },
  { id: "audit", label: "Audit log", icon: ScrollText, needs: "audit.view_own" },
  { id: "security", label: "Security", icon: ShieldCheck, needs: null },
];

/** The same sections under headings, in the order of the day's work. */
const GROUPS: [string, Id[]][] = [
  ["Overview", ["home", "insights", "funnel"]],
  ["Queues", ["reports", "content", "approvals"]],
  ["People", ["learners", "staff"]],
  ["Business", ["money", "growth", "links"]],
  ["System", ["ops", "audit", "security"]],
];

export default function AdminPage() {
  const [me, setMe] = useState<Me | null | undefined>(undefined);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [picked, setPicked] = useState<Id | null>(null);
  const [question, setQuestion] = useState<string | null>(null);
  const [learner, setLearner] = useState<string | null>(null);
  const [searching, setSearching] = useState(false);
  const [menu, setMenu] = useState(false); // phones: the section list is folded away until asked for
  const staffNow = !!me;

  useEffect(() => {
    if (!staffNow) return;
    // Captured first, so the app's own Ctrl+K search stays closed on this page.
    const onKey = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); e.stopPropagation(); setSearching((v) => !v); } };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [staffNow]);

  useEffect(() => {
    // Only a 404 means "not staff". A server error or a dropped connection must not look like a missing page.
    fetch("/api/admin/me", { cache: "no-store" })
      .then(async (r) => { if (r.ok) setMe(await r.json()); else if (r.status === 404) setMe(null); else setFailed(true); })
      .catch(() => setFailed(true));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the address bar names the section
    setPicked((window.location.hash.slice(1) as Id) || null);
  }, [attempt]);

  if (failed) return (
    <PageState mark="!" kicker="Could not open" title="No answer" accent="yet." line="The server did not reply. Check your connection and try again.">
      <button type="button" data-no-wipe className={STATE_MAIN} onClick={() => { setFailed(false); setAttempt((n) => n + 1); }}>Try again</button>
    </PageState>
  );
  if (me === undefined) return <PageLoading title="Admin" line="Checking your access." />;
  if (!me) return (
    <PageState mark="404" kicker="Error 404" title="Not" accent="here." line="This page does not exist, or it moved. Your progress is safe.">
      <Link href="/" className={STATE_MAIN}>Go home</Link>
    </PageState>
  );

  const open = SECTIONS.filter((s) => !s.needs || me.permissions.includes(s.needs));
  const current = open.find((s) => s.id === picked)?.id ?? open[0].id;
  const go = (id: Id) => { setMenu(false); setQuestion(null); setLearner(null); setPicked(id); window.history.replaceState(null, "", `#${id}`); };
  const role = isRole(me.role) ? me.role : "viewer";
  const here = open.find((s) => s.id === current)!;
  const groups = GROUPS.map(([name, ids]) => [name, ids.flatMap((id) => open.find((s) => s.id === id) ?? [])] as const).filter(([, list]) => list.length);
  const search = (cls: string, label: boolean) => (
    <button type="button" aria-label="Search the console" onClick={() => setSearching(true)} className={`${cls} h-11 cursor-pointer items-center gap-2 border-2 border-[var(--text-primary)] bg-[var(--surface)] px-3 text-left text-[13px] font-semibold text-[var(--text-secondary)] lg:h-10`}>
      <Search className="h-4 w-4 shrink-0" aria-hidden />{label && <><span className="flex-1">Search</span><kbd className="font-mono text-[11px]">Ctrl K</kbd></>}
    </button>
  );

  return (
    <div className="grid w-full gap-4 p-3 sm:p-5 lg:grid-cols-[220px_minmax(0,1fr)]">
      <aside className="lg:sticky lg:top-3 lg:self-start">
        <div className="mb-2 border-b-2 border-[var(--text-primary)] pb-2">
          <h1 className="font-display text-3xl font-extrabold leading-none tracking-tight text-[var(--text-primary)]">Admin</h1>
          <p className={`mt-1 ${LABEL}`}>Signed in as {ROLES[role].name}</p>
        </div>
        {search("mb-2 hidden w-full lg:flex", true)}
        <div className="flex gap-2 lg:hidden">
          <button type="button" aria-expanded={menu} aria-controls="admin-sections" onClick={() => setMenu((v) => !v)} className="flex h-11 min-w-0 flex-1 cursor-pointer items-center gap-2 border-2 border-[var(--text-primary)] bg-[var(--text-primary)] px-3 text-left text-[14px] font-extrabold text-[var(--background)]">
            <here.icon className="h-4 w-4 shrink-0" aria-hidden />
            <span className="min-w-0 flex-1 truncate">{here.label}</span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.12em]">{menu ? "Close" : "Sections"}</span>
            <ChevronDown className={`h-4 w-4 shrink-0 ${menu ? "rotate-180" : ""}`} aria-hidden />
          </button>
          {search("flex w-11 shrink-0 justify-center", false)}
        </div>
        <nav id="admin-sections" aria-label="Admin sections" className={`${menu ? "mt-2 block border-2 border-[var(--text-primary)] bg-[var(--surface)] p-2" : "hidden"} space-y-3 lg:mt-0 lg:block lg:border-0 lg:bg-transparent lg:p-0`}>
          {groups.map(([name, list]) => (
            <div key={name} role="group" aria-label={name}>
              <p className={`mb-1 border-b border-[var(--border)] pb-1 ${LABEL}`}>{name}</p>
              <div className="grid grid-cols-3 gap-1.5 lg:grid-cols-1 lg:gap-0.5">
                {list.map((s) => (
                  <button key={s.id} type="button" data-no-wipe onClick={() => go(s.id)} aria-current={current === s.id ? "page" : undefined}
                    className={`flex min-h-16 cursor-pointer flex-col items-center justify-center gap-1.5 border-2 px-1 py-2 text-center text-[12px] font-extrabold leading-tight lg:h-9 lg:min-h-0 lg:flex-row lg:justify-start lg:gap-2 lg:px-3 lg:py-0 lg:text-left lg:text-[13px] ${current === s.id ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--background)]" : "border-[var(--border)] text-[var(--text-primary)] hover:border-[var(--text-primary)] lg:border-transparent"}`}>
                    <s.icon className="h-4 w-4 shrink-0" aria-hidden />{s.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </aside>
      <div className="min-w-0 space-y-4">
        {me.legacy && current !== "staff" && current !== "audit" && <Note>Roles are not switched on yet: run <b>supabase/migrations/0075_admin_roles.sql</b> in the Supabase SQL editor.</Note>}
        {current === "home" && <NeedsYou go={(id) => go(id as Id)} />}
        {(current === "home" || current === "funnel") && <Insights key={current} view={current} />}
        {current === "money" && <Money me={me} goSecurity={() => go("security")} openLearner={(id) => { go("learners"); setLearner(id); }} findLearner={() => go("learners")} />}
        {current === "growth" && <Growth me={me} goSecurity={() => go("security")} />}
        {current === "ops" && <Operations me={me} goSecurity={() => go("security")} />}
        {current === "insights" && <Analytics me={me} openQuestion={(id) => { go("content"); setQuestion(id); }} />}
        {current === "reports" && <Reports me={me} goSecurity={() => go("security")} openQuestion={(id) => { go("content"); setQuestion(id); }} />}
        {current === "content" && <Content me={me} goSecurity={() => go("security")} id={question} open={setQuestion} />}
        {current === "learners" && <Learners key={learner ?? "all"} first={learner} me={me} goSecurity={() => go("security")} />}
        {current === "approvals" && <Approvals me={me} goSecurity={() => go("security")} />}
        {current === "links" && <LinkBuilder />}
        {current === "staff" && <Staff me={me} goSecurity={() => go("security")} />}
        {current === "audit" && <Audit legacy={me.legacy} canExport={role === "owner"} />}
        {current === "security" && <Security required={needsSecondFactor(role)} />}
      </div>
      {searching && <Palette sections={open} canFind={{ learners: me.permissions.includes("learners.view"), questions: me.permissions.includes("content.view") }}
        go={(id) => go(id as Id)} openLearner={(id) => { go("learners"); setLearner(id); }} openQuestion={(id) => { go("content"); setQuestion(id); }} close={() => setSearching(false)} />}
    </div>
  );
}
