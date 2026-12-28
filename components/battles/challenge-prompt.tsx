"use client";

import { slackey, uncial } from "@/lib/game/display-font";
import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { VsScreen } from "@/components/battles/vs-screen";
import { refreshIncoming, useIncomingChallenges, type Incoming } from "@/lib/battles/pending";
import { useDuelChannel, userTopic } from "@/lib/battles/duel-channel";
import { useAuthStore } from "@/store/use-auth-store";
import { useDataStore } from "@/store/use-data-store";
import { useToastStore } from "@/store/use-toast-store";

const KEY = "renyxera.challengePromptSeen";
const ANSWER_SECONDS = 30;
const seen = (): string[] => { try { return JSON.parse(sessionStorage.getItem(KEY) ?? "[]") as string[]; } catch { return []; } };
const mark = (id: string) => { try { sessionStorage.setItem(KEY, JSON.stringify([...seen(), id].slice(-30))); } catch { /* private mode */ } };
const DISPLAY = uncial.style;
const LABEL_FACE = slackey.style;

/** A challenge is "live" while it is fresh: sent as play-now in the last 3 minutes, or its scheduled time arrived in the last 30 minutes. */
export function isLive(c: Incoming, now = Date.now()): boolean {
  if (c.scheduledAt) { const t = Date.parse(c.scheduledAt); return t <= now && now - t < 30 * 60_000; }
  return c.playNow && !!c.at && now - Date.parse(c.at) < 3 * 60_000;
}

/** Resolves once the question bank is on this device (or after 15 s, so Accept never hangs). */
function bankLoaded(): Promise<void> {
  const store = useDataStore.getState();
  if (store.isInitialized) return Promise.resolve();
  void store.initializeData();
  return new Promise((resolve) => {
    const timer = setTimeout(done, 15_000);
    const stop = useDataStore.subscribe((s) => { if (s.isInitialized) done(); });
    function done() { clearTimeout(timer); stop(); resolve(); }
  });
}

/** Challenges that arrived while the student was in a test (do not disturb). They are shown the moment the test ends. */
const held = new Set<string>();

/**
 * The invite: it arrives over realtime the moment a friend sends it, with Accept and a countdown ring. Accept fixes the start on the
 * server and both players see the versus screen together. During a test or a round nothing is shown.
 */
export function ChallengePromptHost() {
  const user = useAuthStore((s) => s.user);
  const myName = useAuthStore((s) => (s.profile as { display_name?: string | null } | null)?.display_name) || "You";
  const polled = useIncomingChallenges(!!user);
  const path = usePathname() ?? "";
  const router = useRouter();
  const [pushed, setPushed] = useState<Incoming[]>([]);
  const [dismissed, setDismissed] = useState<string[]>(() => seen());
  const [vs, setVs] = useState<{ from: string; title: string; startAt: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [left, setLeft] = useState(ANSWER_SECONDS);

  const drop = (id: string) => { mark(id); setDismissed((d) => [...d, id]); setPushed((p) => p.filter((c) => c.id !== id)); };
  useDuelChannel(user ? userTopic(user.id) : null, (m) => {
    const p = m.payload;
    if (m.event === "challenge" && typeof p.id === "string" && /^[0-9a-f-]{36}$/i.test(p.id)) {
      const id = p.id;
      // Asked again after "no answer": show it again.
      setDismissed((d) => d.filter((x) => x !== id));
      setPushed((list) => [{ id, from: String(p.from ?? "A friend").slice(0, 40), title: String(p.title ?? "Battle").slice(0, 80), questions: Number(p.questions) || 0, at: new Date().toISOString(), playNow: true, scheduledAt: null }, ...list.filter((c) => c.id !== id)]);
      // Get the question bank and the match screen ready while they decide.
      setTimeout(() => void bankLoaded(), 400); // after the popup has painted: parsing the bank is heavy on a phone
      router.prefetch(`/citadel-clash/match/${id}`);
    }
    if (m.event === "gone" && typeof p.id === "string") {
      if (pushed.some((c) => c.id === p.id)) useToastStore.getState().show("They left the table. You can still play it from Matches.", "info");
      drop(p.id);
    }
    void refreshIncoming();
  });

  const inRound = typeof document !== "undefined" && !!document.querySelector(".g-round[data-live]") // a finished round's result screen does not block a rematch;
  const quiet = inRound || path.startsWith("/exam") || path.startsWith("/challenge/");
  const list = useMemo(() => [...pushed, ...polled.filter((c) => !pushed.some((x) => x.id === c.id))], [pushed, polled]);
  useEffect(() => { if (quiet) for (const c of list) if (isLive(c)) held.add(c.id); }, [quiet, list]);
  const next = useMemo(() => (quiet || vs ? undefined : list.find((c) => (isLive(c) || held.has(c.id)) && !dismissed.includes(c.id) && !path.includes(c.id))), [list, dismissed, quiet, vs, path]);

  const nextId = next?.id;
  useEffect(() => {
    if (!nextId) return;
    const end = Date.now() + ANSWER_SECONDS * 1000;
    const tick = () => { const s = Math.max(0, Math.ceil((end - Date.now()) / 1000)); setLeft(s); if (s === 0) { mark(nextId); setDismissed((d) => [...d, nextId]); } };
    tick();
    const t = setInterval(tick, 500);
    return () => clearInterval(t);
  }, [nextId]);

  const act = (id: string, action: "accept" | "decline") => fetch(`/api/battles/${id}/lobby`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action }) });
  const accept = async (c: Incoming) => {
    setBusy(true);
    try {
      await bankLoaded(); // the start time is only set once this player can actually start
      const sentAt = Date.now();
      const r = await act(c.id, "accept");
      const j = (await r.json().catch(() => ({}))) as { liveStartAt?: string | null; serverNow?: string; error?: string; reason?: string };
      if (r.ok && j.liveStartAt && j.serverNow) {
        const offset = Date.parse(j.serverNow) - (sentAt + Date.now()) / 2;
        setVs({ from: c.from, title: c.title, startAt: Date.parse(j.liveStartAt) - offset });
      } else if (j.reason === "gone" || j.reason === "expired") {
        useToastStore.getState().show(j.error ?? "That challenge is over.", "info"); drop(c.id); return;
      }
      drop(c.id); router.push(`/citadel-clash/match/${c.id}`);
    } catch { useToastStore.getState().show("You look offline. Try again.", "error"); }
    finally { setBusy(false); }
  };
  const decline = (c: Incoming) => { drop(c.id); if (c.playNow) void act(c.id, "decline").catch(() => {}); };

  return (
    <>
      <AnimatePresence>
        {next && (
          <div key={next.id} className="pointer-events-none fixed inset-x-0 top-[4.75rem] z-[550] flex justify-center px-3">
            <motion.div role="alertdialog" aria-label="Challenge" initial={{ opacity: 0, y: -40, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -24, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 26 }}
              className="pointer-events-auto w-full max-w-[26rem] rounded-2xl border-4 border-[#8c5732] bg-[linear-gradient(180deg,#f8e8c4,#ecd29c)] p-3 text-[#2a1808] shadow-[0_26px_60px_-18px_#000]">
              <div className="flex items-center gap-3">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full p-1" style={{ background: `conic-gradient(#b4561f ${(left / ANSWER_SECONDS) * 360}deg, rgba(42,24,8,.18) 0)` }}>
                  <span className="grid h-full w-full place-items-center rounded-full bg-[#3d2313] text-base text-[#fdf3dc]" style={LABEL_FACE}>{next.from.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase() || "?"}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-base leading-tight" style={DISPLAY}>{next.from} challenges you</span>
                  <span className="block truncate text-xs font-bold text-[#5c3b1e]">{held.has(next.id) ? "Arrived while you were in a test" : `${next.questions} questions · ${next.title}`}</span>
                </span>
                <span className="text-sm font-black tabular-nums" aria-label={`${left} seconds to answer`}>{left}s</span>
              </div>
              <div className="mt-3 grid grid-cols-[1fr_1.6fr] gap-2">
                <button type="button" onClick={() => decline(next)} className="flex min-h-11 cursor-pointer items-center justify-center gap-1 rounded-xl border-2 border-[#8c5732] text-sm font-extrabold active:translate-y-0.5"><X className="h-4 w-4" aria-hidden /> Not now</button>
                <button type="button" disabled={busy} onClick={() => void accept(next)} style={LABEL_FACE}
                  className="min-h-11 cursor-pointer rounded-xl border-2 border-[#1d5c33] bg-[linear-gradient(180deg,#4fbf6b,#2b8a47)] text-base text-white shadow-[0_4px_0_#1d5c33] active:translate-y-1 active:shadow-none disabled:opacity-60">{busy ? "Joining…" : "Accept"}</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {vs && <VsScreen me={myName} opponent={vs.from} title={vs.title} startAt={vs.startAt} onDone={() => setVs(null)} />}
    </>
  );
}
