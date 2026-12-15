/** Readiness is one honest number built only from what you have done. No guesses, no invented data. */
export type ReadinessInput = { lessonsPct: number; mockAvg: number | null; cardsDue: number; stories: number; intro: boolean; accuracy: number | null };
export type ReadinessPart = { key: string; label: string; weight: number; value: number; note: string };

export function readiness(i: ReadinessInput): { score: number; parts: ReadinessPart[] } {
  const parts: ReadinessPart[] = [
    { key: "lessons", label: "Lessons read", weight: 35, value: i.lessonsPct, note: `${Math.round(i.lessonsPct)}% of the library` },
    { key: "mock", label: "Mock rounds", weight: 25, value: i.mockAvg == null ? 0 : i.mockAvg * 10, note: i.mockAvg == null ? "No round yet" : `${i.mockAvg.toFixed(1)} out of 10` },
    { key: "drill", label: "Drill accuracy", weight: 15, value: i.accuracy ?? 0, note: i.accuracy == null ? "No drill yet" : `${Math.round(i.accuracy)}% right` },
    { key: "stories", label: "Stories and intro", weight: 20, value: Math.min(100, (i.stories / 4) * 80 + (i.intro ? 20 : 0)), note: `${i.stories} of 4 stories${i.intro ? ", intro written" : ""}` },
    { key: "cards", label: "Cards up to date", weight: 5, value: i.cardsDue === 0 ? 100 : Math.max(0, 100 - i.cardsDue * 4), note: i.cardsDue ? `${i.cardsDue} due` : "none due" },
  ];
  const score = Math.round(parts.reduce((a, p) => a + (p.value * p.weight) / 100, 0));
  return { score, parts };
}

/** What kind of week you are in, from the days left. The plan text on Today follows it. */
export type Phase = { id: "build" | "practise" | "polish" | "eve" | "day"; label: string; line: string };
export function phaseFor(days: number | null): Phase {
  if (days == null) return { id: "build", label: "Build", line: "Set your interview date and every screen paces itself to it." };
  if (days <= 0) return { id: "day", label: "Interview day", line: "No new topics. Intro aloud once, water, leave early." };
  if (days === 1) return { id: "eve", label: "The eve", line: "Revision only. Open Last night, sleep before midnight." };
  if (days <= 3) return { id: "polish", label: "Polish", line: "Mocks and your weakest topics. No new books." };
  if (days <= 14) return { id: "practise", label: "Practise", line: "Half reading, half mocks. Fix what the mocks expose." };
  return { id: "build", label: "Build", line: "Read the most-asked lessons first. One mock a week keeps you honest." };
}
