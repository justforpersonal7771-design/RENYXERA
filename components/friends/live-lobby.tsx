"use client";

/**
 * The duel table (owner rule, 27 Dec: like a pool-game friend challenge, no ready buttons). The host sends the challenge and waits at
 * the table; the friend taps Accept; both screens then count down to the same server moment and the match starts by itself.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, Radio } from "lucide-react";
import { VsScreen } from "@/components/battles/vs-screen";
import { battleTopic, useDuelChannel } from "@/lib/battles/duel-channel";
import { useToastStore } from "@/store/use-toast-store";

type Player = { id: string; name: string; owner: boolean; you: boolean };
type Lobby = { mode: "async" | "live"; title: string; liveStartAt: string | null; serverNow: string; expired: boolean; ownerFinished: boolean; hostAtTable: boolean; invited: string[]; players: Player[] };

const INVITE_SECONDS = 30, LINK_SECONDS = 180, HEARTBEAT_MS = 5000, FRESH_START_MS = 8000;
const initials = (n: string) => n.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase() || "?";

async function post(id: string, payload: Record<string, unknown>): Promise<{ lobby: Lobby | null; error: string | null; sentAt: number }> {
  const sentAt = Date.now();
  try {
    const r = await fetch(`/api/battles/${id}/lobby`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), keepalive: true });
    const j = (await r.json().catch(() => ({}))) as Lobby & { error?: string };
    return r.ok ? { lobby: j.players ? j : null, error: null, sentAt } : { lobby: null, error: j.error ?? "Could not reach the table. Try again.", sentAt };
  } catch { return { lobby: null, error: "You look offline. Try again in a moment.", sentAt }; }
}

/** Owner-only button that turns a "play when you like" challenge into a live one. */
export function MakeLiveButton({ battleId }: { battleId: string }) {
  const [busy, setBusy] = useState(false);
  return (
    <button type="button" disabled={busy} className="btn-soft mt-3 inline-flex" onClick={async () => {
      setBusy(true);
      const { error } = await post(battleId, { action: "mode", live: true });
      if (error) { useToastStore.getState().show(error, "error"); setBusy(false); } else window.location.reload();
    }}>
      {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Radio className="h-4 w-4" />} Play live together instead
    </button>
  );
}

function Seat({ name, label, waiting }: { name: string; label: string; waiting?: boolean }) {
  return (
    <div className="duel-seat">
      <span className={`duel-face ${waiting ? "is-waiting" : ""}`}>{waiting ? "?" : initials(name)}</span>
      <span className="max-w-full truncate text-sm font-extrabold">{name}</span>
      <span className="duel-note">{label}</span>
    </div>
  );
}

export function LiveLobby({ battleId, isOwner, canPlay, onStart, opponent }: { battleId: string; isOwner: boolean; canPlay: boolean; onStart: () => void; opponent?: string | null }) {
  const [lobby, setLobby] = useState<Lobby | null>(null);
  const [startAt, setStartAt] = useState<number | null>(null); // this device's clock
  const [late, setLate] = useState(false);
  const [go, setGo] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [declined, setDeclined] = useState<string | null>(null);
  const [left, setLeft] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const fired = useRef(false), seenStart = useRef(false), started = useRef(false), invitees = useRef<string[]>([]);

  const apply = useCallback((l: Lobby, sentAt: number) => {
    setLobby(l);
    if (l.invited.length) invitees.current = l.invited;
    if (!l.liveStartAt || seenStart.current) return;
    seenStart.current = true; started.current = true;
    // The server's clock, corrected for half the round trip, so a wrong phone clock cannot start anyone early.
    const offset = Date.parse(l.serverNow) - (sentAt + Date.now()) / 2;
    const at = Date.parse(l.liveStartAt) - offset;
    if (Date.now() - at > FRESH_START_MS) setLate(true); else setStartAt(at);
  }, []);
  const load = useCallback(async () => {
    const sentAt = Date.now();
    try {
      const r = await fetch(`/api/battles/${battleId}/lobby`, { cache: "no-store" });
      if (r.ok) apply((await r.json()) as Lobby, sentAt);
    } catch { /* the next signal or poll tries again */ }
  }, [battleId, apply]);

  useDuelChannel(battleTopic(battleId), (m) => {
    if (m.event === "declined") setDeclined(String(m.payload.by ?? "Your friend"));
    if (m.event !== "emote") void load();
  });
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
    const t = setInterval(() => { if (document.visibilityState === "visible" && !started.current) void load(); }, 2500);
    return () => clearInterval(t);
  }, [load]);

  const waiting = isOwner && !startAt && !late && !timedOut && !declined;
  // Host heartbeat: the challenge can only be accepted while this keeps arriving.
  useEffect(() => {
    if (!waiting) return;
    const beat = async () => { const r = await post(battleId, { action: "wait" }); if (r.lobby) apply(r.lobby, r.sentAt); };
    void beat();
    const t = setInterval(beat, HEARTBEAT_MS);
    return () => clearInterval(t);
  }, [waiting, battleId, apply]);

  const seconds = lobby ? (lobby.invited.length ? INVITE_SECONDS : LINK_SECONDS) : null;
  useEffect(() => {
    if (!waiting || !seconds) return;
    const end = Date.now() + seconds * 1000;
    const tick = () => {
      const s = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(s);
      if (s === 0 && !started.current) { setTimedOut(true); void post(battleId, { action: "leave" }); }
    };
    tick();
    const t = setInterval(tick, 500);
    return () => clearInterval(t);
  }, [waiting, seconds, battleId]);

  // Leaving the screen takes the challenge back (delayed a tick so a re-mount does not cancel it).
  const leaving = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!isOwner) return;
    if (leaving.current) clearTimeout(leaving.current);
    const bye = () => { if (!started.current) void post(battleId, { action: "leave" }); };
    window.addEventListener("pagehide", bye);
    return () => { window.removeEventListener("pagehide", bye); leaving.current = setTimeout(bye, 150); };
  }, [isOwner, battleId]);

  useEffect(() => { if (go && canPlay && !fired.current) { fired.current = true; onStart(); } }, [go, canPlay, onStart]);
  const playNow = () => { if (!fired.current) { fired.current = true; onStart(); } };

  const again = async () => {
    setTimedOut(false); setDeclined(null); setLeft(null);
    const r = await post(battleId, { action: "wait" });
    if (r.lobby) apply(r.lobby, r.sentAt);
    if (invitees.current.length) await fetch(`/api/battles/${battleId}/invite`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ userIds: invitees.current.slice(0, 10), playNow: true }) }).catch(() => null);
  };
  const accept = async () => {
    setBusy(true);
    const r = await post(battleId, { action: "accept" });
    if (r.lobby) apply(r.lobby, r.sentAt); else if (r.error) { useToastStore.getState().show(r.error, "error"); await load(); }
    setBusy(false);
  };

  if (!lobby) return <p className="duel-note" role="status"><Loader2 className="mr-2 inline h-4 w-4 animate-spin" />Finding your table…</p>;
  const me = lobby.players.find((p) => p.you);
  const other = lobby.players.find((p) => (isOwner ? !p.owner : p.owner));
  const otherName = other?.name ?? opponent ?? "Your friend";

  return (
    <div aria-label="Duel table" className="duel-table">
      <div className="flex items-stretch justify-center gap-3">
        <Seat name={me?.name ?? "You"} label="You" />
        <span className="duel-vs">VS</span>
        <Seat name={otherName} waiting={isOwner && !other} label={isOwner ? (declined ? "Declined" : other ? "Joined" : lobby.invited.length ? "Invite sent" : "Link open") : lobby.hostAtTable ? "At the table" : "Away"} />
      </div>

      {startAt ? <VsScreen me={me?.name ?? "You"} opponent={otherName} title={lobby.title} startAt={startAt} onDone={() => { setStartAt(null); setLate(true); setGo(true); }} />
        : late ? <button type="button" className="g-play mt-4" disabled={!canPlay} onClick={playNow}>Play my turn</button>
        : isOwner ? (
          declined || timedOut ? (
            <div className="mt-4" role="status">
              <p className="text-base font-extrabold">{declined ? `${declined} said not now.` : "No answer."}</p>
              <button type="button" className="g-play mt-3" onClick={() => void again()}>Ask again</button>
              <button type="button" className="g-btn-quiet mt-3 ml-2" onClick={playNow}>Play my turn alone</button>
            </div>
          ) : (
            <p className="duel-wait" role="status">
              <span className="duel-ring" style={{ ["--p" as string]: left !== null && seconds ? left / seconds : 1 }}><b>{left ?? ""}</b></span>
              <span>{lobby.invited.length ? "Waiting for an answer. The match starts the moment they accept." : "Waiting for someone to open your link."}</span>
            </p>
          )
        ) : lobby.hostAtTable ? (
          <button type="button" className="g-play mt-4" disabled={busy || !canPlay} onClick={() => void accept()}>
            {busy ? <Loader2 className="h-6 w-6 animate-spin" aria-label="Accepting" /> : "Accept and play"}
          </button>
        ) : (
          <div className="mt-4">
            <p className="duel-note">{otherName} is not at the table right now.</p>
            <button type="button" className="g-play mt-3" disabled={!canPlay} onClick={playNow}>Play my turn now</button>
          </div>
        )}
    </div>
  );
}
