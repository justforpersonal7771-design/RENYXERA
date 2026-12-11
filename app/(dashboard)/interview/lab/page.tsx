"use client";

/**
 * Code lab: an editor that runs C#, C++, Python, JavaScript and TypeScript on a free hosted compiler. Load a lab from the books and
 * it is checked against the book's own expected output. Editor on the left, output and input on the right, one sheet.
 */
import { useEffect, useState } from "react";
import { Check, Loader2, Play, X } from "lucide-react";
import { CustomDropdown } from "@/components/ui/custom-dropdown";
import { ivPost, type IvDoc } from "@/components/interview/interview-gate";

const LANGS = { cpp: "C++17", csharp: "C#", python: "Python", javascript: "JavaScript", typescript: "TypeScript" } as const;
type Lang = keyof typeof LANGS;
const STARTER: Record<Lang, string> = {
  cpp: '#include <iostream>\nint main() {\n  std::cout << "Hello\\n";\n}\n',
  csharp: 'using System;\nclass P {\n  static void Main() {\n    Console.WriteLine("Hello");\n  }\n}\n',
  python: 'print("Hello")\n',
  javascript: 'console.log("Hello");\n',
  typescript: 'const x: number = 1;\nconsole.log("Hello", x);\n',
};
type Out = { exit: number; compileError: string; stdout: string; stderr: string } | { error: string };
const norm = (s: string) => s.replace(/\r/g, "").split("\n").map((l) => l.trimEnd()).join("\n").trim();
const lastLine = (s: string) => norm(s).split("\n").filter(Boolean).pop() ?? "";
/** Labs that import packages (React, jsdom, ...) or point at the local project cannot run on a plain hosted compiler. */
const needsLocal = (lang: string, code: string) => lang === "javascript" && /_runtime|createRequire|from\s+["'](?!node:)[^"']+["']|require\(["'](?!node:)/.test(code);
/** Node on the hosted runner loads the file as CommonJS; ES-module labs are wrapped in a dynamic import so their `import` lines work. */
const forRunner = (lang: string, code: string) => (lang === "javascript" && /^\s*(import|export)\s/m.test(code) ? `import("data:text/javascript;base64,${btoa(unescape(encodeURIComponent(code)))}").catch((e) => { console.error(e); process.exit(1); });` : code);

export default function LabPage() {
  const [lang, setLang] = useState<Lang>("cpp");
  const [code, setCode] = useState(STARTER.cpp);
  const [stdin, setStdin] = useState("");
  const [out, setOut] = useState<Out | null>(null);
  const [busy, setBusy] = useState(false);
  const [labs, setLabs] = useState<IvDoc[]>([]);
  const [loaded, setLoaded] = useState<IvDoc | null>(null);
  const [verdict, setVerdict] = useState<"pass" | "fail" | null>(null);

  // "Run in lab" from a lesson hands its code over through the browser session
  // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the code handed over from a lesson (browser session storage) after mount
  useEffect(() => { try { const s = sessionStorage.getItem("iv_lab_seed"); if (s) { sessionStorage.removeItem("iv_lab_seed"); const d = JSON.parse(s) as { lang: Lang; code: string }; if (d.lang in LANGS) { setLang(d.lang); setCode(d.code); } } } catch { /* ignore */ } }, []);
  useEffect(() => { void fetch("/api/interview/docs", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).then((d: { docs: IvDoc[] } | null) => { if (d) setLabs(d.docs.filter((x) => x.kind === "lab" && x.meta?.lang && x.meta.lang !== "sql")); }); }, []);

  const pickLang = (l: Lang) => { setLang(l); setLoaded(null); setVerdict(null); setOut(null); setCode(STARTER[l]); };
  const loadLab = async (id: string) => {
    if (!id) { setLoaded(null); setVerdict(null); setOut(null); setCode(STARTER[lang]); return; }
    const r = await fetch(`/api/interview/docs?id=${encodeURIComponent(id)}`, { cache: "no-store" }); if (!r.ok) return;
    const d = (await r.json()) as IvDoc & { body: string };
    setLoaded(d); setLang((d.meta.lang as Lang) ?? "python"); setCode(d.body); setOut(null); setVerdict(null);
  };
  const run = async () => {
    setBusy(true); setOut(null); setVerdict(null);
    try {
      const r = await fetch("/api/interview/run", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lang, code: forRunner(lang, code), stdin }) });
      const d = (await r.json()) as Out; setOut(d);
      if ("exit" in d) {
        const expected = loaded?.meta?.expected ?? "";
        const pass = d.exit === 0 && !d.compileError.trim() && (!expected || norm(d.stdout).includes(lastLine(expected)));
        if (loaded) setVerdict(pass ? "pass" : "fail");
        void ivPost({ attempt: { kind: loaded ? "lab" : "code", id: loaded ? loaded.id : `free:${lang}`, ok: pass || (!loaded && d.exit === 0), detail: { lang, exit: d.exit, err: (d.compileError || d.stderr).slice(0, 300) } } });
      }
    } catch { setOut({ error: "Could not reach the runner." }); } finally { setBusy(false); }
  };
  const onTab = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") { e.preventDefault(); const t = e.currentTarget, s = t.selectionStart; setCode(code.slice(0, s) + "  " + code.slice(t.selectionEnd)); requestAnimationFrame(() => { t.selectionStart = t.selectionEnd = s + 2; }); }
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); void run(); }
  };
  const local = needsLocal(lang, code);

  return (
    <div className="space-y-3">
      <section className="ivs-sheet overflow-hidden" aria-label="Code lab">
        <div className="flex flex-wrap items-end gap-x-6 gap-y-3 px-5 pb-4 pt-5 sm:px-7">
          <div className="min-w-0 flex-1">
            <h1 className="text-[26px] font-semibold leading-tight tracking-[-0.018em]">Code lab</h1>
            <p className="mt-1 max-w-3xl text-[15px] text-[var(--iv-ink-2)]">Write and run code, or load a lab from the books and check it against the book&apos;s own output. Every run is saved to Review.</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 border-t border-[var(--iv-rule)] bg-[var(--iv-rail)] px-4 py-2.5 sm:px-5">
          <CustomDropdown className="w-40" value={lang} onChange={(v) => pickLang(v as Lang)} options={(Object.keys(LANGS) as Lang[]).map((l) => ({ label: LANGS[l], value: l }))} />
          <CustomDropdown listWidth={420} className="w-full sm:w-80" value={loaded?.id ?? ""} onChange={(v) => void loadLab(v)} options={[{ label: "Free editor", value: "" }, ...labs.map((l) => ({ label: l.title, value: l.id, subLabel: l.book_title }))]} />
          <button type="button" onClick={() => void run()} disabled={busy || local} className="btn-main !h-10 text-sm sm:ml-auto">{busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}Run<span className="iv-num hidden text-xs opacity-70 sm:inline">Ctrl+Enter</span></button>
        </div>
      </section>

      <section className="ivs-sheet grid overflow-hidden lg:grid-cols-2 lg:divide-x lg:divide-[var(--iv-rule)]" aria-label="Editor and output">
        <div className="flex min-w-0 flex-col">
          <p className="flex items-center justify-between border-b border-[var(--iv-rule)] px-5 py-2 text-xs text-[var(--iv-ink-3)]"><span>{loaded ? loaded.title : `Free editor · ${LANGS[lang]}`}</span>{loaded && <span>{loaded.book_title}</span>}</p>
          <textarea value={code} onChange={(e) => setCode(e.target.value)} onKeyDown={onTab} spellCheck={false} aria-label="Code editor" className="font-mono h-[58vh] w-full resize-none bg-transparent px-5 py-4 text-[13px] leading-relaxed outline-none focus-visible:!outline-none" />
        </div>
        <div className="flex min-w-0 flex-col border-t border-[var(--iv-rule)] lg:border-t-0">
          <p className="border-b border-[var(--iv-rule)] px-5 py-2 text-xs text-[var(--iv-ink-3)]">Output{out && "exit" in out ? ` · exit ${out.exit}` : ""}</p>
          <div className="font-mono min-h-48 flex-1 overflow-auto bg-[color-mix(in_srgb,var(--iv-rail)_60%,transparent)] px-5 py-4 text-[13px] lg:h-0" aria-live="polite">
            {busy && <p className="text-[var(--iv-ink-2)]">Running…</p>}
            {out && "error" in out && <p className="text-[var(--iv-critical)]">{out.error}</p>}
            {out && "exit" in out && (<>
              {out.compileError && <pre className="whitespace-pre-wrap text-[var(--iv-critical)]">{out.compileError}</pre>}
              {out.stdout && <pre className="whitespace-pre-wrap">{out.stdout}</pre>}
              {out.stderr && <pre className="whitespace-pre-wrap text-[var(--iv-critical)]">{out.stderr}</pre>}
              {!out.compileError && !out.stdout && !out.stderr && <p className="text-[var(--iv-ink-2)]">No output.</p>}
            </>)}
            {!busy && !out && <p className="text-[var(--iv-ink-3)]">Output appears here.</p>}
          </div>
          {verdict && <p role="status" className={`flex items-center gap-2 border-t border-[var(--iv-rule)] px-5 py-2.5 text-sm font-medium ${verdict === "pass" ? "text-[var(--iv-ready)]" : "text-[var(--iv-critical)]"}`}>{verdict === "pass" ? <Check className="h-4 w-4" aria-hidden /> : <X className="h-4 w-4" aria-hidden />}{verdict === "pass" ? "Matches the book's expected result." : "Does not match the book's expected result yet."}</p>}
          {local && <p role="status" className="border-t border-[var(--iv-rule)] px-5 py-2.5 text-sm text-[var(--iv-caution)]">This lab imports packages such as React or jsdom, so it cannot run here. Read it, then run it in its own project with <code className="font-mono">node --test</code>.</p>}
          <label className="flex items-center gap-3 border-t border-[var(--iv-rule)] px-5 py-2"><span className="shrink-0 text-xs text-[var(--iv-ink-3)]">Input</span><input value={stdin} onChange={(e) => setStdin(e.target.value)} placeholder="Optional input for the program (stdin)" aria-label="Standard input" className="font-mono h-9 w-full bg-transparent text-[13px] outline-none placeholder:text-[var(--iv-ink-3)]" /></label>
        </div>
      </section>
      <p className="px-1 text-xs text-[var(--iv-ink-3)]">Runs on the free wandbox.org compiler: no files, no network, about 25 seconds a run, 20 runs a minute.</p>
    </div>
  );
}
