// Generates the study-book track pages with REAL counts read from the code and the question bank.
//   npx tsx scripts/gen-track.ts
// Writes docs/study-materials/TRACK.md (all subjects) and docs/study-materials/v2/<subject>/TRACK.md (one per subject, chapter by chapter).
// Hand-kept facts (stage ticks, notes) live in META below; edit them there, then rerun. Everything numeric is computed.
import { readFileSync, writeFileSync, existsSync, readdirSync } from "node:fs";
import { CS_SHELF } from "../lib/study/catalog";

const ROOT = "docs/study-materials/";
const src = readFileSync("lib/study/chapters-server.ts", "utf8");
const rx = /"\/study\/([^"]+)": \(\) => import\("@\/content\/study\/CS\/([^"]+)"\)\.then\(\(x\) => x\.(\w+)\)/g;
const routes: Record<string, [string, string]> = {};
for (const m of src.matchAll(rx)) routes["/study/" + m[1]] = [m[2], m[3]];
const mapFile = JSON.parse(readFileSync("lib/study/pyq-chapter-map.json", "utf8")) as { map: Record<string, string>; books: string[] };

type Q = { has_image?: boolean; subject?: string; marks?: number };
const bank = JSON.parse(readFileSync("data/Aggregated_Output.json", "utf8")) as { questions: (Q & { question_id: string })[] }[];
const qinfo: Record<string, Q> = {};
for (const e of bank) for (const q of e.questions) qinfo[q.question_id] = q;

/** dir = folder under v2/, files = review/plan files of that subject. */
const DIR: Record<string, string> = {
  os: "operating-systems", dbms: "databases", cn: "computer-networks", algo: "algorithms", pds: "programming-and-data-structures", ds: "programming-and-data-structures",
  toc: "theory-of-computation", cd: "compiler-design", coa: "computer-organisation", dl: "digital-logic", dm: "discrete-mathematics", la: "linear-algebra",
  prob: "probability-and-statistics", calc: "calculus", quant: "quantitative-aptitude", analytical: "analytical-aptitude", spatial: "spatial-aptitude", verbal: "verbal-aptitude",
};
/** v1 = the first, brief version. v2 = the full textbook rewrite (the one worth the price). Edit stage facts here. */
type Meta = { v1: string; v2: string; verified: string; live: string; note: string };
const META: Record<string, Meta> = {
  pds: { v1: "[x] brief chapters (pds-a..c)", v2: "[x] C0-C21 written", verified: "[x] chapter-check 22/22, sweep, contrast", live: "[~] pushed, live check pending", note: "Deepening pass (concept inventory, more diagrams, twisted questions) is next in the owner's order: INVENTORY-C.md" },
  ds: { v1: "[x] brief", v2: "[x] D0-D16 written", verified: "[x] chapter-check, tsc, sweep, contrast", live: "[x] pushed 29 Nov", note: "Deepening pass pending" },
  algo: { v1: "[x] brief", v2: "[x] A0-A10 written (29 Nov)", verified: "[x] chapter-check 11/11, sweep, contrast", live: "[x] pushed 29 Nov", note: "Deepening pass pending" },
  dl: { v1: "[x] brief", v2: "[x] L1-L7 written", verified: "[x] chapter-check 7/7, sweep, contrast", live: "[~] live check pending", note: "Missing figure kinds: kmap, waveform" },
  coa: { v1: "[x] brief (coa-a..f)", v2: "[x] O0-O7 written (29 Nov)", verified: "[x] chapter-check 8/8, sweep, contrast", live: "[~] live check pending", note: "Owner review pending" },
  os: { v1: "[x] brief (os-*.ts)", v2: "[x] S0-S8 written (29 Nov)", verified: "[x] chapter-check 9/9; contrast on scheduling not completed", live: "[~] live check pending", note: "Owner key checks pending" },
  dbms: { v1: "[x] brief (db-a, db-b)", v2: "[x] D0-D10 written (30 Nov)", verified: "[x] chapter-check 11/11, sweep, contrast", live: "[~] live check pending", note: "Owner to confirm 2026 FN Q31, 2026 AN Q46, 2017 FN Q39, 2025 AN Q54, 2025 AN Q57, 2020 FN Q12" },
  cn: { v1: "[x] brief (cn-*.ts), all 76 PYQs worked 2 Dec", v2: "[ ] not started", verified: "[ ]", live: "old version live", note: "Next: rewrite to the full textbook standard" },
  toc: { v1: "[x] brief, all 77 PYQs worked 1 Dec, 3 keys fixed 2 Dec", v2: "[ ] not started", verified: "[ ]", live: "old version live", note: "Next: rewrite to the full textbook standard" },
  dm: { v1: "[x] brief, all 75 PYQs worked 2 Dec", v2: "[ ] not started", verified: "[ ]", live: "old version live", note: "Next: rewrite to the full textbook standard" },
  cd: { v1: "[ ] none", v2: "[ ] not started (Gemini review merged)", verified: "[ ]", live: "no", note: "11 picture questions to check when written" },
  la: { v1: "[ ] none", v2: "[ ] not started (Gemini review merged)", verified: "[ ]", live: "no", note: "" },
  prob: { v1: "[ ] none", v2: "[ ] not started (Gemini review merged)", verified: "[ ]", live: "no", note: "" },
  calc: { v1: "[ ] none", v2: "[ ] not started", verified: "[ ]", live: "no", note: "" },
  quant: { v1: "[ ] none", v2: "[ ] not started", verified: "[ ]", live: "no", note: "" },
  analytical: { v1: "[ ] none", v2: "[ ] not started", verified: "[ ]", live: "no", note: "" },
  verbal: { v1: "[ ] none", v2: "[ ] not started", verified: "[ ]", live: "no", note: "" },
  spatial: { v1: "[ ] none", v2: "[ ] not started", verified: "[ ]", live: "no", note: "" },
};

/** Books whose v2 files are not named -v2 (pds-*.ts). */
const V2_BY_BOOK = ["pds", "ds"];

/** Diagram counts by version, counted in the source files: v1 = the first brief files, v2 = the textbook rewrite. A figure block is a diagram unless its figure is a table (matrix). */
const FILES: Record<string, { v1: RegExp | null; v2: RegExp | null }> = {
  os: { v1: /^os-(?!v2)/, v2: /^os-v2/ }, dbms: { v1: /^db-(?!v2)/, v2: /^db-v2/ }, cn: { v1: /^cn-(?!pyq)/, v2: null }, algo: { v1: null, v2: /^algo-v2/ },
  pds: { v1: /^pds-[abc]\.ts$/, v2: /^pds-c\d+\.ts$/ }, ds: { v1: /^pds-d\.ts$/, v2: /^pds-d\d+\.ts$/ }, toc: { v1: /^toc-(?!pyq)/, v2: null }, dm: { v1: /^dm-(?!pyq)/, v2: null },
  coa: { v1: /^coa-[a-f]\.ts$/, v2: /^coa-v2/ }, dl: { v1: null, v2: /^dl-v2/ },
};
function countFigs(re: RegExp | null): { diagrams: number; tables: number; steps: number } {
  const out = { diagrams: 0, tables: 0, steps: 0 };
  if (!re) return out;
  for (const f of readdirSync("content/study/CS")) {
    if (!re.test(f)) continue;
    for (const ln of readFileSync("content/study/CS/" + f, "utf8").split("\n")) {
      if (!ln.includes('type: "figure"')) continue;
      if (/fig: \{ kind: "matrix"/.test(ln)) out.tables++;
      else { out.diagrams++; if (/fig: \{ kind: "frames"/.test(ln)) out.steps++; }
    }
  }
  return out;
}
const dcount: Record<string, { v1: ReturnType<typeof countFigs>; v2: ReturnType<typeof countFigs> }> = {};
for (const [id, f] of Object.entries(FILES)) dcount[id] = { v1: countFigs(f.v1), v2: countFigs(f.v2) };

/** The FINAL gate: a book may be called complete, premium and worth buying only when every check below passes. Checks 1 to 5 are computed from the code and the bank;
 *  checks 6 to 10 are judgements that are switched on here by hand, only after the work is done and verified. */
const GATE_NAMES = [
  "1 Full textbook v2 written for every chapter",
  "2 Every tagged PYQ worked in its lesson",
  "3 Every picture PYQ worked from its figure",
  "4 Rich diagrams: every chapter row has 3 or more real diagrams and no more tables than diagrams",
  "5 Answer keys of all its PYQs verified (recomputed or read from the pictures)",
  "6 Concept inventory reviewed and every gap closed",
  "7 Twisted multi-concept questions added, with full solutions",
  "8 Cross-links to prerequisite and later chapters in every chapter",
  "9 Verified in a browser: desktop and mobile, light and dark, contrast clean, signed-in pass",
  "10 Owner sign-off: read and accepted as worth the price",
] as const;
/** Hand-set judgements for checks 5 to 10 (index 0 = check 5). Keep false until true. */
const GATES: Record<string, boolean[]> = {
  pds: [false, true, false, false, false, false], ds: [false, false, false, false, false, false], algo: [false, false, false, false, false, false],
  dl: [false, false, false, false, false, false], coa: [false, false, false, false, false, false], os: [false, false, false, false, false, false],
  dbms: [false, false, false, false, false, false], cn: [false, false, false, false, false, false], toc: [true, false, false, false, false, false], dm: [false, false, false, false, false, false],
};
function gateResult(id: string, rows: Row[]): boolean[] {
  const hand = GATES[id] ?? [false, false, false, false, false, false];
  const built = rows.length > 0 && rows.every((r) => r.href && r.v2);
  const tagged = sum(rows, "tagged"), pics = sum(rows, "pics");
  return [
    built,
    tagged > 0 && sum(rows, "worked") === tagged,
    pics === 0 ? built : sum(rows, "picsWorked") === pics,
    built && rows.every((r) => r.figs >= 3 && r.tables <= r.figs),
    ...hand,
  ];
}
const isFinal = (g: boolean[]) => g.length === GATE_NAMES.length && g.every(Boolean);
type Block = { type: string; level?: string; title?: string; fig?: { kind?: string } };
type Row = { id: string; title: string; href?: string; mod?: string; v2: boolean; topics: number; figs: number; tables: number; labs: number; examples: number; pyqEx: number; checks: number; tagged: number; worked: number; pics: number; picsWorked: number; marks1: number; marks2: number };

const norm = (t: string) => t.replace(/\r/g, "");
async function rowStats(bookId: string, c: { id: string; title: string; href?: string; tag?: string }): Promise<Row> {
  const rowKey = c.tag ?? c.id;
  const tagged = Object.entries(mapFile.map).filter(([, r]) => r === rowKey).map(([q]) => q);
  const r: Row = { id: c.id, title: c.title, href: c.href, v2: false, topics: 0, figs: 0, tables: 0, labs: 0, examples: 0, pyqEx: 0, checks: 0, tagged: mapFile.books.includes(bookId) ? tagged.length : 0, worked: 0, pics: 0, picsWorked: 0, marks1: 0, marks2: 0 };
  let text = "";
  if (c.href && routes[c.href]) {
    const [mod, exp] = routes[c.href];
    r.mod = mod; r.v2 = /-v2/.test(mod) || (V2_BY_BOOK.includes(bookId) && META[bookId].v2.startsWith("[x]"));
    const chapter = (await import("../content/study/CS/" + mod))[exp] as { topics: { blocks: Block[] }[] };
    r.topics = chapter.topics.length;
    for (const t of chapter.topics) for (const b of t.blocks) {
      if (b.type === "figure") { if (b.fig?.kind === "matrix") r.tables++; else r.figs++; }
      else if (b.type === "lab") r.labs++;
      else if (b.type === "example") { r.examples++; if (/^GATE CS \d{4}/.test(b.title ?? "")) r.pyqEx++; }
      else if (b.type === "check") r.checks++;
    }
    text = JSON.stringify(chapter.topics);
  }
  if (mapFile.books.includes(bookId)) for (const q of tagged) {
    const m = /GATE_CS_(\d{4})_(FN|AN)_Q(\d+)/.exec(q); if (!m) continue;
    const [, y, sh, n] = m;
    const shift = sh === "FN" ? "(?:FN|forenoon)" : "(?:AN|afternoon)";
    const re = new RegExp(y + " ?\\(?" + shift + "\\)?[^\"]{0,120}?Q" + n + "\\b|gate" + y + "_" + sh.toLowerCase() + "_q" + n + "\\b|" + y + "_" + sh + "_Q" + n + "\\b", "i");
    const ok = text !== "" && re.test(text);
    const info = qinfo[q];
    if (ok) r.worked++;
    if (info?.has_image) { r.pics++; if (ok) r.picsWorked++; }
    if (info?.marks === 1) r.marks1++; else if (info?.marks === 2) r.marks2++;
  }
  return r;
}

const sum = (rows: Row[], k: keyof Row) => rows.reduce((a, r) => a + (r[k] as number), 0);
const tick = (a: number, b: number) => (b === 0 ? "n/a" : a === b ? `**${a}/${b}**` : `${a}/${b}`);

async function main() {
  const date = "2 Dec 2026";
  const perBook: Record<string, Row[]> = {};
  for (const b of CS_SHELF) {
    const rows: Row[] = [];
    for (const c of b.chapters) rows.push(await rowStats(b.id, c as never));
    perBook[b.id] = rows;
  }
  // per-subject files (pds and ds share one folder)
  const byDir: Record<string, string[]> = {};
  for (const b of CS_SHELF) (byDir[DIR[b.id]] ??= []).push(b.id);
  const link = (dir: string, f: string) => (existsSync(ROOT + "v2/" + dir + "/" + f) ? `[${f}](${f})` : null);
  for (const [dir, ids] of Object.entries(byDir)) {
    let md = `# ${ids.map((i) => CS_SHELF.find((b) => b.id === i)!.title).join(" and ")}: track\n\nGenerated ${date} by \`npx tsx scripts/gen-track.ts\` (counts are read from the code and the question bank; stage facts are in the script's META). Back to the [central track](../../TRACK.md).\n\n`;
    const docs = ["00-REVIEW-INPUT.md", "01-REVIEW-MERGE-AND-PLAN.md", "BOOK-PROGRESS.md", "INVENTORY-C.md", "chapter-notes.md", "gemini.md", "gemini.txt"].map((f) => link(dir, f) ?? (existsSync(ROOT + "v2/" + f) ? `[../${f}](../${f})` : null)).filter(Boolean);
    if (docs.length) md += `**Plans and reviews:** ${docs.join(" · ")}\n\n`;
    for (const id of ids) {
      const b = CS_SHELF.find((x) => x.id === id)!, m = META[id], rows = perBook[id];
      md += `## ${b.title}\n\n| Version | Status |\n|---|---|\n| v1 (brief) | ${m.v1} |\n| v2 (full textbook) | ${m.v2} |\n| Verified | ${m.verified} |\n| Live | ${m.live} |\n\n`;
      if (m.note) md += `**Note:** ${m.note}\n\n`;
      md += `**Totals:** ${rows.length} chapters (${rows.filter((r) => r.v2).length} in v2, ${rows.filter((r) => r.href && !r.v2).length} in v1, ${rows.filter((r) => !r.href).length} not written) · ${sum(rows, "topics")} topics · ${sum(rows, "figs")} diagrams · ${sum(rows, "tables")} table figures · ${sum(rows, "examples")} worked examples (${sum(rows, "pyqEx")} are real PYQs) · ${sum(rows, "labs")} labs · PYQs worked ${tick(sum(rows, "worked"), sum(rows, "tagged"))} · picture PYQs worked ${tick(sum(rows, "picsWorked"), sum(rows, "pics"))}\n\n`;
      const g = gateResult(id, rows);
      md += `**Final gate (premium, worth buying): ${isFinal(g) ? "PASSED, this book is FINAL" : "not final yet, " + g.filter(Boolean).length + " of " + GATE_NAMES.length + " checks pass"}**\n\n| Check | Pass |\n|---|---|\n${GATE_NAMES.map((n, k) => "| " + n + " | " + (g[k] ? "[x]" : "[ ]") + " |").join("\n")}\n\n`;
      const dc = dcount[id];
      if (dc) md += `**Diagrams by version:** v1 ${dc.v1.diagrams} diagrams (${dc.v1.steps} step-by-step) + ${dc.v1.tables} tables, v2 ${dc.v2.diagrams} diagrams (${dc.v2.steps} step-by-step) + ${dc.v2.tables} tables. ${dc.v2.diagrams ? "Net diagrams added in v2: **+" + (dc.v2.diagrams - dc.v1.diagrams) + "**." : "v2 not written yet."}\n\n`;
      md += `| Chapter | Route | Version | Topics | Diagrams | Tables | Examples (PYQ) | Labs | PYQs tagged | PYQs worked | Picture PYQs | 1-mark / 2-mark |\n|---|---|---|---|---|---|---|---|---|---|---|---|\n`;
      for (const r of rows) {
        const ver = !r.href ? "not written" : r.v2 ? "v2" : "v1";
        md += `| ${r.title} | ${r.href ? "`" + r.href + "`" : "-"} | ${ver} | ${r.topics} | ${r.figs} | ${r.tables} | ${r.examples} (${r.pyqEx}) | ${r.labs} | ${r.tagged} | ${tick(r.worked, r.tagged)} | ${r.pics ? tick(r.picsWorked, r.pics) : "0"} | ${r.marks1} / ${r.marks2} |\n`;
      }
      md += `\nCode: ${[...new Set(rows.map((r) => r.mod).filter(Boolean))].map((x) => "`content/study/CS/" + x + ".ts`").join(", ") || "none yet"}\n\n`;
    }
    writeFileSync(ROOT + "v2/" + dir + "/TRACK.md", norm(md));
  }
  // central file
  const keepFrom = readFileSync(ROOT + "TRACK.md", "utf8");
  const tailAt = keepFrom.indexOf("## Cross-cutting open items");
  const tail = tailAt >= 0 ? keepFrom.slice(tailAt) : "## Cross-cutting open items\n";
  let md = `# Study books: central track list (all subjects)\n\nThe one page that shows every subject's progress. **v1** = the first, brief version. **v2** = the full textbook-depth rewrite (the one worth the price). Counts are generated from the code and the question bank by \`npx tsx scripts/gen-track.ts\`; do not edit the tables by hand, edit META in that script. Each subject links to its own track file with chapter-by-chapter detail (diagrams, PYQs, pictures, topics).\n\n**Final column:** a book is called FINAL (complete, premium, stable, worth buying) only when all ten checks of the final gate pass: ${GATE_NAMES.join('; ')}. Until then the column shows how many checks pass. Each subject's track file lists its own checklist.

**Last updated:** ${date}\n\n`;
  md += `**Stages:** 1 Review input written · 2 Reviews merged · 3 Book v2 (textbook quality: numbered headings, figures, PYQs, traps with worked examples) · 4 Verified (compile, tsc, browser, contrast) · 5 Live\n\nLegend: \`[x]\` done · \`[~]\` partly · \`[ ]\` not started\n\n`;
  md += `## At a glance\n\n| Subject | Track file | v1 (brief) | v2 (full) | Chapters v2 / total | Topics | Diagrams v1 | Diagrams v2 | Added | Step-by-step (v2) | PYQs worked | Picture PYQs worked | Verified | Live | Final (worth buying) |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|\n`;
  let T = { pt: 0, pw: 0, ct: 0, cw: 0 };
  for (const b of CS_SHELF) {
    const m = META[b.id], rows = perBook[b.id];
    const file = `v2/${DIR[b.id]}/TRACK.md`;
    const v1 = m.v1.startsWith("[x]") ? "[x]" : "[ ]", v2 = m.v2.startsWith("[x]") ? "[x]" : "[ ]";
    T.pt += sum(rows, "tagged"); T.pw += sum(rows, "worked"); T.ct += sum(rows, "pics"); T.cw += sum(rows, "picsWorked");
    md += `| **${b.title}** | [${DIR[b.id].replace(/-/g, " ")}](${file}) | ${v1} | ${v2} | ${rows.filter((r) => r.v2).length} / ${rows.length} | ${sum(rows, "topics")} | ${dcount[b.id]?.v1.diagrams ?? 0} | ${dcount[b.id]?.v2.diagrams ?? 0} | ${(dcount[b.id]?.v2.diagrams ?? 0) ? "+" + ((dcount[b.id]?.v2.diagrams ?? 0) - (dcount[b.id]?.v1.diagrams ?? 0)) : "n/a (v2 not written)"} | ${dcount[b.id]?.v2.steps ?? 0} | ${tick(sum(rows, "worked"), sum(rows, "tagged"))} | ${sum(rows, "pics") ? tick(sum(rows, "picsWorked"), sum(rows, "pics")) : "0"} | ${m.verified.slice(0, 3)} | ${m.live.slice(0, 3)} | ${(() => { const g = gateResult(b.id, rows); return isFinal(g) ? "**FINAL**" : "no, " + g.filter(Boolean).length + "/" + GATE_NAMES.length; })()} |\n`;
  }
  md += `\nAll subjects: ${T.pw}/${T.pt} tagged PYQs worked, ${T.cw}/${T.ct} picture PYQs worked.\n\n## Stage notes per subject\n\n`;
  for (const b of CS_SHELF) {
    const m = META[b.id];
    md += `- **${b.title}** ([track](v2/${DIR[b.id]}/TRACK.md)): v1 ${m.v1}; v2 ${m.v2}; verified ${m.verified}; live ${m.live}.${m.note ? " " + m.note + "." : ""}\n`;
  }
  md += `\n${tail}`;
  writeFileSync(ROOT + "TRACK.md", norm(md));
  console.log("written", Object.keys(byDir).length, "subject files + central; totals", T);
}
main();
