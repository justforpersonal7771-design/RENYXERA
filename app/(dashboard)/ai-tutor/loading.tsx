import { AiDeskSkeleton } from "@/components/desk/ai-skeleton";

/** Shown while the Tutor loads: the desk's own shape, never a blank page. */
export default function Loading() {
  return <AiDeskSkeleton kind="tutor" />;
}
