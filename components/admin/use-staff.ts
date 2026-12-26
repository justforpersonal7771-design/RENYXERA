"use client";

/** Is the signed-in person staff? Asked once, remembered for ten minutes in this tab, so the menus can show "Admin". */
import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/use-auth-store";

const KEY = "renyxera_staff";
const TTL = 10 * 60 * 1000;

export function useStaffRole(): string | null {
  const uid = useAuthStore((s) => s.user?.id ?? null);
  const [found, setFound] = useState<{ uid: string; role: string | null } | null>(null);
  useEffect(() => {
    if (!uid) return;
    let off = false;
    (async () => {
      try {
        const c = JSON.parse(sessionStorage.getItem(KEY) || "null") as { uid: string; role: string | null; at: number } | null;
        if (c && c.uid === uid && Date.now() - c.at < TTL) { if (!off) setFound(c); return; }
        const res = await fetch("/api/admin/me", { cache: "no-store" });
        if (!res.ok && res.status !== 404) return; // try again next time
        const role = res.ok ? ((await res.json()).role as string) : null;
        sessionStorage.setItem(KEY, JSON.stringify({ uid, role, at: Date.now() }));
        if (!off) setFound({ uid, role });
      } catch { /* offline or storage blocked: no menu entry */ }
    })();
    return () => { off = true; };
  }, [uid]);
  return uid && found?.uid === uid ? found.role : null;
}
