"use client";

/** A compact code compiler for the floating window beside a lesson: pick a language, run, read the output. Same free runner as the Code lab page. */
import { useEffect, useState } from "react";
import { Loader2, Play } from "lucide-react";
import { CustomDropdown } from "@/components/ui/custom-dropdown";
import { ivPost } from "@/components/interview/interview-gate";

const LANGS = { cpp: "C++17", csharp: "C#", python: "Python", javascript: "JavaScript", typescript: "TypeScript" } as const;
type Lang = keyof typeof LANGS;
const STARTER: Record<Lang, string> = {
  cpp: '#include <iostream>\nint main() {\n  std::cout << "Hello\\n";\n}\n',
  csharp: 'using System;\nclass P {\n  static void Main() {\n    Console.WriteLine("Hello");\n  }\n}\n',
  python: 'print("Hello")\n', javascript: 'console.log("Hello");\n', typescript: 'const x: number = 1;\nconsole.log("Hello", x);\n',
};
type Out = { exit: number; compileError: string; stdout: string; stderr: string } | { error: string };

export function IvCodePanel({ seed }: { seed?: { lang: string; code: string; key: string } | null }) {
  const [lang, setLang] = useState<Lang>("python");
  const [code, setCode] = useState(STARTER.python);
  const [stdin, setStdin] = useState("");
  const [out, setOut] = useState<Out | null>(null);
  const [busy, setBusy] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- a "Run in compiler" click on a code block hands its code over
  useEffect(() => { if (seed && seed.lang in LANGS) { setLang(seed.lang as Lang); setCode(seed.code); setOut(null); } }, [seed]);
  const run = async () => {
    setBusy(true); setOut(null);
    try {
      const r = await fetch("/api/interview/run", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lang, code, stdin }) });
      const d = (await r.json()) as Out; setOut(d);
      if ("exit" in d) void ivPost({ attempt: { kind: "code", id: `free:${lang}`, ok: d.exit === 0, detail: { lang, exit: d.exit, err: (d.compileError || d.stderr).slice(0, 300) } } });
    } catch { setOut({ error: "Could not reach the runner." }); } finally { setBusy(false); }
  };
  const onKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") { e.preventDefault(); const t = e.currentTarget, s = t.selectionStart; setCode(code.slice(0, s) + "  " + code.slice(t.selectionEnd)); requestAnimationFrame(() => { t.selectionStart = t.selectionEnd = s + 2; }); }
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); void run(); }
  };
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
<CustomDropdown className="flex-1" value={lang} onChange={(v) => { const l = v as Lang; setLang(l); setCode(STARTER[l]); setOut(null); }} options={(Object.keys(LANGS) as Lang[]).map((l) => ({ label: LANGS[l], value: l }))} />
        <button type="button" onClick={() => void run()} disabled={busy} className="btn-main !h-9 text-sm">{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}Run</button>
      </div>
      <textarea value={code} onChange={(e) => setCode(e.target.value)} onKeyDown={onKey} spellCheck={false} aria-label="Code editor" className="h-44 w-full resize-y rounded-xl border-2 border-[var(--border)] bg-[var(--surface-secondary)] p-3 font-mono text-[13px] leading-relaxed outline-none" />
      <input value={stdin} onChange={(e) => setStdin(e.target.value)} placeholder="Optional input (stdin)" aria-label="Standard input" className="h-9 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] px-3 text-sm" />
      <div className="max-h-48 min-h-16 overflow-auto rounded-xl bg-[var(--surface-secondary)] p-3 font-mono text-[13px]" aria-live="polite">
        {busy && <p>Running…</p>}
        {out && "error" in out && <p className="text-rose-600">{out.error}</p>}
        {out && "exit" in out && (<>
          {out.compileError && <pre className="whitespace-pre-wrap text-rose-600">{out.compileError}</pre>}
          {out.stdout && <pre className="whitespace-pre-wrap">{out.stdout}</pre>}
          {out.stderr && <pre className="whitespace-pre-wrap text-rose-600">{out.stderr}</pre>}
          {!out.compileError && !out.stdout && !out.stderr && <p className="text-[var(--text-secondary)]">No output.</p>}
        </>)}
        {!busy && !out && <p className="text-[var(--text-secondary)]">Output appears here. Ctrl+Enter runs.</p>}
      </div>
    </div>
  );
}
