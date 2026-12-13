import { redirect } from "next/navigation";

/** Practice and Flashcards are no longer separate doors: a test built in Build a test covers them (13 Dec 2026). Old links land on Build a test. */
export default function PracticeRedirect() {
  redirect("/test-centre/build");
}
