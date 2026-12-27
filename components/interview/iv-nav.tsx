"use client";

import "./studio.css";
import { Suspense, type ReactNode } from "react";


/**
 * Interview Studio shell: its own world (components/interview/studio.css), not Study's.
 * Seven places named by what you do. Desktop: a quiet rail with the countdown on top; inside a lesson it folds to icons
 * so the reader keeps the width. Phones: a segmented strip. Design notes: docs/design/INTERVIEW-STUDIO-V3.md.
 */
function Shell({ children }: { children: ReactNode }) {
  return <div className="iv-studio mb-6 w-full px-4 py-2 sm:p-3"><div className="min-w-0">{children}</div></div>;
}

export function IvShell({ children }: { children: ReactNode }) { return <Suspense fallback={<div className="w-full">{children}</div>}><Shell>{children}</Shell></Suspense>; }
