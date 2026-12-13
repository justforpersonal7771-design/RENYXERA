/**
 * The AI Mentor's logo (13 Dec 2026, redesigned after research: AI marks have converged on gradient circles and sparkles, and 2026 branding is moving to flat,
 * layered, motion-ready marks). A four-petal leaf pinwheel drawn from the R mark's two greens: two mint petals, two forest petals, a small open centre, on the
 * deep ink tile. No sparkle, no speech bubble, no gradient. Public copies: /brand/mentor-mark.svg and a 1920px PNG (scripts/make-brand-svgs.py).
 * Size it by height (for example "h-6"): it is square.
 *
 * Every motion is one real state (named states, honest motion, transform only, static under reduced motion):
 *   "still"  idle, nothing moves
 *   "blink"  idle but alive: the two mint petals glow softly now and then (top bar, history, empty states)
 *   "think"  a request is waiting: the petals open outward like an aperture and the pinwheel turns a quarter, then closes; repeats until the answer arrives
 *   "speak"  an answer has arrived: the petals open once and settle with a quarter turn (plays one time when the logo appears)
 * Hover on the Mentor button also turns it a quarter. Motion is CSS only; see the .mentor-logo rules at the end of app/globals.css.
 */
const PET = "M52 48C52 28 66 16 84 16V48Z";
const PETALS: [number, string, string, number, number][] = [[0, "#4af5bf", "p1", 1, -1], [90, "#067f58", "p2", 1, 1], [180, "#4af5bf", "p3", -1, 1], [270, "#067f58", "p4", -1, -1]];
export type MentorMode = "still" | "blink" | "think" | "speak";
export function MentorLogo({ className = "h-6", mode = "still" }: { className?: string; mode?: MentorMode }) {
  return (
    <span aria-hidden className={`mentor-logo relative block shrink-0 aspect-square ${className}`} data-mode={mode}>
      <svg viewBox="0 0 100 100" className="h-full w-full" focusable="false">
        <rect width="100" height="100" fill="#03241a" />
        <g className="mentor-logo-turn">
          {PETALS.map(([r, f, c, dx, dy]) => <path key={c} className={`mentor-logo-petal ${c}`} style={{ ["--dx" as string]: dx, ["--dy" as string]: dy }} transform={`rotate(${r} 50 50)`} d={PET} fill={f} />)}
        </g>
      </svg>
    </span>
  );
}
