import { Fragment } from "react";
import { Check, Minus } from "lucide-react";
import { FORGE, FREE_AI_TEASER, PLUS_AI_DAILY, PLUS_PRACTICE_SETS_DAILY, PRO_AI_DAILY } from "@/lib/billing/plans";

type Cell = string | boolean;
const ROWS: { group?: string; label: string; free: Cell; plus: Cell; pro: Cell }[] = [
  { group: "Practice", label: "Official PYQs for your paper", free: true, plus: true, pro: true },
  { label: "Exam simulator, custom tests, mocks", free: true, plus: true, pro: true },
  { label: "Forge Mocks: results and ranks", free: true, plus: true, pro: true },
  { group: "Forge", label: "Forge Mock solutions", free: false, plus: true, pro: true },
  { label: "Forge questions (original, GATE-level)", free: `${FORGE.free.teaser} to try`, plus: `${FORGE.plus.dailyLimit} a day`, pro: "Unlimited" },
  { label: "Forge X tier and mock archive", free: false, plus: false, pro: true },
  { group: "AI Mentor", label: "AI Mentor and Tutor requests a day", free: `${FREE_AI_TEASER} to try`, plus: String(PLUS_AI_DAILY), pro: String(PRO_AI_DAILY) },
  { label: "AI-made practice sets", free: false, plus: `${PLUS_PRACTICE_SETS_DAILY} a day`, pro: "No set limit" },
  { group: "Planning and extras", label: "Analytics", free: "Basic", plus: "Trends and insights", pro: "Deep analytics" },
  { label: "Study Planner automation", free: false, plus: true, pro: true },
  { label: "AI re-plan", free: false, plus: false, pro: true },
  { label: "Telegram reminders and alarms", free: "Daily question and timer", plus: "Reminders, 3 alarms", pro: "Smart, 10 alarms" },
  { label: "Offline downloads", free: false, plus: false, pro: true },
  { label: "Avatars and crown", free: "Free styles", plus: "Silver", pro: "Gold" },
];

const FAQ: { q: string; a: string }[] = [
  { q: "What is the GATE season pass?", a: "It covers you from now until 31 March after your exam year's results. The longer runway makes it the lowest monthly cost." },
  { q: "Can I get a refund?", a: "Purchases are final because access is delivered instantly. We refund only our own errors: a double or wrong charge, a payment that did not activate, or a fault we cannot fix. Details are on the refund page." },
  { q: "I paid but my plan has not appeared.", a: "It usually appears within a minute. If it does not, do not pay again: email us with the payment reference and we will fix it." },
  { q: "Is it for one branch only?", a: "Yes. A plan is tied to your account's branch. If you use your one branch change, the plan moves with it." },
  { q: "Can I upgrade from Rank to Topper?", a: "Yes. The unused days of your Rank plan are credited against Topper." },
  { q: "Are study materials included?", a: "No. Study materials are a separate purchase (subject packs and bundles) and are not refundable once bought." },
];

const show = (v: Cell) => v === true ? <Check aria-label="Included" className="mx-auto h-4 w-4 text-emerald-500" /> : v === false ? <Minus aria-label="Not included" className="mx-auto h-4 w-4 text-[var(--text-muted)]" /> : <span>{v}</span>;

/** Plans page: side-by-side comparison and the questions people ask before paying (R13-A2). */
export function PlansCompare() {
  return (
    <section aria-labelledby="compare-h" className="space-y-6">
      <div>
        <h2 id="compare-h" className="text-xl font-extrabold text-[var(--text-primary)]">Compare plans</h2>
        <div className="mt-3 overflow-x-auto border border-[var(--rx-ink,var(--border))] bg-[var(--surface)] lg:overflow-visible">
          <table className="cmp w-full min-w-[34rem] text-left text-sm">
            <thead>
              <tr>
                <th scope="col" className="px-4 py-4 text-xs font-black uppercase tracking-wider text-[var(--text-muted)]">What you get</th>
                <th scope="col" className="px-3 py-4 text-center text-sm font-black">Start</th>
                <th scope="col" data-c="2" className="px-3 py-4 text-center text-sm font-black">Rank</th>
                <th scope="col" className="px-3 py-4 text-center text-sm font-black">Topper</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <Fragment key={r.label}>
                  {r.group && <tr className="cmp-group"><th scope="colgroup" colSpan={4} className="px-4 pb-2 pt-6 text-xs font-black uppercase tracking-wider text-[var(--text-muted)]">{r.group}</th></tr>}
                  <tr className="cmp-row">
                    <th scope="row" className="px-4 py-3 font-semibold text-[var(--text-primary)]">{r.label}</th>
                    <td className="px-3 py-3 text-center text-xs text-[var(--text-secondary)]">{show(r.free)}</td>
                    <td data-c="2" className="px-3 py-3 text-center text-xs text-[var(--text-secondary)]">{show(r.plus)}</td>
                    <td className="px-3 py-3 text-center text-xs text-[var(--text-secondary)]">{show(r.pro)}</td>
                  </tr>
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div>
        <h2 className="text-xl font-extrabold text-[var(--text-primary)]">Questions before you pay</h2>
        <div className="mt-3 divide-y divide-[var(--border-subtle)] rounded-none border-2 border-[var(--text-primary)] bg-[var(--surface)]">
          {FAQ.map((f) => (
            <details key={f.q} className="group px-4 py-3">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[var(--text-primary)]">{f.q}<span aria-hidden className="text-[var(--text-muted)] transition-transform group-open:rotate-45">+</span></summary>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
