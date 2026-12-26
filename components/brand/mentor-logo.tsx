/**
 * The AI Mentor's logo (13 Dec 2026, redesigned after research: AI marks have converged on gradient circles and sparkles, and 2026 branding is moving to flat,
 * layered, motion-ready marks). A four-petal leaf pinwheel drawn from the R mark's two greens: two mint petals, two forest petals, a small open centre, with no background tile, each leaf outlined in dark green.
 * No sparkle, no speech bubble, no gradient. Public copies: /brand/mentor-mark.svg and a 1920px PNG (scripts/make-brand-svgs.py).
 * Size it by height (for example "h-6"): it is square.
 *
 * Every motion is one real state (named states, honest motion, transform only, static under reduced motion):
 *   "still"  idle, nothing moves
 *   "blink"  idle but alive: the two mint petals glow softly now and then (top bar, history, empty states)
 *   "think"  a request is waiting: each leaf turns four smooth quarter turns on its own centre, changing colour each time, one after the other; then the four leaves (quarter discs) close into a circle with a hairline gap between them, hold a beat, open and start turning again; repeats until the answer arrives
 *   "speak"  an answer has arrived: one quarter turn with the colour change, once (when the logo appears)
 * Hover on the Mentor button plays one quarter turn. Motion is CSS only; see the .mentor-logo rules at the end of app/globals.css.
 */
const PET = "M52 48C52 28 66 16 84 16V48Z";
const PETALS: [number, string, string][] = [[0, "#4af5bf", "p1"], [90, "#067f58", "p2"], [180, "#4af5bf", "p3"], [270, "#067f58", "p4"]];
export type MentorMode = "still" | "blink" | "think" | "speak";
export function MentorLogo({ className = "h-6", mode = "still" }: { className?: string; mode?: MentorMode }) {
  return (
    <span aria-hidden className={`mentor-logo relative block shrink-0 aspect-square ${className}`} data-mode={mode}>
      <svg viewBox="0 0 100 100" className="h-full w-full" focusable="false">
        {PETALS.map(([r, f, c]) => (
          <g key={c} transform={`rotate(${r} 50 50)`}>
            <g className={`mentor-logo-arm ${c}`}><path className="mentor-logo-petal" d={PET} fill={f} stroke="#063d2a" strokeWidth="3" strokeLinejoin="round" /></g>
          </g>
        ))}
      </svg>
    </span>
  );
}

/** The logo as an icon component, for lists that take a lucide-style `icon` (Ask the Mentor, AI Tutor, Teach me). */
export function MentorGlyph({ className = "h-4 w-4" }: { className?: string }) { return <MentorLogo className={className} />; }
