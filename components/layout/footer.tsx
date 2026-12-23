import Link from "next/link";
import { RollText } from "@/components/ui/roll-text";
import { INSTAGRAM_URL, TELEGRAM_FOLDER, YOUTUBE_URL } from "@/lib/social";

/**
 * Shown only at the bottom of the dashboard home page (app/(dashboard)/page.tsx) and
 * the public /about page — deliberately not on every screen. Plain and low-contrast
 * so it doesn't compete with the content above it.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-10 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
      <p>© {year} RENYXERA. All rights reserved.</p>
      <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-0">
        {[
          ["/about", "About"],
          ["/pyq", "Previous year questions"],
          ["/gate-cse", "GATE branches"],
          ["/compare", "How we compare"],
          ["/terms", "Terms"],
          ["/privacy", "Privacy"],
          ["/cookies", "Cookies"],
          ["/refunds", "Refunds"],
          ["/disclaimer", "Disclaimer"],
          ["/contact", "Contact"],
        ].map(([href, label]) => (
          <Link key={href} href={href} className="inline-block py-3 hover:text-[var(--text-secondary)] transition-colors">
            <RollText>{label}</RollText>
          </Link>
        ))}
        <a href={TELEGRAM_FOLDER} target="_blank" rel="noopener noreferrer" className="inline-block py-3 hover:text-[var(--text-secondary)] transition-colors"><RollText>Telegram</RollText></a>
        <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="inline-block py-3 hover:text-[var(--text-secondary)] transition-colors"><RollText>YouTube</RollText></a>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-block py-3 hover:text-[var(--text-secondary)] transition-colors"><RollText>Instagram</RollText></a>
      </nav>
    </footer>
  );
}
