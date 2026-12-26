"use client";

import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { PageLoading, PageState, STATE_MAIN, STATE_SOFT } from "@/components/ui/states";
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
    if (!stale) {
      reportError(error, { digest: error.digest, boundary: "dashboard" });
      // The admin console's error list (Operations): path and message only.
      void fetch("/api/client-error", { method: "POST", keepalive: true, body: JSON.stringify({ page: window.location.pathname.slice(0, 120), message: `${error.name}: ${error.message}`.slice(0, 500) }) }).catch(() => {});
    }
    // A new version was deployed while this tab was open — load it instead of erroring.
    if (stale) { if (!reloadForNewVersion()) setReloading(false); return; }
    // Most other load errors clear on a fresh page (a slow or overloaded server, an old tab): reload once, then show the screen.
    if (reloadForNewVersion()) setReloading(true);
  }, [error, stale]);

  if (reloading) return <PageLoading title={stale ? "Updating." : "One moment."} line={stale ? "Loading the latest version." : "Loading the page again."} />;

  return (
    <PageState mark="!" kicker={stale ? "New version" : "Something broke"} title={stale ? "Time to" : "Did not"} accent={stale ? "reload." : "load."}
      line={stale ? "Reload to continue. Your data is saved on this device." : "This page hit an unexpected problem. Your data is safe. Try again, or reload the page."}
      detail={stale ? undefined : (error.digest || error.message || error.name).slice(0, 160)}>
      <button data-no-wipe onClick={() => window.location.reload()} className={STATE_MAIN}><RefreshCw className="h-4 w-4" /> Reload</button>
      {!stale && <button data-no-wipe onClick={() => reset()} className={STATE_SOFT}>Try again</button>}
    </PageState>
  );
}
