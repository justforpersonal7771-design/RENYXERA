"use client";

import dynamic from "next/dynamic";

const ChallengePromptHost = dynamic(() => import("@/components/battles/challenge-prompt").then((m) => m.ChallengePromptHost), { ssr: false });

/**
 * Mounted once at the root, so an invite reaches the player on every screen (the app, the citadel, a result screen) and the
 * accept countdown survives moving between them. Each section layout used to draw its own, and the citadel drew none.
 */
export function ChallengePromptRoot() {
  return <ChallengePromptHost />;
}
