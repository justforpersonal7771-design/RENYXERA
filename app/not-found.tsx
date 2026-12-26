import Link from "next/link";
import { PageState, STATE_MAIN, STATE_SOFT } from "@/components/ui/states";

export const metadata = { title: "Page not found · RENYXERA" };

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col justify-center bg-[var(--background)]">
      <PageState mark="404" kicker="Error 404" title="Not" accent="here." line="This page does not exist, or it moved. Your progress is safe.">
        <Link href="/" className={STATE_MAIN}>Go home</Link>
        <Link href="/test-centre/build" className={STATE_SOFT}>Build a test</Link>
      </PageState>
    </main>
  );
}
