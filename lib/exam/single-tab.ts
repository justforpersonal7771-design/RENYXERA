"use client";

import { useEffect, useRef, useState } from "react";

/**
 * One open tab per running test. Two tabs on the same session would both tick the timer and both save answers, and the last write would win.
 * The tab that opens (or reloads) last claims the test; any older tab for the same session is told it has been replaced and stops drawing the exam,
 * so its timer and saves stop too. "Use this tab" reloads the page, which claims the test again from the saved state.
 */
export function useSingleExamTab(sessionId: string | undefined, running: boolean) {
  const [superseded, setSuperseded] = useState(false);
  const me = useRef(Math.random().toString(36).slice(2));
  useEffect(() => {
    if (!sessionId || !running || typeof BroadcastChannel === "undefined") return;
    const ch = new BroadcastChannel("renyxera-exam");
    ch.onmessage = (e) => {
      const d = e.data as { t?: string; id?: string; s?: string } | null;
      if (d?.t === "claim" && d.s === sessionId && d.id !== me.current) setSuperseded(true);
    };
    ch.postMessage({ t: "claim", id: me.current, s: sessionId });
    return () => ch.close();
  }, [sessionId, running]);
  return { superseded, takeOver: () => window.location.reload() };
}
