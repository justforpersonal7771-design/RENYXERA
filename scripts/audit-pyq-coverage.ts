// Coverage audit: every PYQ tagged to a chapter row (lib/study/pyq-chapter-map.json) must be worked out in that book. Run: npx tsx scripts/audit-pyq-coverage.ts pds ds algo dl coa os dbms
import { readFileSync, writeFileSync } from "node:fs";
import { CS_SHELF } from "../lib/study/catalog";

const src = readFileSync("lib/study/chapters-server.ts", "utf8");
const mapFile = JSON.parse(readFileSync("lib/study/pyq-chapter-map.json", "utf8")) as { map: Record<string, string>; books: string[] };
const rx = /"\/study\/([^"]+)": \(\) => import\("@\/content\/study\/CS\/([^"]+)"\)\.then\(\(x\) => x\.(\w+)\)/g;
const routes: Record<string, [string, string]> = {};
for (const m of src.matchAll(rx)) routes["/study/" + m[1]] = [m[2], m[3]];

const BOOKS = process.argv.slice(2);
async function main() {
  const retag: Record<string, string> = {};
  for (const b of CS_SHELF.filter((x) => BOOKS.includes(x.id))) {
    const text: Record<string, string> = {};
    for (const c of b.chapters) {
      if (!c.href || !routes[c.href]) continue;
      const [mod, exp] = routes[c.href];
      const chapter = (await import("../content/study/CS/" + mod))[exp];
      text[(c as { tag?: string }).tag ?? c.id] = JSON.stringify(chapter.topics);
    }
    const rows = Object.keys(text);
    const tagged = Object.entries(mapFile.map).filter(([, r]) => rows.includes(r));
    const miss: string[] = [];
    for (const [q, row] of tagged) {
      const mm = /GATE_CS_(\d{4})_(FN|AN)_Q(\d+)/.exec(q); if (!mm) continue;
      const [, y, sh, n] = mm;
      const shift = sh === "FN" ? "(?:FN|forenoon)" : "(?:AN|afternoon)";
      const re = new RegExp(y + " ?\\(?" + shift + "\\)?[^\"]{0,120}?Q" + n + "\\b|gate" + y + "_" + sh.toLowerCase() + "_q" + n + "\\b|" + y + "_" + sh + "_Q" + n + "\\b", "i");
      if (re.test(text[row])) continue;
      const where = rows.filter((r) => re.test(text[r]));
      if (where.length) retag[q] = where[0]; else miss.push(row + ":" + y + sh + "Q" + n);
    }
    console.log(b.id + ": tagged " + tagged.length + ", explained in another row " + Object.keys(retag).filter((q) => rows.includes(mapFile.map[q])).length + ", not explained anywhere in the book " + miss.length);
    if (miss.length) console.log("   NOT EXPLAINED: " + miss.join(" "));
  }
  writeFileSync("/tmp/retag.json", JSON.stringify(retag, null, 1));
  console.log(Object.keys(retag).length + " retags proposed");
}
main();
