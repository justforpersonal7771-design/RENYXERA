"use client";

import { useEffect, useRef } from "react";
import { useAuthStore, type Profile } from "@/store/use-auth-store";
import { IDBManager } from "@/lib/repository/storage/idb-manager";
import { resetAllStores } from "@/lib/store/reset-all-stores";
import { migrateGuestDataToAccount } from "@/lib/repository/storage/guest-migration";
import { listenForBranchChanges, resolveBranchForUser, syncAccountBranch } from "@/lib/branch/current";

/**
 * Mounted once in the root layout (matching ScrollbarActivity's pattern) — subscribes
 * to Supabase's auth state, mirrors it into useAuthStore, and drives the two isolation
 * mechanisms built earlier (IDBManager.setActiveNamespace, resetAllStores) whenever the
 * signed-in user actually changes. This is the first thing that calls either of them —
 * up to this point they were proven-working machinery with nothing wired to them.
 *
 * Gracefully no-ops if Supabase isn't configured (createClient() throws when the env
 * vars are missing) — the app stays in pure guest mode exactly as it always has,
 * matching every other Supabase call site's fallback behavior this project has used.
 *
 * Known, deliberate scope limit: on first page load with an *existing* session, this
 * resolves asynchronously (a Supabase local-storage read + a network round trip for the
 * profile), while page components mount and fire their own IndexedDB load effects in
 * the same tick — there's a real, small race where a component could read from the
 * about-to-be-replaced namespace before this finishes switching it. Left as-is: for an
 * actual sign-in/sign-out *during* a session (the common, real case), this reloads the
 * page after switching, which sidesteps the race entirely by remounting everything
 * fresh; first-load races only matter once a route builds meaningfully on a signed-in
 * user's local data, which /profile and the 4D guest locks now do — worth revisiting
 * if it ever shows up as a real bug rather than a theoretical one.
 */
export function AuthListener() {
  const setSession = useAuthStore((s) => s.setSession);
  const setProfile = useAuthStore((s) => s.setProfile);
  const setLoading = useAuthStore((s) => s.setLoading);
  const previousUserId = useRef<string | null | undefined>(undefined); // undefined = not yet resolved once

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    let stopHeartbeat: (() => void) | undefined;
    let stopBranchListener: (() => void) | undefined;
    let cancelled = false;

    (async () => {
      let supabase;
      try {
        const { createClient } = await import("@/lib/supabase/client");
        supabase = createClient();
      } catch {
        // Not configured — stay in guest mode.
        IDBManager.setActiveBranch(resolveBranchForUser(null));
        IDBManager.markNamespaceResolved();
        if (!cancelled) setLoading(false);
        return;
      }

      // Never throws: offline or on a network error the profile is just unknown for now,
      // and sign-in state still resolves (otherwise the app waits on auth forever).
      const fetchProfile = async (userId: string): Promise<Profile | null> => {
        try {
          const { data } = await supabase
            .from("profiles")
            .select("*") // all columns: new optional profile fields appear without a code change
            .eq("id", userId)
            .single();
          return (data as Profile) ?? null;
        } catch {
          return null;
        }
      };

      /** Applies the isolation mechanisms when the signed-in user id actually changes.
       *  `isFirstResolve` distinguishes "the page just loaded and we found out who's
       *  signed in" (namespace switch only, no reload — the page is already fresh) from
       *  a genuine sign-in/sign-out happening live (switch + reload, to guarantee every
       *  mounted component re-reads against the new namespace instead of racing it).
       *
       *  Critical case, caught by testing rather than assumed: the very first resolve
       *  for a GUEST (userId null) must be a true no-op. `previousUserId.current` starts
       *  as `undefined`, so `null !== undefined` looked like "a real change" and this
       *  used to call resetAllStores() on every single guest page load — which is the
       *  overwhelming majority of traffic today (nobody has signed in through the real
       *  app yet). That reset landed mid-flight against useDataStore's own one-time
       *  question-bank load effect, sometimes winning the race and stomping
       *  isInitialized back to false right after it had just been set true — with
       *  nothing left to ever set it true again, permanently stuck on the loading
       *  screen. The default IDBManager state (no namespace set) already IS the guest
       *  database, so a guest's first resolve has nothing to switch to or reset for. */
      const applyUserChange = async (userId: string | null, isFirstResolve: boolean) => {
        if (userId === previousUserId.current) return;
        const isNoOpGuestFirstResolve = isFirstResolve && userId === null;
        const isRealChange = previousUserId.current !== undefined;
        // A real guest session (not just "auth hasn't resolved yet", which is
        // `undefined`) becoming signed-in — covers a fresh signup and an existing
        // user who browsed as a guest on this device before signing in equally.
        const wasGuest = previousUserId.current === null;
        const signedOutFrom = !isFirstResolve && userId === null ? previousUserId.current : null;
        previousUserId.current = userId;

        // Step 6b: signing out removes that account's protected offline packs + key.
        if (signedOutFrom) {
          try {
            const { wipeVault } = await import("@/lib/vault/vault");
            await wipeVault(signedOutFrom);
          } catch {
            // best effort — the packs stay encrypted and need the account's key anyway
          }
        }

        // Multi-branch: the branch database to open (cached account branch, or the guest's).
        IDBManager.setActiveBranch(resolveBranchForUser(userId));
        if (isNoOpGuestFirstResolve) return;

        // Must run before setActiveNamespace switches away from the guest database —
        // see guest-migration.ts (master plan Module 4D: guest data is migrated into
        // the new account on signup, never discarded).
        if (userId && wasGuest) {
          await migrateGuestDataToAccount(userId);
        }

        await IDBManager.setActiveNamespace(userId);
        resetAllStores();
        // 4I: mirror this account's bookmarks / mistakes / finished tests across devices.
        const { startSync, stopSync } = await import("@/lib/sync/sync-engine");
        if (userId) void startSync(userId); else stopSync();

        if (isRealChange && !isFirstResolve) {
          // Signing out lands on the dashboard (not a reload of e.g. /profile,
          // which is meaningless once signed out); signing in stays put.
          if (userId === null) window.location.replace("/");
          else window.location.reload();
        }
      };

      let session = null;
      try {
        ({ data: { session } } = await supabase.auth.getSession());
      } catch {
        // Unreadable session: continue as a guest rather than leaving storage locked.
      }
      if (cancelled) return;

      const user = session?.user ? { id: session.user.id, email: session.user.email ?? null, created_at: session.user.created_at ?? null } : null;
      setSession(user);
      // Start the profile request now so it runs alongside the storage switch instead of after it.
      const profileRequest = user ? fetchProfile(user.id) : null;
      await applyUserChange(user?.id ?? null, true);
      IDBManager.markNamespaceResolved();

      // Step 7: Active Devices check-in — on load, every 5 minutes while visible, and
      // when the tab comes back. A device signed out from another device's settings
      // signs itself out here (wiping its protected downloads on the way).
      // Idle expiry (4F): a device unused for 30 days signs itself out (the session isn't
      // left open indefinitely on a shared or lost device). Any visit refreshes the clock.
      const IDLE_KEY = "renyxera_last_active";
      const IDLE_MS = 30 * 86400_000;
      if (user) {
        try {
          const last = Number(localStorage.getItem(IDLE_KEY) ?? 0);
          if (last && Date.now() - last > IDLE_MS) {
            const { SIGNED_OUT_FLAG } = await import("@/lib/utils");
            sessionStorage.setItem(SIGNED_OUT_FLAG, "idle");
            localStorage.removeItem(IDLE_KEY);
            await supabase.auth.signOut({ scope: "local" }).catch(() => {});
            window.location.reload(); // start clean, signed out
            return;
          }
          localStorage.setItem(IDLE_KEY, String(Date.now()));
        } catch { /* storage blocked. Skip */ }
      }

      const checkIn = async () => {
        if (cancelled || document.hidden || !useAuthStore.getState().user) return;
        try { localStorage.setItem(IDLE_KEY, String(Date.now())); } catch { /* ignore */ }
        const { deviceHeartbeat } = await import("@/lib/devices/device");
        const r = await deviceHeartbeat();
        if (r?.revoked && !cancelled) {
          const { SIGNED_OUT_FLAG } = await import("@/lib/utils");
          sessionStorage.setItem(SIGNED_OUT_FLAG, "remote");
          await supabase.auth.signOut({ scope: "local" }).catch(() => {});
        }
      };
      void checkIn();
      const beat = setInterval(checkIn, 5 * 60_000);
      const onVisible = () => { if (!document.hidden) void checkIn(); };
      document.addEventListener("visibilitychange", onVisible);
      stopHeartbeat = () => { clearInterval(beat); document.removeEventListener("visibilitychange", onVisible); };
      if (user) {
        const profile = await profileRequest;
        setProfile(profile);
        // The account's branch is profiles.target_branch; if this device opened another
        // branch's data (first visit, or changed on another device), reload into it.
        if (profile && syncAccountBranch(user.id, profile.target_branch)) {
          window.location.reload();
          return;
        }
      }
      setLoading(false);
      // Invite claim and acquisition stamp need the network but nothing on screen waits for them, so they run after the app is shown.
      void (async () => {
        // 7E: an invite link (/r/<code>) opened before signing up — claim it once, then forget it.
        if (user) {
          try {
            const ref = localStorage.getItem("renyxera:ref");
            if (ref) {
              localStorage.removeItem("renyxera:ref");
              const { data } = await supabase.rpc("claim_referral", { p_code: ref });
              if (data === "ok") {
                const { useToastStore } = await import("@/store/use-toast-store");
                useToastStore.getState().show("Invite applied: practise on 2 different days and you both earn bonus AI requests.", "success");
              }
            }
            const { sendAcquisition } = await import("@/lib/growth/acquisition");
            await sendAcquisition(supabase);
          } catch { /* non-fatal */ }
        }
      })();
      stopBranchListener = listenForBranchChanges();

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange(async (_event, session) => {
        const user = session?.user ? { id: session.user.id, email: session.user.email ?? null, created_at: session.user.created_at ?? null } : null;
        setSession(user);
        await applyUserChange(user?.id ?? null, false);
        setProfile(user ? await fetchProfile(user.id) : null);
      });
      unsubscribe = () => subscription.unsubscribe();
    })();

    return () => {
      cancelled = true;
      unsubscribe?.();
      stopHeartbeat?.();
      stopBranchListener?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
