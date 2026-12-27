"use client";

import { useEffect, useRef } from "react";
import { createClient } from "@/lib/supabase/client";

export type DuelMessage = { event: string; payload: Record<string, unknown> };
type Listener = (m: DuelMessage) => void;
type Room = { channel: ReturnType<ReturnType<typeof createClient>["channel"]>; listeners: Set<Listener>; closing?: ReturnType<typeof setTimeout> };
const rooms = new Map<string, Room>();

export const userTopic = (userId: string) => `duel-user:${userId}`;
export const battleTopic = (battleId: string) => `duel:${battleId}`;

function join(topic: string, listener: Listener): () => void {
  let room = rooms.get(topic);
  if (!room) {
    const listeners = new Set<Listener>();
    const channel = createClient()
      .channel(topic)
      .on("broadcast", { event: "*" }, (m) => listeners.forEach((l) => l({ event: String(m.event), payload: (m.payload ?? {}) as Record<string, unknown> })));
    // Once joined, tell listeners to read the state again: something may have happened while connecting.
    channel.subscribe((status) => { if (status === "SUBSCRIBED") listeners.forEach((l) => l({ event: "joined", payload: {} })); });
    room = { channel, listeners };
    rooms.set(topic, room);
  }
  clearTimeout(room.closing);
  room.listeners.add(listener);
  return () => {
    const r = rooms.get(topic);
    if (!r) return;
    r.listeners.delete(listener);
    // Closed a moment later: a screen change leaves and rejoins at once, and rejoining a half-closed channel stays silent.
    if (!r.listeners.size) r.closing = setTimeout(() => { rooms.delete(topic); void createClient().removeChannel(r.channel); }, 2000);
  };
}

export function useDuelChannel(topic: string | null, onMessage: Listener) {
  const ref = useRef(onMessage);
  useEffect(() => { ref.current = onMessage; });
  useEffect(() => (topic ? join(topic, (m) => ref.current(m)) : undefined), [topic]);
}

/** Player to player (emotes). Only works while this screen is joined to the topic. */
export function sendDuel(topic: string, event: string, payload: Record<string, unknown>) {
  void rooms.get(topic)?.channel.send({ type: "broadcast", event, payload });
}
