"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Loader2, CheckCircle2, XCircle, Leaf as Sparkles, LogOut, IdCard, PartyPopper } from "lucide-react";
import { useAuthStore, type Profile } from "@/store/use-auth-store";
import { normalizeUsername, usernameProblem } from "@/lib/username";
import { upcomingExamYear } from "@/lib/goals/exam-year";
import { NumberStepper } from "@/components/ui/number-stepper";
import { CustomDropdown } from "@/components/ui/custom-dropdown";
import { SIGNED_OUT_FLAG } from "@/lib/utils";
import { confirmDialog } from "@/components/ui/confirm-dialog";
import { availableBranches, type BranchCode } from "@/lib/branches";
import { applyAccountBranch, getCurrentBranch } from "@/lib/branch/current";
import { setAccountBranch } from "@/lib/branch/account";
import { AvatarPicker, type AvatarValue } from "@/components/profile/avatar-picker";
import { randomAvatarSeed } from "@/lib/avatar/generate-avatar";
import { isAvatarStyleId } from "@/lib/avatar/dicebear-styles";
import { TelegramCard } from "@/components/profile/telegram-card";

const STATUSES = [
  { label: "Select…", value: "" },
  { label: "Student (pre-final year)", value: "student" },
  { label: "Final-year student", value: "final_year" },
  { label: "Graduate", value: "graduate" },
  { label: "Working professional", value: "working" },
  { label: "Full-time aspirant / dropper", value: "dropper" },
];
const INPUT = "w-full rounded-none border-2 border-[var(--text-primary)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0f6b4a]";
const LABEL = "block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)] mb-1.5";

/**
 * Required account setup. A signed-in account whose profile has no `onboarded_at` sees
 * this full-screen step on every page (it's read from the database, so reloading or
 * navigating can't skip it) until the essentials are saved: display name, a unique
 * username, target year and status. The database enforces the same rule
 * (profiles_onboarding_check), and assigns the permanent student ID.
 */
export function OnboardingGate() {
  const user = useAuthStore((s) => s.user);
  const profile = useAuthStore((s) => s.profile);
  const setProfile = useAuthStore((s) => s.setProfile);
  const upcoming = upcomingExamYear();

  // Only once migration 0007 exists (the column is present) and the account isn't set up: never onboarded, a required
  // detail still empty (older accounts), or no paper confirmed (its save can fail after the rest was saved).
  const p = profile as (Profile & { branch_confirmed_at?: string | null }) | null;
  const needed = !!user && !!p && "onboarded_at" in p && (
    !p.onboarded_at || !p.username || !p.display_name || !p.aspirant_status ||
    (availableBranches().length > 1 && "branch_confirmed_at" in p && !p.branch_confirmed_at)
  );

  const [displayName, setDisplayName] = useState("");
  const [phone, setPhone] = useState("");
  const [optIn, setOptIn] = useState(false);
  const [username, setUsername] = useState("");
  const [year, setYear] = useState(upcoming);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const [avatar, setAvatar] = useState<AvatarValue>(() => ({ style: "adventurer", seed: randomAvatarSeed() }));
  const [avatarOpen, setAvatarOpen] = useState(false);
  // Multi-branch: the account's one branch (one later change allowed, see Profile).
  const branches = availableBranches();
  const [branch, setBranch] = useState<BranchCode>(() => {
    const g = getCurrentBranch();
    return branches.some((b) => b.code === g) ? g : branches[0]?.code ?? "CSE";
  });
  const [branchOk, setBranchOk] = useState(false);
  // A paper already confirmed is not asked again (it changes only from Profile).
  const multiBranch = branches.length > 1 && !(profile as { branch_confirmed_at?: string | null } | null)?.branch_confirmed_at;
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [done, setDone] = useState<string | null>(null); // student id once finished
    const [name, setName] = useState<{ state: "idle" | "checking" | "ok" | "bad"; reason?: string }>({ state: "idle" });

  useEffect(() => {
    if (!needed || !profile) return;
    setDisplayName((d) => d || profile.display_name || user?.email?.split("@")[0]?.replace(/[._\d]+/g, " ").trim() || "");
    setUsername((u) => u || (profile.username ?? ""));
    if (profile.target_year && profile.target_year >= upcoming) setYear(profile.target_year);
    if (profile.aspirant_status) setStatus((s) => s || profile.aspirant_status!);
    if (isAvatarStyleId(profile.avatar_style) && profile.avatar_seed) setAvatar({ style: profile.avatar_style, seed: profile.avatar_seed });
  }, [needed, profile, user, upcoming]);

  useEffect(() => {
    const u = username.trim();
    if (!u) return setName({ state: "idle" });
    const problem = usernameProblem(u);
    if (problem) return setName({ state: "bad", reason: problem });
    if (profile?.username && u === profile.username.toLowerCase()) return setName({ state: "ok" });
    setName({ state: "checking" });
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/username/check?u=${encodeURIComponent(u)}`, { signal: ctrl.signal });
        const body = await res.json().catch(() => ({}));
        setName(res.ok && body.available ? { state: "ok" } : { state: "bad", reason: body.reason || body.error || "That username is taken." });
      } catch (e: any) {
        if (e?.name !== "AbortError") setName({ state: "bad", reason: "Couldn't check right now. Try again." });
      }
    }, 400);
    return () => { clearTimeout(t); ctrl.abort(); };
  }, [username, profile?.username]);

  // Fail closed: a signed-in account whose profile hasn't loaded is never let into the app unless this
  // device has already seen it finish setup (a returning user who is offline). Otherwise a slow or failed
  // profile request (or the moment right after sign-up) would open the dashboard without onboarding.
  const knownDone = typeof window !== "undefined" && !!user && localStorage.getItem(`renyxera_onboarded:${user.id}`) === "1";
  useEffect(() => {
    if (user && profile && profile.onboarded_at) { try { localStorage.setItem(`renyxera_onboarded:${user.id}`, "1"); } catch { /* storage blocked */ } }
  }, [user, profile]);
  const [loadTries, setLoadTries] = useState(0);
  const waitingForProfile = !!user && !profile && !knownDone;
  useEffect(() => {
    if (!waitingForProfile || !user) return;
    let stop = false;
    const t = setTimeout(async () => {
      try {
        const { createClient } = await import("@/lib/supabase/client");
        const { data } = await createClient().from("profiles").select("*").eq("id", user.id).single();
        if (!stop && data) setProfile(data as Profile);
      } catch { /* try again below */ }
      if (!stop) setLoadTries((n) => n + 1);
    }, loadTries === 0 ? 400 : 2000);
    return () => { stop = true; clearTimeout(t); };
  }, [waitingForProfile, user, loadTries, setProfile]);

  const phoneOk = phone === "" || /^[6-9][0-9]{9}$/.test(phone);
  const canSave = displayName.trim().length >= 2 && name.state === "ok" && !!status && phoneOk && (!multiBranch || branchOk) && !saving;

  const save = async () => {
    if (!user || !profile) return;
    if (!canSave) return setError("Please fill in every field above.");
    setSaving(true);
    setError(null);
    const { createClient } = await import("@/lib/supabase/client");
    const supabase = createClient();
    const updates = {
      display_name: displayName.trim(),
      username: normalizeUsername(username.trim()),
      target_year: year,
      aspirant_status: status,
      avatar_style: avatar.style,
      avatar_seed: avatar.seed,
      onboarded_at: profile.onboarded_at ?? new Date().toISOString(),
      // Only sent when entered, so onboarding never depends on the phone columns' grant.
      ...(phone ? { phone: `+91${phone}`, contact_opt_in: optIn } : {}),
    };
    const { data, error } = await supabase.from("profiles").update(updates).eq("id", user.id).select("*").single();
    setSaving(false);
    if (error) {
      if ((error as any).code === "23505" || /duplicate|unique/i.test(error.message)) {
        setName({ state: "bad", reason: "That username was just taken." });
        return setError("That username was just taken. Pick another.");
      }
      return setError("Couldn't save your details. Please try again.");
    }
    // Branch: set through set_initial_branch (target_branch is not client-writable after 0026).
    const confirmed = (profile as { branch_confirmed_at?: string | null }).branch_confirmed_at;
    const br = confirmed ? { ok: true as const } : await setAccountBranch(supabase, "initial", branch, user.id);
    if (!br.ok) return setError(br.message);
    setDone((data as Profile)?.student_id || profile.student_id || "—");
    setProfile({ ...profile, ...(data as Profile), ...(confirmed ? {} : { target_branch: branch, branch_confirmed_at: new Date().toISOString() }) } as Profile);
    if (!confirmed && branch !== getCurrentBranch()) setTimeout(() => applyAccountBranch(user.id, branch), 2500); // after the welcome card
  };

  const signOut = async () => {
    if (!(await confirmDialog({ title: "Sign out?", message: "You'll need to sign in again to sync your progress. Your account setup will wait for you. You'll finish it next time.", confirmLabel: "Sign out", cancelLabel: "Stay signed in", tone: "warning", icon: "leave" }))) return;
    sessionStorage.setItem(SIGNED_OUT_FLAG, "1");
    const { createClient } = await import("@/lib/supabase/client");
    await createClient().auth.signOut().catch(() => {});
  };

  if (waitingForProfile) {
    return (
      <div className="fixed inset-0 z-[250] grid place-items-center bg-[var(--background)] p-6" aria-busy="true" role="status">
        <div className="max-w-sm text-center">
          <Loader2 className="mx-auto h-6 w-6 animate-spin text-[var(--text-primary)]" />
          <p className="mt-4 font-mono text-[11px] font-extrabold uppercase tracking-[0.14em] text-[var(--text-primary)]">Setting up your account</p>
          {loadTries >= 3 && (
            <>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">This is taking longer than usual. Check your connection, we keep trying.</p>
              <div className="mt-4 flex justify-center gap-3">
                <button type="button" onClick={() => setLoadTries(0)} className="h-10 cursor-pointer border-2 border-[var(--text-primary)] px-4 font-mono text-[12px] font-extrabold uppercase tracking-[0.1em] text-[var(--text-primary)]">Try now</button>
                <button type="button" onClick={signOut} className="h-10 cursor-pointer px-4 font-mono text-[12px] font-extrabold uppercase tracking-[0.1em] text-[var(--text-secondary)] underline">Sign out</button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }
  if (!needed && !done) return null;
  // One question at a time. The paper step only exists when the account can pick between several papers.
  const STEPS = [
    { id: "who", title: "What should we call you?", hint: "Your name and a unique username. Others see the username.", ok: displayName.trim().length >= 2 && name.state === "ok" },
    { id: "goal", title: "When is your GATE, and where are you now?", hint: "Your plan, your countdown and your tests follow from this.", ok: !!status },
    ...(multiBranch ? [{ id: "paper", title: "Which paper are you writing?", hint: "One account, one paper. You can change it one time later.", ok: branchOk }] : []),
    { id: "phone", title: "Where can we reach you?", hint: "Optional. A mobile number for result and mock alerts. Skip it if you like.", ok: phoneOk },
    { id: "face", title: "Pick a face for your profile.", hint: "A friendly one is already chosen. Change it or keep it.", ok: true },
  ];
  const cur = STEPS[Math.min(step, STEPS.length - 1)];
  const last = step >= STEPS.length - 1;
  const go = (d: number) => { setDir(d); setStep((n) => Math.max(0, Math.min(STEPS.length - 1, n + d))); };
  const next = () => { if (!cur.ok) return; if (last) void save(); else go(1); };

  return (
    <div className="fixed inset-0 z-[250] overflow-y-auto bg-[var(--background)]" role="dialog" aria-modal="true" aria-labelledby="onb-title">
      <div className="grid min-h-full lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#0e1a14] p-10 text-[#f0eee3] lg:flex">
          <span aria-hidden className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full border-[40px] border-[#0f6b4a]/40" />
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#4af5bf]">Set up your account</p>
          <div className="relative">
            <h2 className="text-5xl font-black leading-[1.02] tracking-tight">A minute now. <span className="text-[#4af5bf]">A plan for months.</span></h2>
            <ol className="mt-10 space-y-0 border-y border-[#f0eee3]/15">
              {STEPS.map((t, i) => (
                <li key={t.id} className={`flex items-center gap-4 border-b border-[#f0eee3]/10 py-3 last:border-b-0 ${i === step ? "" : "opacity-55"}`}>
                  <span className={`grid h-7 w-7 shrink-0 place-items-center font-mono text-[11px] font-extrabold ${i < step ? "bg-[#4af5bf] text-[#0e1a14]" : i === step ? "border-2 border-[#4af5bf] text-[#4af5bf]" : "border border-[#f0eee3]/40"}`}>{i < step ? "✓" : i + 1}</span>
                  <span className="text-sm font-bold">{["who", "goal", "paper", "phone", "face"].includes(t.id) ? { who: "Name and username", goal: "Exam year and status", paper: "Your paper", phone: "Mobile number", face: "Avatar" }[t.id] : t.id}</span>
                </li>
              ))}
            </ol>
          </div>
          <button onClick={signOut} className="relative flex w-fit cursor-pointer items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#f0eee3]/60 hover:text-[#f0eee3]"><LogOut className="h-3.5 w-3.5" /> Sign out, finish later</button>
        </aside>

        <main className="auth-main flex flex-col px-5 py-6 sm:px-12 sm:py-10">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div key="done" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }} className="mx-auto my-auto w-full max-w-xl py-6">
                <span className="grid h-16 w-16 place-items-center bg-[#0f6b4a] text-white"><PartyPopper className="h-8 w-8" /></span>
                <h2 className="mt-5 text-4xl font-black leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl">You&apos;re in, {displayName.split(" ")[0]}.</h2>
                <p className="mt-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--text-secondary)]">Your student ID</p>
                <p className="mt-1.5 inline-flex items-center gap-2 border-2 border-[var(--text-primary)] bg-[var(--surface)] px-4 py-2 font-num text-2xl font-extrabold tracking-wider text-[var(--text-primary)] shadow-[4px_4px_0_var(--text-primary)]"><IdCard className="h-5 w-5" /> {done}</p>
                <p className="mt-3 text-sm text-[var(--text-secondary)]">It is permanent and unique to your account. You will find it on your profile.</p>
                <div className="mt-6 border-2 border-[var(--text-primary)] bg-[var(--surface)] p-4">
                  <h3 className="text-sm font-extrabold text-[var(--text-primary)]">Connect Telegram (takes a minute)</h3>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">Link the bot for reminders and mock alerts, join our channel and group, and verify your mobile number.</p>
                  <div className="mt-3 max-h-[36vh] overflow-y-auto pr-1"><TelegramCard /></div>
                </div>
                <button onClick={() => setDone(null)} className="onb-cta mt-6 inline-flex h-12 w-full cursor-pointer items-center justify-center border-2 border-[var(--text-primary)] bg-[#0f6b4a] font-mono text-[12px] font-extrabold uppercase tracking-[0.12em] text-white shadow-[4px_4px_0_var(--text-primary)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">Go to my dashboard</button>
              </motion.div>
            ) : (
              <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mx-auto flex w-full max-w-xl flex-1 flex-col">
                <div role="progressbar" aria-label="Setup progress" aria-valuemin={0} aria-valuemax={STEPS.length} aria-valuenow={step + 1}>
                  <div className="flex gap-1.5">{STEPS.map((t, i) => <span key={t.id} className={`h-1.5 flex-1 transition-colors duration-300 ${i <= step ? "bg-[#0f6b4a] dark:bg-[#4af5bf]" : "bg-[var(--border)]"}`} />)}</div>
                  <p className="mt-2 font-mono text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[var(--text-secondary)]">Step {step + 1} of {STEPS.length}</p>
                </div>

                <div className="my-auto py-8">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div key={cur.id} initial={{ opacity: 0, x: 28 * dir }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 * dir }} transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}>
                      <h2 id="onb-title" className="text-4xl font-black leading-[1.04] tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">{cur.title}</h2>
                      <p className="mt-3 text-[15px] text-[var(--text-secondary)]">{cur.hint}</p>

                      <div className="mt-8 space-y-6" onKeyDown={(e) => { if (e.key === "Enter" && (e.target as HTMLElement).tagName === "INPUT") { e.preventDefault(); next(); } }}>
                        {cur.id === "who" && (<>
                          <div>
                            <label className={LABEL} htmlFor="onb-name">Your name</label>
                            <input id="onb-name" value={displayName} onChange={(e) => setDisplayName(e.target.value.slice(0, 60))} className="onb-field" placeholder="e.g. Aarav Sharma" autoFocus />
                          </div>
                          <div>
                            <label className={LABEL} htmlFor="onb-user">Username</label>
                            <div className="relative">
                              <span className="absolute left-0 top-1/2 -translate-y-1/2 text-xl text-[var(--text-muted)]">@</span>
                              <input id="onb-user" value={username} onChange={(e) => setUsername(normalizeUsername(e.target.value))} maxLength={20} autoCapitalize="none" autoCorrect="off" spellCheck={false}
                                className={`onb-field !pl-7 !pr-9 ${name.state === "bad" ? "!border-rose-500" : name.state === "ok" ? "!border-[#0f6b4a]" : ""}`} placeholder="username" />
                              <span className="absolute right-1 top-1/2 -translate-y-1/2">
                                {name.state === "checking" && <Loader2 className="h-5 w-5 animate-spin text-[var(--text-muted)]" />}
                                {name.state === "ok" && <CheckCircle2 className="h-5 w-5 text-[#0f6b4a]" />}
                                {name.state === "bad" && <XCircle className="h-5 w-5 text-rose-500" />}
                              </span>
                            </div>
                            <p aria-live="polite" className={`mt-2 text-xs font-medium ${name.state === "ok" ? "text-[#0f6b4a] dark:text-[#4af5bf]" : name.state === "bad" ? "text-rose-500" : "text-[var(--text-muted)]"}`}>
                              {name.state === "ok" ? `@${username} is yours` : name.state === "bad" ? name.reason : name.state === "checking" ? "Checking…" : "Lowercase letters, numbers and _ · 3–20 characters"}
                            </p>
                          </div>
                        </>)}
                        {cur.id === "goal" && (<>
                          <div>
                            <label className={LABEL}>Target GATE year</label>
                            <NumberStepper ariaLabel="Target GATE year" min={upcoming} max={upcoming + 5} value={year} onChange={setYear} />
                          </div>
                          <div>
                            <label className={LABEL}>I am a</label>
                            <div role="radiogroup" aria-label="I am a" className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                              {STATUSES.filter((x) => x.value).map((x) => (
                                <button key={x.value} type="button" role="radio" aria-checked={status === x.value} onClick={() => setStatus(x.value)}
                                  className={`cursor-pointer border-2 border-[var(--text-primary)] px-3.5 py-3 text-left text-sm font-bold transition-colors ${status === x.value ? "bg-[#0f6b4a] text-white shadow-[3px_3px_0_var(--text-primary)]" : "bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--surface-secondary)]"}`}>{x.label}</button>
                              ))}
                            </div>
                          </div>
                        </>)}
                        {cur.id === "paper" && (
                          <div>
                            <div role="radiogroup" aria-label="GATE paper" className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                              {branches.map((b) => (
                                <button key={b.code} type="button" role="radio" aria-checked={branch === b.code} onClick={() => setBranch(b.code)}
                                  className={`cursor-pointer border-2 border-[var(--text-primary)] px-3.5 py-3 text-left transition-colors ${branch === b.code ? "bg-[#0f6b4a] text-white shadow-[3px_3px_0_var(--text-primary)]" : "bg-[var(--surface)] hover:bg-[var(--surface-secondary)]"}`}>
                                  <span className="block text-sm font-extrabold">{b.short}</span>
                                  <span className="block text-[11px] opacity-75">Paper {b.paper}</span>
                                </button>
                              ))}
                            </div>
                            <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-xs text-[var(--text-secondary)]">
                              <input type="checkbox" checked={branchOk} onChange={(e) => setBranchOk(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#0f6b4a]" />
                              <span>I understand my account is for <strong>GATE {branches.find((b) => b.code === branch)?.paper}</strong>. I can change it <strong>one time only</strong> later (Profile → Exam branch); after that it is permanent.</span>
                            </label>
                          </div>
                        )}
                        {cur.id === "phone" && (
                          <div>
                            <label className={LABEL} htmlFor="onb-phone">Mobile number</label>
                            <div className="relative">
                              <span className="absolute left-0 top-1/2 -translate-y-1/2 text-xl font-semibold text-[var(--text-muted)]">+91</span>
                              <input id="onb-phone" type="tel" inputMode="numeric" autoComplete="tel-national" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                                className={`onb-field !pl-14 ${phone && !phoneOk ? "!border-rose-500" : ""}`} placeholder="10-digit number" autoFocus />
                            </div>
                            {phone && !phoneOk && <p className="mt-2 text-xs font-medium text-rose-500">Enter a valid 10-digit Indian mobile number, or leave it empty.</p>}
                            {phone && phoneOk && (
                              <label className="mt-3 flex cursor-pointer items-start gap-2.5 text-xs text-[var(--text-secondary)]">
                                <input type="checkbox" checked={optIn} onChange={(e) => setOptIn(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#0f6b4a]" />
                                <span>RENYXERA may contact me on this number (WhatsApp/SMS) about mocks, results and updates. I can turn this off any time. See the <a href="/privacy" target="_blank" className="underline">Privacy policy</a>.</span>
                              </label>
                            )}
                          </div>
                        )}
                        {cur.id === "face" && (avatarOpen ? <AvatarPicker value={avatar} onChange={setAvatar} /> : (
                          <div className="flex items-center gap-3 border-2 border-[var(--text-primary)] bg-[var(--surface)] p-3">
                            <span className="flex-1 text-sm text-[var(--text-secondary)]">A friendly avatar is already picked for you.</span>
                            <button type="button" onClick={() => setAvatarOpen(true)} className="pill-soft">Change avatar</button>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {error && <p role="alert" className="mb-3 border-2 border-rose-500/50 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-300">{error}</p>}

                <div className="flex items-center gap-3">
                  {step > 0 && <button type="button" onClick={() => go(-1)} className="onb-back inline-flex h-12 cursor-pointer items-center border-2 border-[var(--text-primary)] bg-[var(--surface)] px-5 font-mono text-[12px] font-extrabold uppercase tracking-[0.1em] text-[var(--text-primary)] hover:bg-[var(--surface-secondary)]">Back</button>}
                  <button type="button" onClick={next} disabled={!cur.ok || (last && !canSave)}
                    className="onb-cta inline-flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 border-2 border-[var(--text-primary)] bg-[#0f6b4a] font-mono text-[12px] font-extrabold uppercase tracking-[0.12em] text-white shadow-[4px_4px_0_var(--text-primary)] transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--text-primary)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none disabled:pointer-events-none disabled:opacity-45">
                    {saving && <Loader2 className="h-4 w-4 animate-spin" />}{last ? "Finish setup" : cur.id === "phone" && !phone ? "Skip for now" : "Continue"} <span aria-hidden>→</span>
                  </button>
                </div>
                <button onClick={signOut} className="mt-4 inline-flex w-fit cursor-pointer items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] lg:hidden"><LogOut className="h-3.5 w-3.5" /> Sign out and finish later</button>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
