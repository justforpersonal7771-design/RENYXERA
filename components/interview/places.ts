import { BookOpenText, ChartNoAxesColumn, Dumbbell, House, Mic, Moon, NotebookPen, Route, type LucideIcon } from "lucide-react";

/** The eight places of the Interview Studio, named by what you do. Shared by the top bar tabs. */
export type Place = { id: string; label: string; href: string; icon: LucideIcon; match: (p: string) => boolean };
export const PLACES: Place[] = [
  { id: "today", label: "Today", href: "/interview", icon: House, match: (p) => p === "/interview" },
  { id: "library", label: "Library", href: "/interview/read", icon: BookOpenText, match: (p) => p.startsWith("/interview/learn") || p.startsWith("/interview/read") },
  { id: "drill", label: "Drill", href: "/interview/practise", icon: Dumbbell, match: (p) => p.startsWith("/interview/practise") || p.startsWith("/interview-cards") || p.startsWith("/interview/lab") || p.startsWith("/interview/sql") },
  { id: "mock", label: "Mock Room", href: "/interview/tutor?mode=mock", icon: Mic, match: (p) => p.startsWith("/interview/tutor") },
  { id: "stories", label: "Stories", href: "/interview/kit", icon: NotebookPen, match: (p) => p.startsWith("/interview/kit") },
  { id: "playbook", label: "Playbook", href: "/interview/playbook", icon: Route, match: (p) => p.startsWith("/interview/playbook") },
  { id: "review", label: "Review", href: "/interview/progress", icon: ChartNoAxesColumn, match: (p) => p.startsWith("/interview/progress") || p.startsWith("/interview/notes") },
  { id: "night", label: "Last night", href: "/interview/last-moments", icon: Moon, match: (p) => p.startsWith("/interview/last-moments") },
];


export const ivCurrent = (path: string) => PLACES.find((r) => r.id !== "today" && r.match(path)) ?? PLACES[0];
