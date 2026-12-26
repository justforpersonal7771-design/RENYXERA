"use client";

/**
 * The admin console (docs/roadmap/R31-ADMIN-REBUILD-PLAN.md, phases 1 to 4). A rail of sections, only those the role may open.
 * The server checks every request again; anyone who is not staff sees the app's "not found" screen.
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import { BarChart3, BookOpen, Filter, Flag, Home, Link2, Inbox, ScrollText, ShieldCheck, UserSearch, Users, type LucideIcon } from "lucide-react";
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
import { PageLoading, PageState, STATE_MAIN } from "@/components/ui/states";

type Id = "home" | "insights" | "reports" | "content" | "learners" | "approvals" | "funnel" | "links" | "staff" | "audit" | "security";
const SECTIONS: { id: Id; label: string; icon: LucideIcon; needs: string | null }[] = [
  { id: "home", label: "Home", icon: Home, needs: "insights.view" },
  { id: "insights", label: "Insights", icon: BarChart3, needs: "content.view" },
  { id: "reports", label: "Reports", icon: Flag, needs: "reports.view" },
  { id: "content", label: "Content", icon: BookOpen, needs: "content.view" },
  { id: "learners", label: "Learners", icon: UserSearch, needs: "learners.view" },
  { id: "approvals", label: "Approvals", icon: Inbox, needs: "approvals.view" },
  { id: "funnel", label: "Funnel", icon: Filter, needs: "funnel.view" },
  { id: "links", label: "Links", icon: Link2, needs: "links.use" },
  { id: "staff", label: "Staff and roles", icon: Users, needs: "staff.view" },
  { id: "audit", label: "Audit log", icon: ScrollText, needs: "audit.view_own" },
  { id: "security", label: "Security", icon: ShieldCheck, needs: null },
];

export default function AdminPage() {
  const [me, setMe] = useState<Me | null | undefined>(undefined);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [picked, setPicked] = useState<Id | null>(null);
  const [question, setQuestion] = useState<string | null>(null);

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
  const go = (id: Id) => { setQuestion(null); setPicked(id); window.history.replaceState(null, "", `#${id}`); };
  const role = isRole(me.role) ? me.role : "viewer";

  return (
    <div className="grid w-full gap-4 p-3 sm:p-5 lg:grid-cols-[220px_minmax(0,1fr)]">
      <aside className="lg:sticky lg:top-3 lg:self-start">
        <div className="mb-3 border-b-2 border-[var(--text-primary)] pb-2">
          <h1 className="font-display text-3xl font-extrabold leading-none tracking-tight text-[var(--text-primary)]">Admin</h1>
          <p className={`mt-1 ${LABEL}`}>Signed in as {ROLES[role].name}</p>
        </div>
        <nav aria-label="Admin sections" className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-1">
          {open.map((s) => (
            <button key={s.id} type="button" onClick={() => go(s.id)} aria-current={current === s.id ? "page" : undefined}
              className={`flex h-10 cursor-pointer items-center gap-2 border-2 px-3 text-left text-[13px] font-extrabold ${current === s.id ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--background)]" : "border-transparent text-[var(--text-primary)] hover:border-[var(--text-primary)]"}`}>
              <s.icon className="h-4 w-4 shrink-0" aria-hidden />{s.label}
            </button>
          ))}
        </nav>
      </aside>
      <div className="min-w-0 space-y-4">
        {me.legacy && current !== "staff" && current !== "audit" && <Note>Roles are not switched on yet: run <b>supabase/migrations/0075_admin_roles.sql</b> in the Supabase SQL editor.</Note>}
        {(current === "home" || current === "funnel") && <Insights key={current} view={current} />}
        {current === "insights" && <Analytics me={me} openQuestion={(id) => { go("content"); setQuestion(id); }} />}
        {current === "reports" && <Reports me={me} goSecurity={() => go("security")} openQuestion={(id) => { go("content"); setQuestion(id); }} />}
        {current === "content" && <Content me={me} goSecurity={() => go("security")} id={question} open={setQuestion} />}
        {current === "learners" && <Learners me={me} goSecurity={() => go("security")} />}
        {current === "approvals" && <Approvals me={me} goSecurity={() => go("security")} />}
        {current === "links" && <LinkBuilder />}
        {current === "staff" && <Staff me={me} goSecurity={() => go("security")} />}
        {current === "audit" && <Audit legacy={me.legacy} />}
        {current === "security" && <Security required={needsSecondFactor(role)} />}
      </div>
    </div>
  );
}
