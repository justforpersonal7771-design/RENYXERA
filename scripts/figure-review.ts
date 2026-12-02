// Figure review: for every written chapter file, how many real diagrams, step-by-step figures and tables it has, and which figure kinds it uses.
//   npx tsx scripts/figure-review.ts   ->  docs/study-materials/v2/FIGURE-REVIEW.md
// A chapter is flagged THIN when it has fewer than 3 real diagrams, or more tables than diagrams. Kind mismatches (for example a stack drawn as a row)
// cannot be found by counting: read the kinds column and the captions of the flagged chapters.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const DIR = "content/study/CS/";
const BOOKS: { name: string; re: RegExp }[] = [
  { name: "Programming in C", re: /^pds-c\d+\.ts$/ }, { name: "Data Structures", re: /^pds-d\d+\.ts$/ }, { name: "Algorithms", re: /^algo-v2-a\d+\.ts$/ },
  { name: "Digital Logic", re: /^dl-v2-l\d+\.ts$/ }, { name: "Computer Organisation", re: /^coa-v2-o\d+\.ts$/ }, { name: "Operating Systems", re: /^os-v2-s\d+\.ts$/ },
  { name: "Databases", re: /^db-v2-d\d+\.ts$/ },
];
const num = (f: string) => Number(/(\d+)\.ts$/.exec(f)![1]);
let md = `# Figure review (generated ${new Date().toISOString().slice(0, 10)})\n\nCounted from the source by \`npx tsx scripts/figure-review.ts\`. **THIN** = fewer than 3 real diagrams, or more tables than diagrams. Step = a step-by-step (frames) figure. Kinds are the figure kinds used, with counts.\n\n`;
const thin: string[] = [];
for (const b of BOOKS) {
  const files = readdirSync(DIR).filter((f) => b.re.test(f)).sort((x, y) => num(x) - num(y));
  md += `## ${b.name}\n\n| Chapter file | Diagrams | Step | Tables | Kinds | Flag |\n|---|---|---|---|---|---|\n`;
  let D = 0, S = 0, T = 0;
  for (const f of files) {
    let d = 0, s = 0, t = 0; const kinds: Record<string, number> = {};
    for (const ln of readFileSync(DIR + f, "utf8").split("\n")) {
      if (!ln.includes('type: "figure"')) continue;
      const k = /fig: \{ kind: "([a-z]+)"/.exec(ln)?.[1] ?? "?";
      kinds[k] = (kinds[k] ?? 0) + 1;
      if (k === "matrix") t++; else { d++; if (k === "frames") s++; }
    }
    const flag = d < 3 || t > d ? "THIN" : "";
    if (flag) thin.push(`${b.name}: ${f} (${d} diagrams, ${t} tables)`);
    D += d; S += s; T += t;
    md += `| ${f} | ${d} | ${s} | ${t} | ${Object.entries(kinds).map(([k, v]) => k + "×" + v).join(" ")} | ${flag} |\n`;
  }
  md += `| **total** | **${D}** | **${S}** | **${T}** | | |\n\n`;
}
md += `## Thin chapters (${thin.length})\n\n${thin.map((x) => "- " + x).join("\n")}\n`;
writeFileSync("docs/study-materials/v2/FIGURE-REVIEW.md", md);
console.log("thin:", thin.length);
console.log(thin.join("\n"));
