/** The AI desk while it loads: the same rail, header and rows as the real screen, so moving between Mentor and Tutor never shows a blank page. */
export function AiDeskSkeleton({ kind }: { kind: "mentor" | "tutor" }) {
  const bar = "bg-[var(--text-primary)]/10";
  return (
    <div className="ai-skel flex min-h-0 flex-1 gap-0 border-2 border-[var(--text-primary)] bg-[var(--surface)]" role="status" aria-busy="true">
      <span className="sr-only">Loading</span>
      <aside className="hidden w-[284px] shrink-0 flex-col gap-3 border-r-2 border-[var(--text-primary)] bg-[var(--surface-secondary)] p-3 lg:flex">
        <div className={`h-10 ${bar} animate-pulse`} /><div className={`h-9 ${bar} animate-pulse`} />
        {[0, 1, 2, 3, 4].map((i) => <div key={i} className={`h-4 ${bar} animate-pulse`} style={{ width: `${88 - i * 9}%` }} />)}
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center gap-3 border-b-2 border-[var(--text-primary)] px-4 py-3"><div className={`h-9 w-9 ${bar}`} /><div className="flex-1 space-y-2"><div className={`h-4 w-1/3 ${bar} animate-pulse`} /><div className={`h-3 w-1/2 ${bar} animate-pulse`} /></div></div>
        <div className="grid flex-1 content-start gap-3 p-4 sm:grid-cols-2">
          {Array.from({ length: kind === "tutor" ? 6 : 3 }).map((_, i) => <div key={i} className={`h-20 border-2 border-[var(--text-primary)]/20 ${bar} animate-pulse`} />)}
        </div>
      </div>
    </div>
  );
}
