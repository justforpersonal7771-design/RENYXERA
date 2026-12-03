// Fails if any image under public/ has a damaged file header (e.g. a PNG whose first byte was replaced by U+FFFD, which makes the browser show a broken image).
// Run: node scripts/check-image-integrity.mjs
import { readdirSync, openSync, readSync, closeSync, statSync } from "node:fs";
import { join } from "node:path";

const OK = [
  [0x89, 0x50, 0x4e, 0x47], // PNG
  [0xff, 0xd8, 0xff], // JPEG
  [0x47, 0x49, 0x46, 0x38], // GIF
  [0x52, 0x49, 0x46, 0x46], // RIFF (webp)
];
const bad = [];
let n = 0;
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (!/\.(png|jpe?g|gif|webp)$/i.test(name)) continue;
    n++;
    const fd = openSync(p, "r");
    const buf = Buffer.alloc(4);
    readSync(fd, buf, 0, 4, 0);
    closeSync(fd);
    if (!OK.some((sig) => sig.every((b, i) => buf[i] === b))) bad.push(p);
  }
}
walk("public");
console.log(`${n} images checked, ${bad.length} damaged`);
if (bad.length) { for (const b of bad) console.log("  " + b); process.exit(1); }
