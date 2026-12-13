import { WORDMARK_H, WORDMARK_LETTERS, WORDMARK_VIEWBOX, WORDMARK_W } from "./wordmark-paths";

/**
 * The RENYXERA wordmark as live text instead of the old raster PNG. The PNG was a
 * low-res, slightly jagged export in a blocky display face that matched nothing else in
 * the app; this is set in Bruno Ace SC (used only for the product name, so it stands
 * apart from the UI type), stays crisp at any size,
 * follows the theme automatically, and keeps the brand ribbon gradient on "ERA".
 * Server-safe (no hooks), so it renders in the very first HTML paint.
 */
export function Wordmark({ className = "", size = "md" }: { className?: string; size?: "sm" | "md" | "lg" | "xl" }) {
  const sizes = {
    sm: "text-lg",
    md: "text-[25px]",
    lg: "text-[28px]",
    xl: "text-5xl sm:text-6xl",
  } as const;
  return (
    <span
      aria-label="RENYXERA"
      className={`font-brand font-normal tracking-[0.04em] leading-none select-none whitespace-nowrap ${sizes[size]} ${className}`}
    >
      <span aria-hidden="true" className="text-[var(--text-primary)]">RENYX</span>
      <span aria-hidden="true" className="wordmark-era bg-gradient-to-r from-[#0f6b4a] to-[#3fcf95] bg-clip-text text-transparent">
        ERA
      </span>
    </span>
  );
}

/** The RENYXERA mark (owner's art, redrawn as vector, 13 Dec 2026): an R made of two leaves, forest green above and mint below, on a deep ink body whose right
 *  side is cut by the open notch of the R. Public copies: /brand/renyxera-mark.svg and a 1920px PNG. In dark mode the ink body lifts a step so it stays visible.
 *  Animation-ready: mode "hover" (the two leaves trade colours on hover; also happens inside .brand-chip / .logo-fx), mode "load" (the leaves keep trading colours while loading). */
export function BrandMark({ className = "h-8 w-8", mode = "still" }: { className?: string; mode?: "still" | "hover" | "load" }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" data-mode={mode} className={`brand-mark shrink-0 ${className}`}>
      <path className="brand-body fill-[#04170f] dark:fill-[#0f2c20]" d="M0 0H100V17C100 33 87 48 70 48H75C90 49 100 62 100 76V100H0Z" />
      <path className="brand-leaf-top" fill="#067f58" d="M75 0H100V17C100 33 87 48 70 48H30C22 48 16 51 12 55L54 11C61 4 68 0 75 0Z" />
      <path className="brand-leaf-low" fill="#4af5bf" d="M0 100V75C0 60 12 48 28 48H75L24 100Z" />
    </svg>
  );
}

/** The RENYXERA nameplate (13 Dec 2026, owner's picks): the owner's own lettering with no background, full height of the logo, ending in the logo.
 *  On load the logo is alone; the plate then opens from behind it, so the logo slides right while each letter rolls up (dark green, light green, text colour: the
 *  "reel"). With `closing` (the first-load splash) two flat colour bands then sweep across the word and erase it, and the plate slides back left. The two leaves
 *  swap colours with the roll. No glow, no blur. Below 640px only the logo shows. Server-safe, CSS only (.brand-plate in app/globals.css). */
export function BrandPlate({ className = "", size = "md", closing = false }: { className?: string; size?: "md" | "lg" | "xl"; closing?: boolean }) {
  const G = Math.ceil(WORDMARK_H) + 4;
  const W = Math.ceil(WORDMARK_W);
  return (
    <span aria-label="RENYXERA" className={`brand-plate ${size} ${closing ? "closing" : ""} ${className}`}>
      <span aria-hidden="true" className="bp-slab">
        <span className="bp-clip">
          <span className="bp-text">
            <svg viewBox={WORDMARK_VIEWBOX} focusable="false" className="bp-svg">
              {closing && (
                <defs>
                  <clipPath id="rx-bp-letters">
                    {WORDMARK_LETTERS.map((d, i) => <path key={i} clipRule="evenodd" d={d} />)}
                  </clipPath>
                </defs>
              )}
              <g className="bp-er">
                {WORDMARK_LETTERS.map((d, i) => (
                  <g key={i} className="bp-rl" style={{ ["--i" as string]: i }}>
                    {[[-2, "#067f58"], [-1, "#4af5bf"], [0, "var(--bp-tx)"]].map(([k, c]) => (
                      <g key={String(k)} transform={`translate(0 ${(k as number) * G})`}><path fillRule="evenodd" style={{ fill: c as string }} d={d} /></g>
                    ))}
                  </g>
                ))}
              </g>
              {closing && (
                <g clipPath="url(#rx-bp-letters)">
                  <rect className="bp-sw s1" x={W} y={-4} width={W + 80} height={Math.ceil(WORDMARK_H) + 8} fill="#4af5bf" />
                  <rect className="bp-sw s2" x={W} y={-4} width={W + 80} height={Math.ceil(WORDMARK_H) + 8} fill="#067f58" />
                </g>
              )}
            </svg>
          </span>
        </span>
      </span>
      <BrandMark className="bp-mark" />
    </span>
  );
}

/** The product name inside running text ("RENYXERA is your study engine…"), set in the
 *  brand face like the logo so it stands out from the sentence around it. `onDark`
 *  keeps "RENYX" white on dark surfaces such as the dashboard hero. */
export function BrandName({ onDark = false, className = "" }: { onDark?: boolean; className?: string }) {
  return (
    <span aria-label="RENYXERA" className={`font-brand font-normal tracking-[0.04em] text-[0.95em] whitespace-nowrap ${className}`}>
      <span aria-hidden="true" className={onDark ? "text-white" : "text-[var(--text-primary)]"}>RENYX</span>
      <span aria-hidden="true" className="bg-gradient-to-r from-[#3fcf95] to-[#7ff0c0] bg-clip-text text-transparent">ERA</span>
    </span>
  );
}

/** The logo mark with the navbar's hover effect (.logo-fx: halo, ripple, 3D spin) —
 *  used wherever the logo appears so it behaves the same across the app. Put it inside
 *  a link/button that carries the `logo-fx` class, or pass `standalone` to add it here. */
export function LogoMarkFx({ className = "h-8 w-8", standalone = false }: { className?: string; standalone?: boolean }) {
  return (
    <span className={`${standalone ? "logo-fx " : ""}logo-mark relative inline-flex items-center justify-center shrink-0`}>
      <span className="logo-halo" aria-hidden="true" />
      <span className="logo-ripple" aria-hidden="true" />
      <span className="logo-spin relative drop-shadow-[0_4px_14px_rgba(15,107,74,0.35)]">
        <BrandMark className={className} />
      </span>
    </span>
  );
}
