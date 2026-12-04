// Browser check of the new Digital Logic figures at desktop and mobile, light and dark, via a temporary /figtest page (study chapters are behind the pack paywall). Needs the dev server on :3111.
import { chromium } from "playwright";
const ids = ["l3-f3", "l5-f3", "l6-f3"];
const b = await chromium.launch(); const out = [];
for (const theme of ["light", "dark"]) for (const [vw, vh, tag] of [[1440, 900, "d"], [390, 844, "m"]]) {
  const ctx = await b.newContext({ viewport: { width: vw, height: vh }, colorScheme: theme });
  await ctx.addInitScript((t) => { try { localStorage.setItem("theme", t); sessionStorage.setItem("renyxera_intro_seen", "1"); } catch {} }, theme);
  const p = await ctx.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(String(e).slice(0, 100)));
  await p.goto("http://localhost:3111/figtest", { waitUntil: "networkidle", timeout: 300000 }); await p.waitForTimeout(2500);
  for (const id of ids) {
    const fig = p.locator(`figure[data-fig="${id}"]`); await fig.scrollIntoViewIfNeeded(); await p.waitForTimeout(200);
    const next = fig.getByRole("button", { name: "Next step" }); const steps = [];
    const measure = () => fig.evaluate((el) => { const r = el.getBoundingClientRect(); return `${Math.round(r.width)}x${Math.round(r.height)}${el.scrollWidth > el.clientWidth + 1 ? "!overflow" : ""}`; });
    steps.push(await measure());
    if (await next.count()) for (let k = 0; k < 5; k++) { await next.first().click(); await p.waitForTimeout(120); steps.push(await measure()); }
    await fig.screenshot({ path: `.tmp-shots/dl-${id}-${theme}-${tag}.png` });
    out.push({ theme, tag, id, hasNext: (await next.count()) > 0, sizes: [...new Set(steps)].join(" ") });
  }
  out.push({ theme, tag, sideScroll: await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1), errs });
  await ctx.close();
}
console.log(out.map((o) => JSON.stringify(o)).join("\n")); await b.close();
