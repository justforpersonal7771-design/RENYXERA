/**
 * The AI Mentor's logo (owner's art, redrawn as vector, 13 Dec 2026): a mint arrow-head rising from a stem between two forest leaves; the gaps beside the stem
 * carry a faceted fill that steps from #3FCF95 down to #0F6B4A. Public copies: /brand/mentor-mark.svg and a 1920px PNG.
 * Size it by height (for example "h-6"): it is square.
 *   mode "still"  nothing moves
 *   mode "blink"  the arrow-head glints every few seconds (top bar, empty state)
 *   mode "think"  the leaves breathe and the arrow-head glints fast (while the Mentor is working)
 * Motion is CSS only (see .mentor-logo in globals.css) and is switched off for "reduce motion".
 */
const FACETS: [string, string][] = [
  ["12,50 46,50 46,66", "#3FCF95"], ["40,50 46,66 36,64", "#37BE88"], ["36,64 46,66 46,82", "#2FAB7C"], ["36,64 46,82 30,80", "#289A71"],
  ["30,80 46,82 46,100", "#208865"], ["30,80 46,100 20,100", "#1A7959"], ["10,90 30,80 20,100", "#15704F"], ["10,90 20,100 0,100", "#0F6B4A"],
  ["0,60 12,50 36,64", "#2FAB7C"], ["0,60 36,64 10,90", "#1E8362"], ["10,90 36,64 30,80", "#25936C"], ["0,60 10,90 0,100", "#12684A"],
];
const LEAF = "M0 58C4 50 12 44 24 43.5C34 43 40 48 40 54C40 76 28 92 6 100H0Z";
export function MentorLogo({ className = "h-6", mode = "still" }: { className?: string; mode?: "still" | "blink" | "think" }) {
  const side = (k: string, mirror: boolean) => (
    <g key={k} transform={mirror ? "translate(100 0) scale(-1 1)" : undefined}>
      <g clipPath="url(#ml-gap)">{FACETS.map(([p, c]) => <polygon key={p} points={p} fill={c} stroke={c} strokeWidth=".35" strokeLinejoin="round" />)}</g>
    </g>
  );
  return (
    <span aria-hidden className={`mentor-logo relative block shrink-0 aspect-square ${className}`} data-mode={mode}>
      <svg viewBox="0 0 100 100" className="h-full w-full" focusable="false">
        <defs><clipPath id="ml-gap"><path d="M40 50V54C40 76 28 92 6 100H46V50Z" /></clipPath></defs>
        <rect width="100" height="100" fill="#03241a" />
        <g className="mentor-logo-star"><path d="M50 9L100 59H0Z" fill="#4af5bf" /></g>
        <g className="mentor-logo-body">
          {side("l", false)}{side("r", true)}
          <path d="M36 50C41 50 45 53 45 60V100H55V60C55 53 59 50 64 50Z" fill="#4af5bf" />
          <path d={LEAF} fill="#067f58" />
          <path d={LEAF} transform="translate(100 0) scale(-1 1)" fill="#067f58" />
        </g>
      </svg>
    </span>
  );
}
