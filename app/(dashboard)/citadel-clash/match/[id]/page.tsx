"use client";

/** Take a battle you were sent, inside the game. The public /challenge/[id] page stays for links opened from outside. */
import { use, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence } from "motion/react";
import { Swords } from "lucide-react";
import { useAuthStore } from "@/store/use-auth-store";
import { useAuthModalStore } from "@/store/use-auth-modal-store";
import { useDataStore } from "@/store/use-data-store";
import { byIds } from "@/lib/game/train";
import { Round } from "@/components/game/round";
import { GamePortal } from "@/components/game/game-shell";
import { LiveLobby } from "@/components/friends/live-lobby";
import { BattleResultBoard } from "@/components/battles/battle-live";
import { Loading } from "@/components/ui/states";

type Data = {
  battle: { id: string; title: string; ownerName: string; ownerScore: number | null; maxScore: number | null; questionIds: string[]; expired: boolean; mode: string };
  isOwner: boolean;
  entries: { you: boolean; status: string }[];
};

export default function MatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const authReady = useAuthStore((s) => !s.loading);
  const openAuth = useAuthModalStore((s) => s.open);
  const bankReady = useDataStore((s) => s.isInitialized);
  const initData = useDataStore((s) => s.initializeData);
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [playing, setPlaying] = useState<null | { auto: boolean; id: string }>(null); // tied to the id: a rematch must not replay the old round
  useEffect(() => { if (!bankReady) void initData(); }, [bankReady, initData]);
  useEffect(() => {
    if (!authReady) return;
    let off = false;
    fetch(`/api/battles/${id}`, { cache: "no-store" }).then(async (r) => {
      const j = await r.json().catch(() => ({}));
      if (off) return;
      if (!r.ok) { setError(r.status === 404 ? "This battle doesn't exist." : "Couldn't load this battle. Try again in a moment."); return; }
      setData(j as Data);
      // tells the sender "opened"
      if (user && !(j as Data).isOwner && !(j as Data).battle.expired) void fetch(`/api/battles/${id}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "open" }) }).catch(() => {});
    }).catch(() => { if (!off) setError("Couldn't load this battle. Check your connection."); });
    return () => { off = true; };
  }, [id, authReady, user]);

  const startLive = useCallback(() => setPlaying({ auto: true, id }), [id]);

  if (error) return <div className="mx-auto max-w-md py-16 text-center"><p className="g-title text-2xl">{error}</p><Link href="/citadel-clash/matches" className="g-btn mt-5">Back to Matches</Link></div>;
  if (!data || data.battle.id !== id) return <Loading label="Opening the battle" className="mx-auto max-w-md py-16" />;
  const b = data.battle;
  const have = bankReady ? byIds(b.questionIds).length : 0;
  const enough = have >= Math.max(3, Math.ceil(b.questionIds.length * 0.8));
  const done = data.entries.some((e) => e.you && e.status === "submitted");

  return (
    <>
      <div className="mx-auto max-w-2xl space-y-4 text-center">
        <Swords className="mx-auto h-10 w-10 text-[var(--g-brass-hi)]" aria-hidden />
        <h1 className="g-title text-3xl sm:text-5xl">{data.isOwner ? "Your challenge" : `${b.ownerName} challenges you`}</h1>
        <p className="g-text-2">{b.title} · {b.questionIds.length} questions{b.ownerScore !== null ? ` · ${b.ownerName} scored ${b.ownerScore}${b.maxScore !== null ? ` of ${b.maxScore}` : ""}` : ""}</p>
        {data.isOwner && b.mode === "live" && b.ownerScore === null && !b.expired ? (
          <LiveLobby key={b.id} battleId={b.id} isOwner canPlay={enough} onStart={startLive} />
        ) : done || data.isOwner ? (
          <div className="rounded-[22px] bg-[var(--g-surface)] p-4 text-left"><BattleResultBoard battleId={b.id} /></div>
        ) : b.expired ? (
          <p className="font-bold g-text-2">This battle has expired. Ask {b.ownerName} for a new one.</p>
        ) : !user ? (
          <button type="button" onClick={() => openAuth("signup")} className="g-play">Sign in to take the battle</button>
        ) : bankReady && !enough ? (
          <p className="g-text-2">Only {have} of these {b.questionIds.length} questions are in your paper&apos;s bank, so this battle cannot be fair for you.</p>
        ) : b.mode === "live" ? (
          <LiveLobby key={b.id} battleId={b.id} isOwner={false} canPlay={enough} onStart={startLive} />
        ) : (
          <button type="button" disabled={!enough} onClick={() => setPlaying({ auto: false, id })} className="g-play !min-h-[60px] !px-10 !text-xl disabled:opacity-50">{bankReady ? "Take the battle" : "Loading questions…"}</button>
        )}
      </div>
      <GamePortal>
        <AnimatePresence>
          {playing?.id === b.id && <Round key={b.id} spec={{ kind: "set", title: b.title, questionIds: b.questionIds, battleId: b.id, auto: playing.auto, owner: data.isOwner }} onClose={() => { setPlaying(null); router.push("/citadel-clash/matches"); }} />}
        </AnimatePresence>
      </GamePortal>
    </>
  );
}
