/**
 * The past-paper questions tagged to a chapter row (lib/study/pyq-chapter-map.json). The Contents sheet counts these, and the
 * "Real GATE questions" panel in a lesson lists exactly these, so the number a student reads is the number they can open.
 * Returns null for books that have no tags yet (the panel then falls back to the chapter's topic pattern).
 */
import tagFile from "./pyq-chapter-map.json";
import { CS_SHELF } from "./catalog";

const TAGS = tagFile as unknown as { book: string; books?: string[]; map: Record<string, string> };
const TAGGED_BOOKS = TAGS.books ?? [TAGS.book];

export function taggedQuestionIds(href: string | undefined): string[] | null {
  if (!href) return null;
  const book = CS_SHELF.find((b) => b.chapters.some((c) => c.href === href));
  if (!book || !TAGGED_BOOKS.includes(book.id)) return null;
  const ch = book.chapters.find((c) => c.href === href);
  const row = ch?.tag ?? ch?.id;
  return Object.entries(TAGS.map).filter(([, r]) => r === row).map(([q]) => q);
}

/** The book id and tag key of a chapter page, used to ask for its Forge practice questions. */
export function chapterTagKey(href: string | undefined): { book: string; chapter: string } | null {
  if (!href) return null;
  const book = CS_SHELF.find((b) => b.chapters.some((c) => c.href === href));
  const ch = book?.chapters.find((c) => c.href === href);
  return book && ch ? { book: book.id, chapter: ch.tag ?? ch.id } : null;
}
