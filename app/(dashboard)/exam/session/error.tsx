"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { PageState, STATE_MAIN, STATE_SOFT } from "@/components/ui/states";

export default function ErrorExamSession({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  useEffect(() => {
    // Optionally log the error to an error reporting service
    console.error("Exam Session Error:", error);
  }, [error]);

  return (
    <PageState mark="!" kicker="Exam screen" title="Could not" accent="open." places={false}
      line="The exam screen failed to draw. Your progress is saved up to the last question you touched.">
      <button data-no-wipe onClick={() => reset()} className={STATE_MAIN}>Try again</button>
      <button data-no-wipe onClick={() => router.push("/")} className={STATE_SOFT}>Return home</button>
    </PageState>
  );
}
