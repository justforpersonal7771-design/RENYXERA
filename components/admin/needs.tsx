"use client";

/** "Needs you" at the top of the admin Home, and Ctrl+K to jump to a section, a learner or a question. */
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight } from "lucide-react";
import { FIELD, LABEL, Panel } from "@/components/admin/ui";
import { useSection } from "@/components/admin/extra";
import type { Need } from "@/app/api/admin/attention/route";

export function NeedsYou({ go }: { go: (section: string) => void }) {
  const { data } = useSection<{ needs: Need[] }>("/api/admin/attention");
  if (!data) return null;
  return (
    <Panel title="Needs you">
      {!data.needs.length ? <p className="text-[13px] text-[var(--text-secondary)]">Nothing is waiting.</p> : (
        <ul className="divide-y divide-[var(--border)]">
          {data.needs.map((n) => (
            <li key={n.id}>
              <button type="button" data-no-wipe onClick={() => go(n.section)} className="flex w-full cursor-pointer items-center gap-3 px-1 py-2 text-left hover:bg-[var(--surface-secondary)]">
                <b className="w-12 font-display text-2xl font-extrabold tabular-nums text-[var(--text-primary)]">{n.count}</b>
                <span className="min-w-0 flex-1 text-[13px] text-[var(--text-primary)]">{n.line}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-primary)]" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}

type Entry = { key: string; label: string; hint: string; run: () => void };

export function Palette({ sections, canFind, go, openLearner, openQuestion, close }: {
  sections: { id: string; label: string }[]; canFind: { learners: boolean; questions: boolean };
  go: (id: string) => void; openLearner: (id: string) => void; openQuestion: (id: string) => void; close: () => void;
}) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const [people, setPeople] = useState<{ q: string; list: { id: string; username: string | null; name: string | null }[] }>({ q: "", list: [] });
  const box = useRef<HTMLInputElement>(null);
  const term = q.trim();

  useEffect(() => { const before = document.activeElement as HTMLElement | null; box.current?.focus(); return () => before?.focus?.(); }, []);
  useEffect(() => {
    if (!canFind.learners || term.length < 2) return;
    const t = setTimeout(async () => {
      const res = await fetch(`/api/admin/learners?q=${encodeURIComponent(term)}`, { cache: "no-store" }).catch(() => null);
      if (res?.ok) setPeople({ q: term, list: (await res.json()).learners.slice(0, 6) });
    }, 300);
    return () => clearTimeout(t);
  }, [term, canFind.learners]);

  const entries: Entry[] = [
    ...sections.filter((s) => !term || s.label.toLowerCase().includes(term.toLowerCase())).map((s) => ({ key: s.id, label: s.label, hint: "Section", run: () => go(s.id) })),
    ...(people.q === term ? people.list : []).map((p) => ({ key: p.id, label: p.name || (p.username ? `@${p.username}` : "No name yet"), hint: "Learner", run: () => openLearner(p.id) })),
    ...(canFind.questions && /^(GATE_|FORGE)/i.test(term) ? [{ key: "question", label: term.toUpperCase(), hint: "Open this question", run: () => openQuestion(term.toUpperCase()) }] : []),
  ];
  const at = Math.min(active, Math.max(0, entries.length - 1));
  const pick = (e: Entry | undefined) => { if (e) { close(); e.run(); } };

  // On the body: the page area is animated, which would otherwise trap a "fixed" box inside the scrolled content.
  return createPortal(
    <div className="fixed inset-0 z-[120] flex items-start justify-center bg-black/55 p-3 pt-[12vh]" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div role="dialog" aria-modal="true" aria-label="Search the admin console" className="w-full max-w-xl border-2 border-[var(--text-primary)] bg-[var(--surface)]">
        <input ref={box} role="combobox" aria-expanded="true" aria-controls="admin-palette" aria-activedescendant={entries[at] ? `pal-${entries[at].key}` : undefined}
          aria-label="Section, learner or question id" placeholder="Section, learner or question id" className={`${FIELD} !h-12 !border-0 !border-b-2 !text-[15px]`} value={q}
          onChange={(e) => { setQ(e.target.value); setActive(0); }}
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
            else if (e.key === "Tab") e.preventDefault();
            else if (e.key === "ArrowDown") { e.preventDefault(); setActive(Math.min(at + 1, entries.length - 1)); }
            else if (e.key === "ArrowUp") { e.preventDefault(); setActive(Math.max(at - 1, 0)); }
            else if (e.key === "Enter") { e.preventDefault(); pick(entries[at]); }
          }} />
        <ul id="admin-palette" role="listbox" className="max-h-[50vh] overflow-y-auto">
          {entries.map((e, i) => (
            <li key={e.key} id={`pal-${e.key}`} role="option" aria-selected={i === at}>
              <button type="button" tabIndex={-1} data-no-wipe onMouseMove={() => setActive(i)} onClick={() => pick(e)} className={`flex w-full cursor-pointer items-center justify-between gap-3 px-3 py-2 text-left ${i === at ? "bg-[var(--text-primary)] text-[var(--background)]" : "text-[var(--text-primary)]"}`}>
                <span className="min-w-0 truncate text-[13px] font-extrabold">{e.label}</span><span className={`${LABEL} ${i === at ? "!text-[var(--background)]" : ""}`}>{e.hint}</span>
              </button>
            </li>
          ))}
          {!entries.length && <li className="px-3 py-3 text-[13px] text-[var(--text-secondary)]">Nothing matches.</li>}
        </ul>
      </div>
    </div>,
    document.body,
  );
}
