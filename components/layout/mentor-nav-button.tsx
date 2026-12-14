"use client";

/**
 * AI chat button in the top bar's action cluster: just the Mentor logo, no tile or outline, so it sits with its neighbours.
 * No animation (removed 13 Dec 2026). Opens the Mentor chat from anywhere
 * (`?from=bar` hides the chat's "back to Mentor" button).
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MentorLogo } from "@/components/brand/mentor-logo";

export function MentorNavButton() {
  const on = (usePathname() ?? "").startsWith("/ai-mentor/chat"); // no pill or ring for the active state: the logo stays bare
  return (
    <Link href="/ai-mentor/chat?new=1&from=bar" aria-label="Chat with your AI Mentor" aria-current={on ? "page" : undefined} title="Chat with your AI Mentor"
      className={`ai-nav-btn nav-act group relative z-10 inline-flex h-9 w-9 max-sm:h-[34px] max-sm:w-[34px] shrink-0 items-center justify-center self-center rounded-lg leading-none`}>
      <MentorLogo className="h-[34px] max-sm:h-[30px]" mode="still" />
    </Link>
  );
}
