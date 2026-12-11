"use client";

import "./studio.css";
import type { ReactNode } from "react";

/**
 * Interview frame. Its places (Today, Library, Drill, Mock Room, Stories, Review, Last night) are in the app rail and the phone strip
 * (lib/nav/destinations.ts), so this only sets the Interview look (components/interview/studio.css) around the page.
 */
export function IvShell({ children }: { children: ReactNode }) {
  return <div className="iv-studio mb-6 w-full p-2 sm:p-3">{children}</div>;
}
