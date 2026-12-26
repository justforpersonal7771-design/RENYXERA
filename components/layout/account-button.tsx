"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Download, LogIn, IdCard, Palette, Smile, Target, SlidersHorizontal, ShieldCheck, Laptop, HardDrive, LogOut, ChevronRight, Crown, Send, Swords } from "lucide-react";
import { ProCrown } from "@/components/brand/pro-crown";
import { useEntitlements } from "@/lib/billing/use-entitlements";
import { shopItem } from "@/lib/coins/shop";
import { useAuthStore } from "@/store/use-auth-store";
import { useAuthModalStore } from "@/store/use-auth-modal-store";
import { generateAvatarDataUri, useAvatarStyles } from "@/lib/avatar/generate-avatar";
import { isAvatarStyleId } from "@/lib/avatar/dicebear-styles";
import { SIGNED_OUT_FLAG } from "@/lib/utils";
import { confirmDialog } from "@/components/ui/confirm-dialog";
import { openUpgrade } from "@/store/use-upgrade-modal-store";
import { hasJoinedChannel, useTelegramState } from "@/components/growth/use-telegram-state";
import { isIosSafariBrowser, runInstall, useInstallEvent } from "@/lib/growth/install";
import { SocialDot } from "@/components/friends/social-dot";
import { useStaffRole } from "@/components/admin/use-staff";

const ITEMS = [
  { id: "personal", label: "Personal info", icon: IdCard, tint: "from-[#0f6b4a] to-[#067f58]" },
  { id: "avatar", label: "Avatar studio", icon: Smile, tint: "from-[#0f6b4a] to-rose-600" },
  { id: "design", label: "Design studio", icon: Palette, tint: "from-[#0f6b4a] to-[#067f58]" },
  { id: "goals", label: "Exam goals", icon: Target, tint: "from-cyan-500 to-sky-600" },
  { id: "preferences", label: "Preferences", icon: SlidersHorizontal, tint: "from-[#0f6b4a] to-[#067f58]" },
  { id: "security", label: "Account & security", icon: ShieldCheck, tint: "from-emerald-500 to-teal-600" },
  { id: "billing", label: "Plan & payments", icon: Crown, tint: "from-amber-400 to-yellow-600" },
  { id: "telegram", label: "Telegram", icon: Send, tint: "from-sky-400 to-sky-600" },
  { id: "devices", label: "Devices", icon: Laptop, tint: "from-sky-500 to-blue-600" },
  { id: "data", label: "Data & storage", icon: HardDrive, tint: "from-amber-500 to-orange-600" },
];

/**
 * Topbar account entry. Signed out: "Sign In" (opens the auth modal in place).
 * Signed in: the avatar (brand ring, sheen, synced dot — .avatar-fx) with a quick-access
 * menu on hover/click/focus: mini profile card, every profile section as an icon row
 * (smooth zoom-and-slide on hover, a highlight gliding between rows), and
 * Sign out. Portaled so the navbar's rounded cluster can't clip it.
 */

/** The avatar frame bought in the coin shop (none until one is worn). Refreshes when the shop changes it. */
function useFrame(signedIn: boolean) {
  const [ring, setRing] = useState<string | null>(null);
  useEffect(() => {
    if (!signedIn) return;
    const load = () => void fetch("/api/coins/shop", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).then((j: { equipped?: string | null } | null) => setRing(j?.equipped ? shopItem(j.equipped)?.ring ?? null : null)).catch(() => {});
    load();
    window.addEventListener("renyxera:frame", load);
    return () => window.removeEventListener("renyxera:frame", load);
  }, [signedIn]);
  return ring;
}

export function AccountButton() {
  const styleProfile = useAuthStore((st) => st.profile);
  useAvatarStyles([styleProfile && isAvatarStyleId(styleProfile.avatar_style) ? styleProfile.avatar_style : "adventurer"]);
  const user = useAuthStore((s) => s.user);
  const profile = useAuthStore((s) => s.profile);
  const frame = useFrame(!!user);
  const loading = useAuthStore((s) => s.loading);
  const openAuthModal = useAuthModalStore((s) => s.open);
  const pathname = usePathname();

  const btnRef = useRef<HTMLAnchorElement>(null);
  const staff = useStaffRole();
  const [open, setOpen] = useState(false);
  const { tier } = useEntitlements();
  const pro = tier === "pro", plus = tier === "plus";
  const [pos, setPos] = useState<{ top: number; right: number } | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const tg = useTelegramState();
  const installEv = useInstallEvent();
  const [iosInstall, setIosInstall] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- platform is known only in the browser
  useEffect(() => { setIosInstall(isIosSafariBrowser()); }, []);
  const install = async () => {
    setOpen(false);
    if (installEv) await runInstall(installEv);
    else await confirmDialog({ title: "Add RENYXERA to your Home Screen", message: "In Safari, tap the Share button, then Add to Home Screen. It opens full screen like an app.", confirmLabel: "Got it", cancelLabel: "Close", icon: "question" });
  };
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // A click pins the menu open: hover-leave no longer closes it (outside click, Esc or another click does).
  const pinned = useRef(false);

  const place = useCallback(() => {
    const r = btnRef.current?.getBoundingClientRect();
    if (r) setPos({ top: r.bottom + 10, right: Math.max(8, window.innerWidth - r.right - 4) });
  }, []);
  const show = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    place();
    setOpen(true);
  }, [place]);
  const hideSoon = useCallback(() => {
    if (pinned.current) return;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => { setOpen(false); setHover(null); }, 180);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { pinned.current = false; setOpen(false); } };
    const onResize = () => place();
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("resize", onResize); };
  }, [open, place]);
  useEffect(() => { pinned.current = false; setOpen(false); }, [pathname]);
  useEffect(() => { if (!open) pinned.current = false; }, [open]);
  // Tapping anywhere outside the avatar or its menu closes the menu (touch has no mouseleave).
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node | null;
      if (btnRef.current?.contains(t) || (t instanceof Element && t.closest("[data-account-menu]"))) return;
      pinned.current = false;
      setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  if (loading) return <div className="w-8 h-8 rounded-lg bg-[var(--surface-secondary)] animate-pulse" aria-hidden="true" />;

  if (!user) {
    return (
      <button type="button" onClick={() => openAuthModal("login")} aria-label="Sign In"
        className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)] transition-colors">
        <LogIn className="w-4 h-4" />
        <span className="hidden sm:inline lg:hidden 2xl:inline">Sign in</span>
      </button>
    );
  }

  const style = profile && isAvatarStyleId(profile.avatar_style) ? profile.avatar_style : "adventurer";
  const seed = profile?.avatar_seed || user.id;
  const avatarUri = generateAvatarDataUri(style, seed, { size: 96 });
  const name = profile?.display_name?.trim() || user.email?.split("@")[0] || "You";

  const goSection = (id: string) => (e: React.MouseEvent) => {
    setOpen(false);
    // Already on /profile: a hash change switches the section (the page listens for it).
    if (pathname === "/profile") { e.preventDefault(); window.location.hash = id; }
    else { try { sessionStorage.setItem("profile:section", id); } catch { /* ignore */ } }
  };
  const signOut = async () => {
    setOpen(false);
    if (!(await confirmDialog({ title: "Sign out?", message: "You'll need to sign in again to sync your progress. Anything saved on this device stays here.", confirmLabel: "Sign out", cancelLabel: "Stay signed in", tone: "warning", icon: "leave" }))) return;
    sessionStorage.setItem(SIGNED_OUT_FLAG, "1");
    const { createClient } = await import("@/lib/supabase/client");
    await createClient().auth.signOut().catch(() => {});
  };

  return (
    <>
      <Link ref={btnRef} href="/profile" aria-label={`${name}${pro ? " (Topper)" : plus ? " (Rank)" : ""}, profile and quick access`} aria-haspopup="menu" aria-expanded={open}
        onMouseEnter={show} onMouseLeave={hideSoon} onFocus={show} onBlur={hideSoon}
        onClick={(e) => { e.preventDefault(); if (open && pinned.current) { pinned.current = false; setOpen(false); } else { pinned.current = true; show(); } }}
        className={`avatar-fx group relative flex items-center rounded-none outline-none shrink-0 ${pro ? "is-pro" : plus ? "is-plus" : ""}`}>
        <span className="relative block w-11 h-11">
          {frame ? <span aria-hidden="true" className="absolute -inset-[3px] rounded-none" style={{ background: frame }} /> : <span className="avatar-ring" aria-hidden="true" />}
          <span className="avatar-sq relative block w-11 h-11 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element -- data: URI */}
            <img src={avatarUri} alt="Your avatar" className="w-full h-full" width={80} height={80} />
            <span className="avatar-sheen" aria-hidden="true" />
          </span>
          {(pro || plus) && <ProCrown metal={pro ? "gold" : "silver"} />}
        </span>
      </Link>

      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {open && pos && (
            <motion.div data-account-menu role="menu" aria-label="Profile quick access" data-scroll onMouseEnter={show} onMouseLeave={hideSoon}
              initial={{ opacity: 0, y: -8, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 460, damping: 32 }}
              style={{ position: "fixed", top: pos.top, right: pos.right, transformOrigin: "top right" }}
              className="nav-cluster no-scrollbar z-[450] max-h-[calc(100dvh-5.5rem)] w-72 overflow-y-auto overscroll-contain rounded-none border border-[var(--text-primary)] bg-[var(--surface)] p-2 shadow-[6px_6px_0_var(--text-primary)]">
              {/* Mini profile */}
              <Link href="/profile" onClick={goSection("personal")} className="group relative flex items-center gap-3 rounded-none p-2.5 mb-1 overflow-hidden">
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-[var(--border)]" />
                <span className="relative w-11 h-11 overflow-hidden border border-[var(--text-primary)] bg-[var(--surface-secondary)] shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element -- data: URI */}
                  <img src={avatarUri} alt="" className="w-full h-full" width={64} height={64} />
                </span>
                <span className="relative min-w-0 flex-1">
                  <span className="flex items-center gap-1.5"><span className="block min-w-0 truncate text-sm font-bold text-[var(--text-primary)]">{name}</span>{(pro || plus) && <span className={`pro-badge shrink-0 ${plus ? "is-silver" : ""}`}>{pro ? "TOPPER" : "RANK"}</span>}</span>
                  <span className="block text-[11px] text-[var(--text-muted)] truncate">{profile?.username ? `@${profile.username}` : user.email}</span>
                  {profile?.student_id && <span className="mt-0.5 inline-block font-mono text-[10px] font-semibold text-[var(--rx-acc,#0f6b4a)]">{profile.student_id}</span>}
                </span>
              </Link>

              <div className="no-scrollbar relative max-h-[min(46vh,20rem)] overflow-y-auto overscroll-contain" onMouseLeave={() => setHover(null)}>
                {ITEMS.map((it, i) => (
                  <motion.div key={it.id} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.02 * i }}>
                    <Link href={`/profile#${it.id}`} role="menuitem" onClick={goSection(it.id)} onMouseEnter={() => setHover(it.id)} onFocus={() => setHover(it.id)}
                      className="group relative flex items-center gap-3 rounded-none px-2.5 py-2 outline-none">
                      {hover === it.id && <motion.span layoutId="acct-menu-hover" transition={{ type: "spring", stiffness: 500, damping: 36 }} className="absolute inset-0 rounded-none bg-[var(--surface-secondary)]" />}
                      <motion.span animate={hover === it.id ? { scale: 1.12, x: 3 } : { scale: 1, x: 0 }} transition={{ type: "spring", stiffness: 420, damping: 22 }}
                        className={`relative w-8 h-8 border border-[var(--text-primary)] bg-[var(--surface)] text-[var(--text-primary)] flex items-center justify-center`}>
                        <it.icon className="w-4 h-4" />
                      </motion.span>
                      <motion.span animate={hover === it.id ? { x: 5 } : { x: 0 }} transition={{ type: "spring", stiffness: 420, damping: 26 }}
                        className="relative flex-1 text-sm font-semibold text-[var(--text-primary)]">{it.label}</motion.span>
                      <ChevronRight className={`relative w-4 h-4 text-[var(--text-muted)] transition duration-300 ${hover === it.id ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"}`} />
                    </Link>
                  </motion.div>
                ))}
              </div>

              <Link href="/citadel-clash" role="menuitem" onClick={() => setOpen(false)} className="group relative flex items-center gap-3 rounded-none px-2.5 py-2 outline-none hover:bg-[var(--surface-secondary)] focus-visible:bg-[var(--surface-secondary)]">
                <span className="relative w-8 h-8 border border-[var(--text-primary)] bg-[var(--surface)] text-[var(--text-primary)] flex items-center justify-center"><Swords className="w-4 h-4" /></span>
                <span className="relative flex-1 text-sm font-semibold text-[var(--text-primary)]">Citadel Clash</span><SocialDot className="relative" />
                <ChevronRight className="relative w-4 h-4 text-[var(--text-muted)] opacity-0 -translate-x-2 transition duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
              </Link>
              {staff && <Link href="/admin" role="menuitem" onClick={() => setOpen(false)} className="group relative flex items-center gap-3 rounded-none px-2.5 py-2 outline-none hover:bg-[var(--surface-secondary)] focus-visible:bg-[var(--surface-secondary)]">
                <span className="relative w-8 h-8 border border-[var(--text-primary)] bg-[var(--surface)] text-[var(--text-primary)] flex items-center justify-center"><ShieldCheck className="w-4 h-4" /></span>
                <span className="relative flex-1 text-sm font-semibold text-[var(--text-primary)]">Admin</span>
                <ChevronRight className="relative w-4 h-4 text-[var(--text-muted)] opacity-0 -translate-x-2 transition duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
              </Link>}
              {(installEv || iosInstall) && <button type="button" role="menuitem" onClick={install} className="group relative mt-1 flex w-full cursor-pointer items-center gap-3 rounded-none px-2.5 py-2 text-left hover:bg-[var(--surface-secondary)] focus-visible:bg-[var(--surface-secondary)] outline-none">
                <span className="relative w-8 h-8 border border-[var(--text-primary)] bg-[var(--surface)] text-[var(--text-primary)] flex items-center justify-center"><Download className="w-4 h-4" /></span>
                <span className="relative flex-1 text-sm font-semibold text-[var(--text-primary)]">Install app</span>
              </button>}
              {!pro && <button type="button" role="menuitem" onClick={() => { setOpen(false); openUpgrade(); }}
                className="group relative mt-1 flex w-full cursor-pointer items-center gap-3 rounded-none px-2.5 py-2 text-left border border-[var(--text-primary)] bg-[#04170f] dark:bg-[#12281e] dark:border-[#4af5bf] text-[#f0eee3] hover:bg-[var(--rx-acc,#0f6b4a)] transition-colors">
                <span className="w-8 h-8 bg-[#4af5bf] text-[#04170f] flex items-center justify-center"><Crown className="w-4 h-4" /></span>
                <span className="flex-1 text-sm font-bold text-[#f0eee3]">{plus ? "You're on Rank" : "Rank & Topper plans"}</span>
                <span className="text-xs font-black tracking-normal text-[#4af5bf]">More AI</span>
              </button>}

              {!hasJoinedChannel(tg) && <a href="https://t.me/renyxera" target="_blank" rel="noopener noreferrer" role="menuitem"
                onClick={() => { void import("@/lib/growth/track").then((m) => m.track("telegram_join", null, "profile_menu")); setOpen(false); }}
                className="group mt-1 flex items-center gap-3 rounded-none px-2.5 py-2 border border-[var(--border)] hover:border-[var(--text-primary)] transition-colors">
                <span className="w-8 h-8 bg-[#0f6b4a] text-white flex items-center justify-center"><Send className="w-4 h-4 -translate-x-px translate-y-px" /></span>
                <span className="flex-1 text-sm font-bold text-[var(--text-primary)]">Join Telegram</span>
                <span className="text-xs font-black tracking-normal text-[var(--rx-acc,#0f6b4a)]">Daily PYQ</span>
              </a>}

              <div className="mt-1 pt-1 border-t border-[var(--border-subtle)]">
                <button type="button" onClick={signOut}
                  className="group w-full flex items-center justify-center gap-1.5 rounded-none px-2 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer">
                  <LogOut className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" /> Sign out
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
