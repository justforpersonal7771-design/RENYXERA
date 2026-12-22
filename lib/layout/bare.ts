/** Screens that hide the site navbar and draw a slim bar (logo, back, and for study the tabs): a study chapter, the AI Mentor and the AI Tutor. */
export type BareKind = "study" | "ai" | "iv" | null;
export function bareKind(p: string | null | undefined): BareKind {
  if (!p) return null;
  if (/^\/study\/new\/?$/.test(p)) return null; // the new-tab picker keeps the normal navbar
  if (/^\/study\/[^/]+/.test(p)) return "study";
  if (/^\/interview(\/|-|$)/.test(p)) return "iv";
  if (p.startsWith("/ai-mentor/chat") || p.startsWith("/ai-tutor")) return "ai";
  return null;
}
