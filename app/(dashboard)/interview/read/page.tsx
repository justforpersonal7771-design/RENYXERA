"use client";

/**
 * Interview Studio: the Library (role, then book, then lessons ranked by how often they are asked) and, with ?doc=, one lesson.
 * The list lives in components/interview/iv-library-view.tsx and the lesson in components/interview/iv-lesson.tsx.
 */
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { IvLesson } from "@/components/interview/iv-lesson";
import { IvLibraryView } from "@/components/interview/iv-library-view";

function Reader() {
  const sp = useSearchParams();
  const doc = sp.get("doc");
  return doc ? <IvLesson key={doc} id={doc} /> : <IvLibraryView track={sp.get("track")} book={sp.get("book")} part={sp.get("part")} />;
}
export default function ReadPage() { return <Suspense fallback={null}><Reader /></Suspense>; }
