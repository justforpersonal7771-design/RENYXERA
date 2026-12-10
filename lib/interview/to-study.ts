import type { BookNode, Chapter, Topic } from "@/lib/study/schema";

/**
 * Turns one interview document (Markdown) into a Study chapter, so the interview library opens in the real Study lesson shell
 * (outline, tabs, highlights and notes, focus mode). Headings become Study headings; everything between them stays Markdown and is drawn
 * by the interview renderer through `{ t: "x", kind: "md" }` nodes, so tables, run-in-lab code, diagrams and answer panels keep working.
 */
const plain = (s: string) => s.replace(/[`*_]/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").trim();

export function markdownToNodes(body: string): BookNode[] {
  const nodes: BookNode[] = []; let buf: string[] = []; let fence = false;
  const flush = () => { const text = buf.join("\n").trim(); if (text) nodes.push({ t: "x", kind: "md", text }); buf = []; };
  for (const line of body.split("\n")) {
    if (/^```/.test(line)) fence = !fence;
    const m = !fence && /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (m) { flush(); nodes.push({ t: m[1].length === 2 ? "h2" : "h3", text: plain(m[2]) }); } else buf.push(line);
  }
  flush();
  return nodes;
}

export function docToChapter(doc: { id: string; title: string; book_title: string; ord: number; body: string }, extra: { before?: BookNode[]; after?: BookNode[] } = {}): Chapter {
  const topic: Topic = { id: `iv-${doc.id.replace(/[^a-z0-9]+/gi, "-")}`, title: doc.title, no: String(doc.ord + 1), blocks: [], book: [...(extra.before ?? []), ...markdownToNodes(doc.body), ...(extra.after ?? [])] };
  return { id: doc.id, subject: doc.book_title, title: doc.title, syllabus: [], pyqTopic: /$^/, map: { kind: "strip", items: [{ label: doc.title, state: "done" as const }] }, topics: [topic] };
}
