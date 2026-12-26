"use client";

import { useEffect, useState } from "react";
import { Loader2, RefreshCw } from "lucide-react";
import { isStaleDeployError, reloadForNewVersion } from "@/lib/stale-deploy";
import { reportError } from "@/lib/monitoring";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const stale = isStaleDeployError(error);
  const [reloading, setReloading] = useState(stale);

  useEffect(() => {
    console.error(error);
    if (!stale) reportError(error, { digest: error.digest, boundary: "dashboard" });
    // A new version was deployed while this tab was open — load it instead of erroring.
    if (stale) { if (!reloadForNewVersion()) setReloading(false); return; }
    // Most other load errors clear on a fresh page (a slow or overloaded server, an old tab): reload once, then show the screen.
    if (reloadForNewVersion()) setReloading(true);
  }, [error, stale]);

  if (reloading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] gap-3 text-center">
        <Loader2 className="w-6 h-6 animate-spin text-[#0f6b4a]" />
        <p className="text-sm font-semibold text-[var(--text-primary)]">{stale ? "Updating to the latest version…" : "Loading the page again…"}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-3 px-4 text-center">
      <h2 className="text-xl font-bold text-[var(--text-primary)]">{stale ? "A new version is available" : "This page did not load"}</h2>
      <p className="text-sm text-[var(--text-secondary)] max-w-md">
        {stale ? "Reload to continue: your data is saved on this device." : "This page hit an unexpected problem. Your data is safe; try again or reload the page."}
      </p>
      {!stale && <p className="font-mono text-[11px] text-[var(--text-muted)] max-w-md break-words">{(error.digest || error.message || error.name).slice(0, 160)}</p>}
      <div className="flex gap-2">
        {!stale && (
          <button onClick={() => reset()} className="px-4 py-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm font-semibold text-[var(--text-primary)] cursor-pointer">Try again</button>
        )}
        <button data-no-wipe onClick={() => window.location.reload()} className="inline-flex items-center gap-1.5 px-4 py-2 border border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--background)] text-sm font-semibold cursor-pointer">
          <RefreshCw className="w-4 h-4" /> Reload
        </button>
      </div>
    </div>
  );
}
