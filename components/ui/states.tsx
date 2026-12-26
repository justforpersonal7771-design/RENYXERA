/**
 * The app's loading, not-found and failed screens (Swiss Poster + Forest). One place, so no screen is ever a bare line of text.
 * Loading shapes use the surrounding text colour, so they sit correctly inside the Battles and Interview themes too.
 */
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

const SQUARE = "block h-2.5 w-2.5 animate-pulse motion-reduce:animate-none";

/** Three squares in the brand colours and a label. Inline, so it can sit inside any line or panel. */
export function Loading({ label = "Loading", rows = 0, className = "" }: { label?: string; rows?: number; className?: string }) {
  return (
    <span className={`block w-full ${className}`} role="status" aria-busy="true">
      <span className="flex items-center gap-3">
        <span aria-hidden className="flex gap-1">
          <span className={`${SQUARE} bg-current`} />
          <span className={`${SQUARE} bg-[#0f6b4a] dark:bg-[#4af5bf]`} style={{ animationDelay: "180ms" }} />
          <span className={`${SQUARE} bg-current`} style={{ animationDelay: "360ms" }} />
        </span>
        <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.14em] opacity-70">{label}</span>
      </span>
      {rows > 0 && (
        <span aria-hidden className="mt-4 block border-t-2 border-current/80">
          {Array.from({ length: rows }, (_, i) => (
            <span key={i} className="flex items-center gap-4 border-b border-current/15 py-4">
              <span className="h-8 w-8 shrink-0 animate-pulse bg-current/10 motion-reduce:animate-none" style={{ animationDelay: `${i * 120}ms` }} />
              <span className="flex-1 space-y-2">
                <span className="block h-3 animate-pulse bg-current/15 motion-reduce:animate-none" style={{ width: `${62 - (i % 3) * 14}%`, animationDelay: `${i * 120}ms` }} />
                <span className="block h-2.5 animate-pulse bg-current/10 motion-reduce:animate-none" style={{ width: `${88 - (i % 4) * 11}%`, animationDelay: `${i * 120}ms` }} />
              </span>
            </span>
          ))}
        </span>
      )}
    </span>
  );
}

/** A whole screen that is still loading: a headline, what is happening, and the page's shape. */
export function PageLoading({ title, line }: { title: string; line?: string }) {
  return (
    <div className="flex min-h-[70vh] w-full flex-col justify-center gap-6 bg-[var(--background)] px-4 py-10 text-[var(--text-primary)] sm:px-8">
      <div>
        <h2 className="font-display text-[clamp(32px,6vw,72px)] font-extrabold leading-[0.95] tracking-[-0.04em]">{title}</h2>
        {line && <p className="mt-3 text-[15px] text-[var(--text-secondary)]">{line}</p>}
      </div>
      <Loading rows={4} />
    </div>
  );
}

const ACTION = "inline-flex h-12 cursor-pointer items-center gap-2 rounded-none border-2 border-[var(--text-primary)] px-6 font-mono text-[12px] font-extrabold uppercase tracking-[0.12em] transition-[transform,box-shadow] duration-150 motion-reduce:transition-none";
export const STATE_MAIN = `${ACTION} bg-[#0f6b4a] text-white shadow-[4px_4px_0_var(--text-primary)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--text-primary)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none`;
export const STATE_SOFT = `${ACTION} bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--surface-secondary)]`;

const PLACES = [
  { href: "/", label: "Home" },
  { href: "/test-centre", label: "Test Centre" },
  { href: "/study", label: "Study" },
  { href: "/ai-desk", label: "AI Desk" },
];

/** Not found, failed, or missing: a large mark on ink, what happened, the way out, and the main places. */
export function PageState({ mark, kicker, title, accent, line, detail, children, places = true }: {
  mark: string; kicker: string; title: string; accent: string; line: string; detail?: string; children?: ReactNode; places?: boolean;
}) {
  return (
    <div className="w-full p-3 text-[var(--text-primary)] sm:p-5">
      <div className="grid min-h-[68vh] w-full border-2 border-[var(--text-primary)] bg-[var(--surface)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div aria-hidden className="relative flex min-h-44 items-end overflow-hidden border-b-2 border-[var(--text-primary)] bg-[#0e1a14] p-5 lg:border-b-0 lg:border-r-2 lg:p-8">
          <span className="absolute right-0 top-0 h-16 w-16 bg-[#4af5bf] lg:h-24 lg:w-24" />
          <span className="absolute right-16 top-16 h-16 w-16 bg-[#0f6b4a] lg:right-24 lg:top-24 lg:h-24 lg:w-24" />
          <span className="font-display text-[clamp(96px,17vw,260px)] font-extrabold leading-[0.8] tracking-[-0.06em] text-[#f0eee3]">{mark}</span>
        </div>
        <div className="flex min-w-0 flex-col justify-between gap-10 p-5 lg:p-10">
          <div>
            <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0f6b4a] dark:text-[#4af5bf]">{kicker}</p>
            <h1 className="font-display mt-3 text-[clamp(44px,7vw,112px)] font-extrabold leading-[0.9] tracking-[-0.045em]">
              {title} <span className="text-[#0f6b4a] dark:text-[#4af5bf]">{accent}</span>
            </h1>
            <p className="mt-5 max-w-[52ch] text-base text-[var(--text-secondary)]">{line}</p>
            {detail && <p className="mt-3 max-w-[60ch] break-words font-mono text-[11px] text-[var(--text-muted)]">{detail}</p>}
            {children && <div className="mt-8 flex flex-wrap gap-4">{children}</div>}
          </div>
          {places && (
            <nav aria-label="Main places" className="border-t-2 border-[var(--text-primary)]">
              <ul className="grid sm:grid-cols-2">
                {PLACES.map((p, i) => (
                  <li key={p.href} className="border-b border-[var(--border)]">
                    <Link href={p.href} className="group flex items-center gap-3 py-3 font-bold">
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">0{i + 1}</span>{p.label}
                      <ArrowRight aria-hidden className="ml-auto mr-4 h-4 w-4 transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transition-none" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
