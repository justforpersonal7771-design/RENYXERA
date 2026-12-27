import { notFound } from "next/navigation";

// A developer check of the question bank: available on a local server, "not found" on the live site.
export default function DiagnosticsLayout({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === "production") notFound();
  return children;
}
