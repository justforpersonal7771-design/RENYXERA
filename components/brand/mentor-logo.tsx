/**
 * The AI Mentor's logo (owner's art, redrawn as vector, 13 Dec 2026): a mint arrow-head rising from a stem between two forest leaves; the gaps beside the stem
 * are the same mint as the arrow-head, with fine chevron lines (rising ripples, echoing the R's diagonals) running through it. Public copies: /brand/mentor-mark.svg and a 1920px PNG.
 * Size it by height (for example "h-6"): it is square.
 *   mode "still"  nothing moves
 *   mode "blink"  the arrow-head glints every few seconds (top bar, empty state)
 *   mode "think"  the leaves breathe and the arrow-head glints fast (while the Mentor is working)
 * Motion is CSS only (see .mentor-logo in globals.css) and is switched off for "reduce motion".
 */
const LEAF = "M0 58C4 50 12 44 24 43.5C34 43 40 48 40 54C40 76 28 92 6 100H0Z";
export function MentorLogo({ className = "h-6", mode = "still" }: { className?: string; mode?: "still" | "blink" | "think" }) {
  const side = (k: string, mirror: boolean) => (
    <g key={k} transform={mirror ? "translate(100 0) scale(-1 1)" : undefined}>
      <g clipPath="url(#ml-gap)"><rect x="0" y="50" width="46" height="50" fill="#4af5bf" /></g>
    </g>
  );
  return (
    <span aria-hidden className={`mentor-logo relative block shrink-0 aspect-square ${className}`} data-mode={mode}>
      <svg viewBox="0 0 100 100" className="h-full w-full" focusable="false">
        <defs><clipPath id="ml-gap"><path d="M40 50V54C40 76 28 92 6 100H46V50Z" /></clipPath><clipPath id="ml-mint"><path d="M50 9L100 59V100H0V59Z" /></clipPath></defs>
        <rect width="100" height="100" fill="#03241a" />
        <g className="mentor-logo-star"><path d="M50 9L100 59H0Z" fill="#4af5bf" /></g>
        <g className="mentor-logo-body">
          {side("l", false)}{side("r", true)}
          <path d="M36 50C41 50 45 53 45 60V100H55V60C55 53 59 50 64 50Z" fill="#4af5bf" />
          <g className="mentor-logo-lines" clipPath="url(#ml-mint)" fill="none" stroke="#067f58" strokeWidth="1.3" opacity=".55"><path d="M0 70L50 20L100 70 M0 81L50 31L100 81 M0 92L50 42L100 92 M0 103L50 53L100 103 M0 114L50 64L100 114 M0 125L50 75L100 125" /></g>
          <path d={LEAF} fill="#067f58" />
          <path d={LEAF} transform="translate(100 0) scale(-1 1)" fill="#067f58" />
        </g>
      </svg>
    </span>
  );
}
