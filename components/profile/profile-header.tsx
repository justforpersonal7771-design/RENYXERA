"use client";

import { ProCrown } from "@/components/brand/pro-crown";
import { useEntitlements } from "@/lib/billing/use-entitlements";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Leaf as Sparkles, Mail, GraduationCap, Trophy, Clock, LogOut, Loader2, CalendarDays, MapPin, AtSign, IdCard, Crown, Phone, ChevronsDown, ChevronsUp } from "lucide-react";

/**
 * Compact, horizontal profile header: exactly as tall as the avatar, pinned above the
 * profile sections. Gradient glass with drifting glows, the avatar in a rotating brand
 * ring, a gliding shine on the name, staggered goal chips and a profile-completeness ring.
 */
export function ProfileHeader({
  name, username, email, bio, tier, avatarUri, targetYear, branchLabel, targetRank, dailyHours, location,
  daysLeft, completeness, signingOut, onSignOut, studentId, phone,
}: {
  name: string; username: string; email: string | null | undefined; bio?: string; tier: string; avatarUri: string;
  targetYear: string; branchLabel: string; targetRank: string; dailyHours: string; location?: string;
  daysLeft: number | null; completeness: number; signingOut: boolean; onSignOut: () => void; studentId?: string | null; phone?: string | null;
}) {
  const reduce = useReducedMotion();
  const chips = [
    { icon: CalendarDays, text: daysLeft != null && daysLeft >= 0 ? `GATE ${targetYear} · ${daysLeft} days left` : `GATE ${targetYear}` },
    { icon: GraduationCap, text: branchLabel },
    ...(targetRank ? [{ icon: Trophy, text: `Target AIR ${targetRank}` }] : []),
    { icon: Clock, text: `${dailyHours || 0}h a day` },
    ...(location ? [{ icon: MapPin, text: location }] : []),
  ];
  const live = useEntitlements().tier;
  const paidTier = live !== "free" ? live : null;
  const R = 22, C = 2 * Math.PI * R;
  // A one-line version of the header for people who want the sections higher up; the choice is remembered on this device.
  const [compact, setCompact] = useState(false);
  useEffect(() => { try { setCompact(localStorage.getItem("profile_header_compact") === "1"); } catch { /* private mode */ } }, []);
  const flip = () => setCompact((v) => { try { localStorage.setItem("profile_header_compact", v ? "0" : "1"); } catch { /* private mode */ } return !v; });
  if (compact) return (
    <header className="relative flex items-center gap-3 overflow-hidden rounded-none bg-[#0f6b4a] px-3 py-2 text-[#f0eee3]">
      <div className={`hero-avatar relative h-9 w-9 shrink-0 ${paidTier ? `tier-${paidTier}` : "tier-free"}`}>
        <div className="h-full w-full overflow-hidden rounded-none bg-white/15">{/* eslint-disable-next-line @next/next/no-img-element -- data: URI */}<img src={avatarUri} alt="Your avatar" className="h-full w-full" width={36} height={36} /></div>
      </div>
      <h1 className="min-w-0 truncate text-base font-extrabold">{name}</h1>
      <span className={`shrink-0 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-black tracking-normal ${paidTier === "pro" ? "bg-gradient-to-b from-amber-200 to-amber-400 text-amber-950 shadow" : paidTier === "plus" ? "bg-gradient-to-b from-slate-100 to-slate-300 text-slate-900 shadow" : "bg-[#04170f] text-[#4af5bf] border border-[#4af5bf]"}`}>{paidTier ? <Crown className="h-3 w-3" /> : <Sparkles className="h-3 w-3" />} <span className="uppercase">{paidTier === "pro" ? "Topper" : paidTier === "plus" ? "Rank" : "Start"}</span></span>
      <span className="ph-sub hidden truncate text-xs font-semibold text-white/85 sm:inline">{daysLeft != null && daysLeft >= 0 ? `GATE ${targetYear} · ${daysLeft} days left` : `GATE ${targetYear}`}</span>
      <span className="flex-1" />
      <span className="hidden shrink-0 items-center gap-2 sm:flex" title="Profile complete">
        <svg width="28" height="28" viewBox="0 0 56 56" className="-rotate-90" aria-hidden="true"><circle cx="28" cy="28" r={R} fill="none" stroke="rgba(240,238,227,.28)" strokeWidth="6" /><circle cx="28" cy="28" r={R} fill="none" stroke="#4af5bf" strokeWidth="6" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - completeness / 100)} /></svg>
        <span className="text-xs font-bold leading-tight"><span className="font-num text-sm font-extrabold">{completeness}%</span> complete</span>
      </span>
      <button type="button" onClick={flip} aria-label="Show the full profile card" title="Show the full card" className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-none bg-[#f0eee3] text-[#0e1a14] border-2 border-[#0e1a14] hover:bg-[#4af5bf]"><ChevronsDown className="h-4 w-4" /></button>
      <button type="button" onClick={onSignOut} disabled={signingOut} aria-label="Sign out" className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-none border-2 border-[#0e1a14] bg-[#f0eee3] text-[#0e1a14] hover:bg-[#4af5bf] disabled:opacity-50">{signingOut ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogOut className="h-4 w-4" />}</button>
    </header>
  );

  return (
    <motion.header initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}
      className="relative overflow-hidden rounded-3xl p-4 sm:p-5 grad-brand text-white shadow-[0_18px_50px_-20px_rgba(14,26,20,0.6)]">
      <motion.div aria-hidden="true" className="pointer-events-none absolute -top-20 right-24 w-56 h-56 rounded-full bg-cyan-300/25 blur-3xl"
        animate={reduce ? undefined : { x: [0, -40, 0], y: [0, 16, 0] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div aria-hidden="true" className="pointer-events-none absolute -bottom-24 left-1/3 w-64 h-64 rounded-full bg-[#0f6b4a]/20 blur-3xl"
        animate={reduce ? undefined : { x: [0, 40, 0] }} transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }} />

      <div className="relative flex items-center gap-4">
        <div className={`hero-avatar group/av relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 ${paidTier ? `tier-${paidTier}` : "tier-free"}`}>
          <span className="hero-avatar-ring" aria-hidden="true" />
          <div className="relative w-full h-full rounded-none overflow-hidden bg-white/15 backdrop-blur-md shadow-xl transition-transform duration-300 group-hover/av:scale-[1.05]">
            {/* eslint-disable-next-line @next/next/no-img-element -- data: URI */}
            <img src={avatarUri} alt="Your avatar" className="w-full h-full" width={96} height={96} />
            <span className="avatar-sheen hero-avatar-sheen" aria-hidden="true" />
          </div>
          {paidTier && <ProCrown metal={paidTier === "pro" ? "gold" : "silver"} className="is-hero" />}
        </div>

        {/* Left: big name, bio, goal chips */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 min-w-0">
            <h1 className="shine-text min-w-0 max-sm:basis-full max-sm:line-clamp-2 max-sm:break-words text-xl sm:text-3xl xl:text-[2.1rem] font-extrabold tracking-tight leading-tight sm:truncate">{name}</h1>
            <span className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-black tracking-normal ${paidTier === "pro" ? "bg-gradient-to-b from-amber-200 to-amber-400 text-amber-950 shadow" : paidTier === "plus" ? "bg-gradient-to-b from-slate-100 to-slate-300 text-slate-900 shadow" : "bg-[#04170f] text-[#4af5bf] border border-[#4af5bf]"}`}>
              {paidTier ? <Crown className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />} <span className="uppercase">{paidTier === "pro" ? "Topper" : paidTier === "plus" ? "Rank" : "Start"}</span>
            </span>
          </div>
          {/* On small screens the identity block below is hidden — keep the handle here. */}
          {username && <p className="ph-sub lg:hidden text-xs font-semibold text-white/80 truncate">@{username}</p>}
          <p className="ph-sub sm:hidden mt-1 text-xs font-semibold text-white/90">{daysLeft != null && daysLeft >= 0 ? `GATE ${targetYear}, ${daysLeft} days left` : `GATE ${targetYear}`}<span className="block truncate ph-sub text-white/75">{branchLabel}</span></p>
          {bio && <p className="ph-sub hidden md:block mt-0.5 text-[13px] text-white/80 truncate italic">&ldquo;{bio}&rdquo;</p>}
          <div className="hidden sm:flex mt-2.5 gap-1.5 overflow-hidden flex-wrap max-h-[26px]">
            {chips.map((c, i) => (
              <motion.span key={c.text} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.06 }} whileHover={{ y: -2 }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 border border-white/15 backdrop-blur text-[11px] font-bold whitespace-nowrap transition-colors">
                <c.icon className="w-3.5 h-3.5" /> {c.text}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Right: identity block — username, email, student ID */}
        <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
          className="hidden lg:flex flex-col gap-1.5 shrink-0 min-w-0 max-w-[340px] rounded-2xl bg-[var(--surface)] px-4 py-3 text-[var(--text-primary)] shadow-sm">
          {username && (
            <p className="flex items-center gap-2 text-sm min-w-0"><AtSign className="w-4 h-4 shrink-0 text-[var(--tint-lilac-ink)]" /><span className="font-semibold truncate">{username}</span></p>
          )}
          <p className="flex items-center gap-2 text-sm min-w-0"><Mail className="w-4 h-4 shrink-0 text-[var(--tint-lilac-ink)]" /><span className="truncate">{email}</span></p>
          {phone && <p className="flex items-center gap-2 text-sm min-w-0"><Phone className="w-4 h-4 shrink-0 text-[var(--tint-lilac-ink)]" /><span className="truncate font-num">{phone.replace(/^\+91(\d{5})(\d{5})$/, "+91 $1 $2")}</span></p>}
          {studentId && (
            <p className="flex items-center gap-2 text-sm min-w-0" title="Your permanent student ID">
              <IdCard className="w-4 h-4 shrink-0 text-[var(--tint-lilac-ink)]" />
              <span className="font-mono font-semibold tracking-wide truncate select-all">{studentId}</span>
            </p>
          )}
        </motion.div>

        {/* Profile completeness */}
        <div className="hero-meter hidden md:flex items-center gap-2.5 shrink-0" title="Fill in your details to personalise your plan">
          <svg width="56" height="56" viewBox="0 0 56 56" className="-rotate-90" aria-hidden="true">
            <circle cx="28" cy="28" r={R} fill="none" stroke="rgba(240,238,227,.28)" strokeWidth="5" />
            <motion.circle cx="28" cy="28" r={R} fill="none" stroke="#4af5bf" strokeWidth="5" strokeLinecap="round" strokeDasharray={C}
              initial={{ strokeDashoffset: C }} animate={{ strokeDashoffset: C * (1 - completeness / 100) }} transition={{ duration: 1, ease: "easeOut" }} />
          </svg>
          <div className="leading-tight">
            <p className="text-lg font-extrabold font-num text-[#f0eee3]">{completeness}%</p>
            <p className="text-xs font-bold tracking-normal text-[#f0eee3]">Profile complete</p>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-2 self-start sm:flex-row sm:self-center">
        <button type="button" onClick={flip} aria-label="Shrink the profile card to one line" title="Shrink to one line" className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-none bg-[#f0eee3] text-[#0e1a14] border-2 border-[#0e1a14] hover:bg-[#4af5bf]"><ChevronsUp className="h-4 w-4" /></button>
        <motion.button whileTap={{ scale: 0.95 }} onClick={onSignOut} disabled={signingOut} aria-label="Sign out"
          className="group/so shrink-0 inline-flex h-9 items-center justify-center gap-1.5 px-2.5 sm:px-4 py-2 rounded-xl text-xs font-bold bg-white/15 hover:bg-white/25 border border-white/15 backdrop-blur transition-colors disabled:opacity-50 cursor-pointer">
          {signingOut ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <LogOut className="w-3.5 h-3.5 transition-transform group-hover/so:translate-x-0.5" />}
          <span className="hidden sm:inline">Sign out</span>
        </motion.button>
        </div>
      </div>
      <div className="relative mt-3 md:hidden" title="Fill in your details to personalise your plan">
        <div className="ph-sub flex items-center justify-between text-[11px] font-bold text-white/85"><span>Profile complete</span><span className="font-num">{completeness}%</span></div>
        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/20"><div className="h-full rounded-full bg-white" style={{ width: `${completeness}%` }} /></div>
      </div>
    </motion.header>
  );
}
