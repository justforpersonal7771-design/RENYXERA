/**
 * The five places of RENYXERA (redesign phase 1, 12 Dec 2026; spec docs/design/APP-REDESIGN-V4.md).
 * Today, Study, Tests, Interview, Clash. Each place lists its own pages; the desktop rail shows them under the active place and the
 * phone shows them as a strip at the top of the screen. URLs are unchanged, so every old link and bookmark still works.
 */
import { BookOpenText, Briefcase, Castle, ClipboardCheck, House, type LucideIcon } from "lucide-react";
import { isReviewPath } from "@/components/layout/review-tabs";
import { isTestCentrePath } from "@/lib/test-centre/brand";
import { isToolPath, TOOLS_HOME } from "@/lib/seo/tools";
import { isCitadelPath } from "@/lib/citadel/brand";

export type NavPage = { label: string; href: string; on: (p: string, q: URLSearchParams) => boolean };
export type Destination = { id: "today" | "study" | "tests" | "interview" | "clash"; label: string; href: string; icon: LucideIcon; on: (p: string) => boolean; pages: NavPage[]; gated?: boolean };

const starts = (p: string, ...xs: string[]) => xs.some((x) => p === x || p.startsWith(x + "/"));

export const DESTINATIONS: Destination[] = [
  {
    id: "today", label: "Today", href: "/", icon: House,
    on: (p) => p === "/" || starts(p, "/calendar", "/analytics", "/profile", "/pro"),
    pages: [
      { label: "Overview", href: "/", on: (p) => p === "/" },
      { label: "Planner", href: "/calendar", on: (p) => starts(p, "/calendar") },
      { label: "Analytics", href: "/analytics", on: (p) => starts(p, "/analytics") },
    ],
  },
  {
    id: "study", label: "Study", href: "/study", icon: BookOpenText,
    on: (p) => starts(p, "/study", "/ai-mentor", "/ai-tutor", "/downloads", "/terms", "/browse", "/ga-lessons", "/topics", "/syllabus", "/gate-cs-syllabus") || isReviewPath(p) || starts(p, "/revision"),
    pages: [
      { label: "Library", href: "/study", on: (p) => starts(p, "/study", "/ga-lessons") },
      { label: "Review", href: "/mistakes", on: (p) => isReviewPath(p) || starts(p, "/revision") },
      { label: "AI Desk", href: "/ai-mentor", on: (p) => starts(p, "/ai-mentor", "/ai-tutor") },
      { label: "Browse topics", href: "/browse", on: (p) => starts(p, "/browse", "/topics") },
      { label: "Downloads", href: "/downloads", on: (p) => starts(p, "/downloads") },
      { label: "Glossary", href: "/terms", on: (p) => starts(p, "/terms") },
    ],
  },
  {
    id: "tests", label: "Tests", href: "/test-centre", icon: ClipboardCheck,
    on: (p) => (isTestCentrePath(p) && !starts(p, "/challenge")) || starts(p, "/pyq", "/forge") || isToolPath(p) || p === TOOLS_HOME,
    pages: [
      { label: "Overview", href: "/test-centre", on: (p) => p === "/test-centre" },
      { label: "Build a test", href: "/test-centre/build", on: (p) => starts(p, "/test-centre/build", "/setup", "/exam", "/forge") },
      { label: "Mocks", href: "/test-centre/mocks", on: (p) => starts(p, "/test-centre/mocks", "/mocks", "/fresh-mock") },
      { label: "Practice", href: "/test-centre/practice", on: (p) => starts(p, "/test-centre/practice", "/checkpoint") },
      { label: "PYQs", href: "/pyq", on: (p) => starts(p, "/pyq") },
      { label: "History", href: "/test-centre/history", on: (p) => starts(p, "/test-centre/history") },
      { label: "Tools", href: TOOLS_HOME, on: (p) => p === TOOLS_HOME || isToolPath(p) },
    ],
  },
  {
    id: "interview", label: "Interview", href: "/interview", icon: Briefcase, gated: true,
    on: (p) => starts(p, "/interview", "/interview-cards"),
    pages: [
      { label: "Today", href: "/interview", on: (p) => p === "/interview" },
      { label: "Library", href: "/interview/read", on: (p) => starts(p, "/interview/read", "/interview/learn") },
      { label: "Drill", href: "/interview/practise", on: (p) => starts(p, "/interview/practise", "/interview-cards", "/interview/lab", "/interview/sql") },
      { label: "Mock Room", href: "/interview/tutor?mode=mock", on: (p) => starts(p, "/interview/tutor") },
      { label: "Stories", href: "/interview/kit", on: (p) => starts(p, "/interview/kit") },
      { label: "Review", href: "/interview/progress", on: (p) => starts(p, "/interview/progress", "/interview/notes") },
      { label: "Last night", href: "/interview/last-moments", on: (p) => starts(p, "/interview/last-moments") },
    ],
  },
  {
    id: "clash", label: "Clash", href: "/citadel-clash", icon: Castle,
    on: (p) => isCitadelPath(p) || starts(p, "/challenge"),
    pages: [],
  },
];

export const destinationOf = (p: string): Destination | undefined => DESTINATIONS.find((d) => d.id !== "today" && d.on(p)) ?? (DESTINATIONS[0].on(p) ? DESTINATIONS[0] : undefined);
