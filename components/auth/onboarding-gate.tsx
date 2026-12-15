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

  // Only once migration 0007 exists (the column is present) and the account isn't set up.
  const needed = !!user && !!profile && "onboarded_at" in profile && !profile.onboarded_at;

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
  const multiBranch = branches.length > 1;
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null); // student id once finished
  // The "profile is loading" hold never lasts more than 6 s, so a slow or failed profile load can't trap a new account.
  const [holdExpired, setHoldExpired] = useState(false);
  useEffect(() => { const t = setTimeout(() => setHoldExpired(true), 6000); return () => clearTimeout(t); }, []);
  const [name, setName] = useState<{ state: "idle" | "checking" | "ok" | "bad"; reason?: string }>({ state: "idle" });

  useEffect(() => {
    if (!needed || !profile) return;
    setDisplayName((d) => d || profile.display_name || user?.email?.split("@")[0]?.replace(/[._\d]+/g, " ").trim() || "");
    setUsername((u) => u || (profile.username ?? ""));
    if (profile.target_year && profile.target_year >= upcoming) setYear(profile.target_year);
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
        if (e?.name !== "AbortError") setName({ state: "bad", reason: "Couldn't check right now — try again." });
      }
    }, 400);
    return () => { clearTimeout(t); ctrl.abort(); };
  }, [username, profile?.username]);

  // A brand-new account whose profile is still loading: hold the onboarding backdrop now,
  // so the dashboard doesn't flash in between sign-up and this card.
  const freshAccount = !holdExpired && !!user && !profile && !!user.created_at && Date.now() - Date.parse(user.created_at) < 15 * 60_000;
  if (freshAccount) {
    return (
      <div className="fixed inset-0 z-[250] grid place-items-center bg-slate-950/60 backdrop-blur-xl" aria-busy="true">
        <Loader2 className="w-6 h-6 animate-spin text-white/80" />
      </div>
    );
  }
  if (!needed && !done) return null;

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
      onboarded_at: new Date().toISOString(),
      // Only sent when entered, so onboarding never depends on the phone columns' grant.
      ...(phone ? { phone: `+91${phone}`, contact_opt_in: optIn } : {}),
    };
    const { data, error } = await supabase.from("profiles").update(updates).eq("id", user.id).select("*").single();
    setSaving(false);
    if (error) {
      if ((error as any).code === "23505" || /duplicate|unique/i.test(error.message)) {
        setName({ state: "bad", reason: "That username was just taken." });
        return setError("That username was just taken — pick another.");
      }
      return setError("Couldn't save your details. Please try again.");
    }
    // Branch: set through set_initial_branch (target_branch is not client-writable after 0026).
    const br = await setAccountBranch(supabase, "initial", branch, user.id);
    if (!br.ok) return setError(br.message);
    setDone((data as Profile)?.student_id || profile.student_id || "—");
    setProfile({ ...profile, ...(data as Profile), target_branch: branch });
    if (branch !== getCurrentBranch()) setTimeout(() => applyAccountBranch(user.id, branch), 2500); // after the welcome card
  };

  const signOut = async () => {
    if (!(await confirmDialog({ title: "Sign out?", message: "You'll need to sign in again to sync your progress. Your account setup will wait for you — you'll finish it next time.", confirmLabel: "Sign out", cancelLabel: "Stay signed in", tone: "warning", icon: "leave" }))) return;
    sessionStorage.setItem(SIGNED_OUT_FLAG, "1");
    const { createClient } = await import("@/lib/supabase/client");
    await createClient().auth.signOut().catch(() => {});
  };

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-[#0e1a14]/85 overflow-y-auto" role="dialog" aria-modal="true" aria-labelledby="onb-title">
      <motion.div initial={{ opacity: 0, y: 24, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 28 }}
        className="w-full max-w-lg border-2 border-[var(--text-primary)] bg-[var(--surface)] p-6 shadow-[8px_8px_0_var(--text-primary)] sm:p-8 my-auto">
        <AnimatePresence mode="wait">
          {done ? (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-2">
              <motion.div initial={{ rotate: -20, scale: 0.5 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 14 }}
                className="w-16 h-16 mx-auto bg-[#0f6b4a] text-white flex items-center justify-center">
                <PartyPopper className="w-8 h-8" />
              </motion.div>
              <h2 className="mt-4 text-xl font-extrabold text-[var(--text-primary)]">You&apos;re all set, {displayName.split(" ")[0]}!</h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">Your student ID</p>
              <p className="mt-1 inline-flex items-center gap-2 px-4 py-2 rounded-none bg-[#0f6b4a]/10 text-[#0f6b4a] dark:text-[#4af5bf] text-lg font-extrabold font-num tracking-wider"><IdCard className="w-5 h-5" /> {done}</p>
              <p className="mt-2 text-xs text-[var(--text-muted)]">It&apos;s permanent and unique to your account — you&apos;ll find it on your profile.</p>
              <div className="mt-5 text-left rounded-none border border-[var(--border)] bg-[var(--surface)]/70 p-3 sm:p-4">
                <h3 className="text-sm font-extrabold text-[var(--text-primary)]">Connect Telegram (takes a minute)</h3>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">Link the bot for reminders and mock alerts, join our channel and group, and verify your mobile number.</p>
                <div className="mt-3 max-h-[42vh] overflow-y-auto pr-1"><TelegramCard /></div>
              </div>
              <button onClick={() => setDone(null)} className="mt-6 w-full h-11 btn-main rounded-none font-semibold cursor-pointer">Continue to my dashboard</button>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 bg-[#0f6b4a] text-white flex items-center justify-center"><Sparkles className="w-5 h-5" /></span>
                <div>
                  <h2 id="onb-title" className="text-2xl font-black tracking-tight text-[var(--text-primary)] leading-tight">Finish setting up your account</h2>
                  <p className="text-xs text-[var(--text-secondary)]">Just the essentials — takes 30 seconds.</p>
                </div>
              </div>

              {(() => {
                const steps = [displayName.trim().length >= 2, name.state === "ok", !!status, phoneOk && (!multiBranch || branchOk)];
                const n = steps.filter(Boolean).length;
                return (
                  <div className="mt-5" role="progressbar" aria-label="Setup progress" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={n}>
                    <div className="flex gap-1.5">{steps.map((ok, i) => <span key={i} className={`h-1.5 flex-1 transition-colors ${ok ? "bg-[#0f6b4a] dark:bg-[#4af5bf]" : "bg-[var(--border)]"}`} />)}</div>
                    <p className="mt-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">{n === steps.length ? "All set. Press Continue." : `${n} of ${steps.length} done`}</p>
                  </div>
                );
              })()}

              <div className="mt-6 space-y-4">
                <div>
                  <label className={LABEL} htmlFor="onb-name">Your name</label>
                  <input id="onb-name" value={displayName} onChange={(e) => setDisplayName(e.target.value.slice(0, 60))} className={INPUT} placeholder="e.g. Aarav Sharma" aria-label="e.g. Aarav Sharma" autoFocus />
                </div>
                <div>
                  <label className={LABEL} htmlFor="onb-user">Username <span className="font-normal text-[var(--text-muted)]">— unique, how others see you</span></label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-[var(--text-muted)]">@</span>
                    <input id="onb-user" value={username} onChange={(e) => setUsername(normalizeUsername(e.target.value))} maxLength={20} autoCapitalize="none" autoCorrect="off" spellCheck={false}
                      className={`${INPUT} pl-8 pr-9 ${name.state === "bad" ? "border-rose-500/60" : name.state === "ok" ? "border-emerald-500/60" : ""}`} placeholder="username" aria-label="username" />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2">
                      {name.state === "checking" && <Loader2 className="w-4 h-4 animate-spin text-[var(--text-muted)]" />}
                      {name.state === "ok" && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                      {name.state === "bad" && <XCircle className="w-4 h-4 text-rose-500" />}
                    </span>
                  </div>
                  <p aria-live="polite" className={`mt-1.5 text-[11px] font-medium ${name.state === "ok" ? "text-emerald-600 dark:text-emerald-400" : name.state === "bad" ? "text-rose-500" : "text-[var(--text-muted)]"}`}>
                    {name.state === "ok" ? `@${username} is yours` : name.state === "bad" ? name.reason : name.state === "checking" ? "Checking…" : "Lowercase letters, numbers and _ · 3–20 characters"}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={LABEL}>Target GATE year</label>
                    <NumberStepper ariaLabel="Target GATE year" min={upcoming} max={upcoming + 5} value={year} onChange={setYear} />
                  </div>
                  <div>
                    <label className={LABEL}>I am a</label>
                    <CustomDropdown value={status} onChange={setStatus} options={STATUSES} className="w-full text-sm font-medium" />
                  </div>
                </div>
                <div>
                  <label className={LABEL} htmlFor="onb-phone">Mobile number <span className="font-normal text-[var(--text-muted)]">— optional</span></label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-[var(--text-muted)]">+91</span>
                    <input id="onb-phone" type="tel" inputMode="numeric" autoComplete="tel-national" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                      className={`${INPUT} pl-12 ${phone && !phoneOk ? "border-rose-500/60" : ""}`} placeholder="10-digit mobile number" aria-label="10-digit mobile number" />
                  </div>
                  {phone && !phoneOk && <p className="mt-1.5 text-[11px] font-medium text-rose-500">Enter a valid 10-digit Indian mobile number, or leave it empty.</p>}
                  {phone && phoneOk && (
                    <label className="mt-2 flex items-start gap-2 text-[11px] text-[var(--text-secondary)] cursor-pointer">
                      <input type="checkbox" checked={optIn} onChange={(e) => setOptIn(e.target.checked)} className="mt-0.5 accent-[#0f6b4a]" />
                      <span>RENYXERA may contact me on this number (WhatsApp/SMS) about mocks, results and updates. I can turn this off any time. See the <a href="/privacy" target="_blank" className="underline">Privacy policy</a>.</span>
                    </label>
                  )}
                </div>
                {multiBranch ? (
                  <div>
                    <p className="text-xs font-semibold text-[var(--text-secondary)] mb-2">Your GATE paper</p>
                    <div role="radiogroup" aria-label="GATE paper" className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {branches.map((b) => (
                        <button key={b.code} type="button" role="radio" aria-checked={branch === b.code} onClick={() => setBranch(b.code)}
                          className={`text-left rounded-none border px-3 py-2.5 transition-colors cursor-pointer ${branch === b.code ? "border-[#0f6b4a] bg-[#0f6b4a]/10" : "border-[var(--border-subtle)] hover:border-[#0f6b4a]/60"}`}>
                          <span className="block text-sm font-bold text-[var(--text-primary)]">{b.short}</span>
                          <span className="block text-[11px] text-[var(--text-muted)]">Paper {b.paper}</span>
                        </button>
                      ))}
                    </div>
                    <label className="mt-2 flex items-start gap-2 text-[11px] text-[var(--text-secondary)] cursor-pointer">
                      <input type="checkbox" checked={branchOk} onChange={(e) => setBranchOk(e.target.checked)} className="mt-0.5 accent-[#0f6b4a]" />
                      <span>I understand my account is for <strong>GATE {branches.find((b) => b.code === branch)?.paper}</strong>. I can change it <strong>one time only</strong> later (Profile → Exam branch); after that it is permanent.</span>
                    </label>
                  </div>
                ) : (
                  <p className="text-[11px] text-[var(--text-muted)]">Branch: <strong className="text-[var(--text-secondary)]">Computer Science &amp; IT</strong> (more branches coming soon). You can add college, goals and more later in your profile.</p>
                )}
                {/* Extras last: the avatar is pre-picked; the full picker opens only on request. */}
                <div>
                  <label className={LABEL}>Your avatar</label>
                  {avatarOpen ? <AvatarPicker value={avatar} onChange={setAvatar} /> : (
                    <div className="flex items-center gap-3 rounded-none border border-[var(--border)] p-2.5">
                      <span className="text-sm text-[var(--text-secondary)] flex-1">A friendly avatar is already picked for you.</span>
                      <button type="button" onClick={() => setAvatarOpen(true)} className="pill-soft">Change avatar</button>
                    </div>
                  )}
                </div>
              </div>

              {error && <p role="alert" className="mt-4 text-xs font-semibold text-rose-500 bg-rose-500/10 border border-rose-500/20 rounded-none px-3 py-2">{error}</p>}

              <button onClick={save} disabled={!canSave} className="mt-6 w-full h-11 inline-flex items-center justify-center gap-2 btn-main rounded-none font-semibold disabled:opacity-50 cursor-pointer">
                {saving && <Loader2 className="w-4 h-4 animate-spin" />} Continue
              </button>
              <button onClick={signOut} className="mt-3 w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer">
                <LogOut className="w-3.5 h-3.5" /> Sign out and finish later
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
