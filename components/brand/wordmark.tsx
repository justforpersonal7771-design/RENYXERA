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
      <span aria-hidden="true" className="wordmark-era bg-gradient-to-r from-[#06c2fb] via-[#5b21e0] to-[#dd42fb] bg-clip-text text-transparent dark:from-[#5edcff] dark:via-[#8b5cf6] dark:to-[#e879f9]">
        ERA
      </span>
    </span>
  );
}

/** The RENYXERA mark: an R cut from blocks that together fill an invisible square (the square is never drawn).
 *  Ink stem, forest bowl, bright leg; colours follow the theme tokens, so no light/dark image swap. */
export function BrandMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false" className={`shrink-0 ${className}`}>
      <rect x="0" y="0" width="13" height="40" fill="var(--rx-ink, #0e1a14)" />
      <path d="M15 0H29a11 11 0 0 1 0 22H15Z" fill="var(--rx-acc, #0f6b4a)" />
      <path d="M17 24H27L40 40H30Z" fill="var(--rx-ink, #0e1a14)" />
      <path d="M32 24H40V34Z" fill="#3fcf95" />
      <rect x="15" y="24" width="0" height="0" />
    </svg>
  );
}

/** The product name inside running text ("RENYXERA is your study engine…"), set in the
 *  brand face like the logo so it stands out from the sentence around it. `onDark`
 *  keeps "RENYX" white on dark surfaces such as the dashboard hero. */
export function BrandName({ onDark = false, className = "" }: { onDark?: boolean; className?: string }) {
  return (
    <span aria-label="RENYXERA" className={`font-brand font-normal tracking-[0.04em] text-[0.95em] whitespace-nowrap ${className}`}>
      <span aria-hidden="true" className={onDark ? "text-white" : "text-[var(--text-primary)]"}>RENYX</span>
      <span aria-hidden="true" className="bg-gradient-to-r from-[#5edcff] via-[#a78bfa] to-[#f0abfc] bg-clip-text text-transparent">ERA</span>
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
      <span className="logo-spin relative drop-shadow-[0_4px_14px_rgba(79,70,229,0.35)]">
        <BrandMark className={className} />
      </span>
    </span>
  );
}
