"use client";

/** The one live announcement from the admin console, above the page. Closing it hides that one on this device. */
import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

const KEY = "renyxera:announcement-closed";

export function AnnouncementBar() {
  const [a, setA] = useState<{ id: number; body: string; link: string | null } | null>(null);
  useEffect(() => {
    // Asked a moment after the page, so it never competes with first paint.
    const t = setTimeout(() => {
      fetch("/api/announcement").then((r) => r.json()).then((d) => {
        try { if (d.announcement && localStorage.getItem(KEY) !== String(d.announcement.id)) setA(d.announcement); } catch { setA(d.announcement); }
      }).catch(() => {});
    }, 1500);
    return () => clearTimeout(t);
  }, []);
  if (!a) return null;
  return (
    <aside aria-label="Announcement" className="mb-3 flex items-center gap-3 border-2 border-[var(--text-primary)] border-l-[8px] bg-[var(--surface)] px-3 py-2">
      <p className="min-w-0 flex-1 text-[13px] font-semibold text-[var(--text-primary)]">{a.body}</p>
      {a.link && <Link href={a.link} className="shrink-0 font-mono text-[11px] font-extrabold uppercase tracking-[0.1em] text-[var(--text-primary)] underline">Open</Link>}
      <button type="button" aria-label="Close announcement" onClick={() => { try { localStorage.setItem(KEY, String(a.id)); } catch {} setA(null); }} className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center text-[var(--text-primary)]"><X className="h-4 w-4" aria-hidden /></button>
    </aside>
  );
}
