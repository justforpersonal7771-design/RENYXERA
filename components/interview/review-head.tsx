"use client";

/** Header shared by the two Review views: the fix list (/interview/progress) and the notebook (/interview/notes). Poster title, then two tabs. */
import Link from "next/link";
import type { ReactNode } from "react";
import { EdHead } from "@/components/ui/editorial";

export function ReviewHead({ on, summary, mistakes, notes, tools }: { on: "fix" | "notes"; summary: ReactNode; mistakes?: number; notes?: number; tools?: ReactNode }) {
  return (
    <section aria-label="Review" className="ed">
      <EdHead meta={["Interview Studio · Review", on === "fix" ? "What to fix, weakest first" : "Notes you saved from lessons"]} line1={on === "fix" ? "Fix it once," : "Your notes,"} line2={<><em>{on === "fix" ? "keep it fixed." : "in one place."}</em></>} sub={typeof summary === "string" ? summary : undefined}>
        {typeof summary !== "string" && <p className="ed-sub">{summary}</p>}
      </EdHead>
      <div className="ivp-parts" style={{ position: "static" }}>
        <Link href="/interview/progress" aria-current={on === "fix" ? "page" : undefined} className="ivp-chip"><span>Fix list</span>{mistakes != null ? <b>{mistakes}</b> : null}</Link>
        <Link href="/interview/notes" aria-current={on === "notes" ? "page" : undefined} className="ivp-chip"><span>Notebook</span>{notes != null ? <b>{notes}</b> : null}</Link>
        {tools && <div className="ivp-tools ml-auto flex flex-wrap items-center gap-2 px-3 py-1.5">{tools}</div>}
      </div>
    </section>
  );
}
