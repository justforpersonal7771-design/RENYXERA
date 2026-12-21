import Link from "next/link";

export const metadata = { title: "Page not found · RENYXERA" };

/** Poster-style 404: one big headline, one sentence, two ways out. Follows the theme (light and dark). */
export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-[var(--background)] px-6 py-16 text-[var(--text-primary)]">
      <div className="w-full max-w-3xl">
        <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0f6b4a] dark:text-[#4af5bf]">Error 404</p>
        <h1 className="font-display mt-3 text-[clamp(56px,14vw,140px)] font-extrabold leading-[0.9] tracking-[-0.04em]">
          Not <span className="text-[#0f6b4a] dark:text-[#4af5bf]">here.</span>
        </h1>
        <p className="mt-5 max-w-md text-base text-[var(--text-secondary)]">This page does not exist, or it moved. Your progress is safe.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/" className="inline-flex h-12 items-center border-2 border-[var(--text-primary)] bg-[#0f6b4a] px-6 font-mono text-[12px] font-extrabold uppercase tracking-[0.12em] text-white shadow-[4px_4px_0_var(--text-primary)] transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--text-primary)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">Go home</Link>
          <Link href="/test-centre/build" className="inline-flex h-12 items-center border-2 border-[var(--text-primary)] px-6 font-mono text-[12px] font-extrabold uppercase tracking-[0.12em] text-[var(--text-primary)] hover:bg-[var(--surface-secondary)]">Build a test</Link>
        </div>
      </div>
    </main>
  );
}
