"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { RollText } from "@/components/ui/roll-text";
import { Showcase } from "./showcase";
import { useAuthModalStore } from "@/store/use-auth-modal-store";
import { BANK_SUMMARY } from "@/lib/branches";
import { INSTAGRAM_URL, TELEGRAM_FOLDER, YOUTUBE_URL } from "@/lib/social";

const TOTAL_QUESTIONS = Object.values(BANK_SUMMARY).reduce((n, b) => n + (b?.questions ?? 0), 0);
const PAPERS = Object.keys(BANK_SUMMARY).length;

const STATEMENT = "Most aspirants read more. The ones who rank higher find what they lose marks on, fix it, then rehearse the real hall until it feels like home.";
const GOLD = /rank|marks|home/;

const STEPS = [
  { k: "Step 01 · Learn", h: "Learn it properly.", p: "Syllabus-complete notes at textbook depth, with a lab in every topic." },
  { k: "Step 02 · Solve", h: "Solve every PYQ.", p: "Each previous question worked step by step and tagged by topic." },
  { k: "Step 03 · Rehearse", h: "Sit the real hall.", p: "Timed mocks with the real calculator, then a review that finds your leaks." },
  { k: "Step 04 · Rank", h: "Rank with proof.", p: "Analytics that predict where you stand, and a mentor that plans your final month." },
];

const TOOLS = [
  { n: "01", h: "Test centre", p: "Timed mocks in the real exam hall.", t: "65 Q", href: "/setup" },
  { n: "02", h: "Study", p: "Every syllabus item, textbook depth.", t: "74 topics", href: "/study" },
  { n: "03", h: "AI Mentor", p: "A tutor that reads your mistakes.", t: "1 : 1", href: "/ai-desk" },
  { n: "04", h: "Review", p: "Mistakes come back at the right time.", t: "Fix", href: "/mistakes" },
  { n: "05", h: "Analytics", p: "Weak topics, topic by topic.", t: "Rank", href: "/analytics" },
];

const WEEK = [
  { c: "c1", tag: "Mon–Tue", h: "Learn", p: "Two topics, read at textbook depth, each with a lab you run yourself." },
  { c: "c2", tag: "Wed–Thu", h: "Solve", p: "Every PYQ in those topics, worked line by line until the pattern is obvious." },
  { c: "c3", tag: "Fri–Sat", h: "Rehearse", p: "A timed sectional in the real hall, with the calculator and the clock." },
  { c: "c4", tag: "Sun", h: "Review", p: "Find what leaked marks, and let the mistakes come back for revision." },
];

const MARQUEE = ["Previous year questions", "Full-length mocks", "AI Mentor", "Textbook-depth notes", "Mistake revision", "Analytics"];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const Arrow = () => (
  <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M0 6h20M15 1l5 5-5 5" /></svg>
);

/** The signed-out Home: hero, scrub statement, pinned 4-step story, pinned toolkit gallery, stacking week cards, curtain footer. */
export type LandingMe = {
  first: string; solved: number; accuracy: number; streak: number; weakest: string | null;
  hasActiveSession: boolean; daysToGate: number | null; onResume: () => void;
};

export function Landing({ me }: { me?: LandingMe }) {
  const openAuth = useAuthModalStore((s) => s.open);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    document.documentElement.classList.add("ld-page");
    const sc = document.getElementById("app-scroll");
    if (!el || !sc) return;
    const q = <T extends HTMLElement>(s: string) => el.querySelector<T>(s);
    const qa = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wide = () => window.matchMedia("(min-width: 1024px)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // scrub words
    const scr = q<HTMLElement>("[data-scr]");
    const words = scr ? Array.from(scr.children) as HTMLElement[] : [];
    const prog = q<HTMLElement>("[data-prog]");
    const h1 = q<HTMLElement>("[data-h1]");
    const pin = q<HTMLElement>("[data-pin]");
    const steps = qa("[data-step]");
    const rail = qa("[data-rail] i");
    const cn = q<HTMLElement>("[data-cn]");
    const hz = q<HTMLElement>("[data-hz]");
    const trk = q<HTMLElement>("[data-trk]");
    const hzp = q<HTMLElement>("[data-hzp]");
    const cards = qa("[data-sc]");
    const ft = q<HTMLElement>("[data-ft]");
    const ftop = q<HTMLElement>("[data-ftop]");
    const fcols = q<HTMLElement>("[data-fcols]");
    const word = q<HTMLElement>("[data-word]");
    const wrap = q<HTMLElement>("[data-wrap]");
    let cur = 0;
    let raf = 0;
    let swap: ReturnType<typeof setTimeout> | undefined;

    const tick = () => {
      raf = 0;
      // On phones the page itself scrolls, under a fixed top bar and above a fixed bottom dock.
      const doc = !wide() && sc.scrollHeight - sc.clientHeight < 2;
      let T = 0, B = 0;
      if (doc) {
        T = Math.max(0, document.querySelector(".topbar-island")?.getBoundingClientRect().bottom ?? 64);
        const dock = document.querySelector(".bottom-dock");
        B = dock ? Math.max(0, window.innerHeight - dock.getBoundingClientRect().top) : 0;
      }
      // Never taller than the screen: after a client-side navigation on a phone the scroller can briefly size to its own content, and measuring it
      // here fed that height back into the sections (a runaway loop that left a blank 600,000px page).
      const H = Math.max(200, Math.min(doc ? window.innerHeight - T - B : sc.clientHeight, window.innerHeight));
      el.style.setProperty("--H", `${H}px`);
      el.style.setProperty("--T", `${T}px`);
      el.style.setProperty("--B", `${B}px`);
      const top = doc ? T : sc.getBoundingClientRect().top;
      const rel = (n: HTMLElement) => n.getBoundingClientRect().top - top;
      const y = doc ? window.scrollY : sc.scrollTop;
      el.style.setProperty("--O", `${Math.max(0, Math.round(el.getBoundingClientRect().top - top + y))}px`);
      const max = (doc ? document.documentElement.scrollHeight : sc.scrollHeight) - H;
      if (prog) prog.style.transform = `scaleX(${max > 0 ? clamp(y / max) : 0})`;

      if (scr && words.length) {
        const r = scr.getBoundingClientRect();
        const p = reduce ? 1 : clamp((H * 0.85 - (r.top - top)) / (H * 0.55 + r.height * 0.6));
        words.forEach((w, i) => w.classList.toggle("on", i / words.length < p));
      }
      if (h1 && !reduce) {
        const hk = clamp(y / H);
        h1.style.transform = `translateY(${hk * -50}px) scale(${1 - hk * 0.06})`;
        h1.style.opacity = String(1 - hk * 0.7);
      }
      if (pin && cn) {
        const pr = pin.getBoundingClientRect();
        const pp = clamp(-(pr.top - top) / (pr.height - H));
        const n = Math.min(3, Math.floor(pp * 4));
        if (n !== cur) {
          cur = n;
          steps.forEach((s, i) => s.classList.toggle("on", i === n));
          rail.forEach((s, i) => s.classList.toggle("on", i === n));
          if (reduce) cn.textContent = `0${n + 1}`;
          else {
            cn.style.transform = "translateY(110%)";
            clearTimeout(swap);
            swap = setTimeout(() => {
              cn.textContent = `0${n + 1}`;
              cn.style.transition = "none";
              cn.style.transform = "translateY(-110%)";
              requestAnimationFrame(() => { cn.style.transition = ""; cn.style.transform = "none"; });
            }, 260);
          }
        }
      }
      if (hz && trk) {
        const hr = hz.getBoundingClientRect();
        const hp = clamp(-(hr.top - top) / (hr.height - H));
        const span = Math.max(0, trk.scrollWidth - el.clientWidth + 16);
        trk.style.transform = `translateX(${-hp * span}px)`;
        if (hzp) hzp.textContent = `0${1 + Math.min(TOOLS.length - 1, Math.floor(hp * TOOLS.length))} / 0${TOOLS.length}`;
      }
      cards.forEach((c, i) => {
        const nx = cards[i + 1];
        if (!nx || reduce) return;
        const d = clamp(((H - rel(nx)) / H) * 1.1);
        c.style.transform = `scale(${1 - d * 0.06})`;
        c.style.filter = `brightness(${1 - d * 0.12})`;
      });
      if (ft && wrap && ftop && fcols && word) {
        const FH = H + B;
        const wb = rel(wrap) + wrap.offsetHeight;
        const fp = clamp((FH - wb) / FH);
        ft.style.visibility = wb < FH + 40 ? "visible" : "hidden";
        word.style.setProperty("--fill", `${clamp(fp * 1.25) * 100}%`);
        if (!reduce) {
          ftop.style.transform = `translateY(${(1 - fp) * -10}vh)`;
          ftop.style.opacity = String(0.2 + fp * 0.8);
          fcols.style.transform = `translateY(${(1 - fp) * -5}vh)`;
          fcols.style.opacity = String(0.2 + fp * 0.8);
        }
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    sc.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    tick();

    // counters
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const t = e.target as HTMLElement;
      const n = Number(t.dataset.n);
      const t0 = performance.now();
      const f = (now: number) => {
        const k = reduce ? 1 : clamp((now - t0) / 1600);
        t.textContent = Math.round(n * (1 - Math.pow(1 - k, 4))).toLocaleString("en-IN");
        if (k < 1) requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
      io.unobserve(t);
    }));
    qa("[data-n]").forEach((n) => io.observe(n));

    return () => {
      document.documentElement.classList.remove("ld-page");
      sc.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      io.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(swap);
    };
  }, []);

  const start = () => openAuth("signup");
  const marquee = [...MARQUEE, ...MARQUEE];

  return (
    <div ref={root} className="ld">
      <div className="ld-prog" data-prog />
      <div className="ld-wrap" data-wrap>
        <header className="ld-hero">
          <h1 className="ld-h1" data-h1>
            <span className="ln"><span>Study like</span></span>
            <span className="ln"><span>the exam<i className="ld-chip" aria-hidden /></span></span>
            <span className="ln"><span>is <em>already</em> won.</span></span>
          </h1>
          <div className="ld-row">
            {me ? <p>Welcome back{me.first ? <>, <b>{me.first}</b></> : ""}. {me.streak > 0 ? `${me.streak}-day streak, keep it alive today.` : "A calm minute of practice today restarts your streak."}</p> : <p>One calm place for previous year questions, textbook-level notes, timed mocks and an AI Mentor that knows exactly where you lose marks.</p>}
            <div className="ld-stats">
              {me ? <>
                <div><b>{me.solved.toLocaleString("en-IN")}</b><small>Solved</small></div>
                <div><b>{Math.round(me.accuracy)}%</b><small>Accuracy</small></div>
                <div><b>{me.streak}</b><small>Day streak</small></div>
              </> : <>
                <div><b data-n={TOTAL_QUESTIONS}>0</b><small>Questions</small></div>
                <div><b data-n={PAPERS}>0</b><small>Papers</small></div>
                <div><b data-n="10">0</b><small>Years</small></div>
              </>}
            </div>
            <div className="ld-cta-row">
              {me ? <>
                {me.hasActiveSession
                  ? <button type="button" className="ld-btn" onClick={me.onResume}><span><RollText>Resume test</RollText></span><Arrow /></button>
                  : <Link href="/setup" className="ld-btn"><span><RollText>Start a test</RollText></span><Arrow /></Link>}
                <Link href="/mistakes" className="ld-sub">Review mistakes</Link>
              </> : <>
                <button type="button" className="ld-btn" onClick={start}><span><RollText>Start free</RollText></span><Arrow /></button>
                <Link href="/setup" className="ld-sub">Try a sample test</Link>
              </>}
            </div>
          </div>
        </header>

        <div className="ld-mq" aria-hidden><div>{marquee.map((m, i) => <span key={i}>{m}</span>)}</div></div>

        {me && (
          <section className="ld-me">
            <div className="eyebrow mono"><span>Today</span><span>{me.daysToGate != null ? `${me.daysToGate} days to GATE` : "Your desk"}</span></div>
            <div className="ld-me-grid">
              <Link href="/planner" className="ld-me-c" data-cur><small>01 · Plan</small><b>Today&apos;s blocks</b><span>Open your study plan for today.</span></Link>
              <Link href={me.weakest ? "/mistakes" : "/setup"} className="ld-me-c" data-cur><small>02 · Fix</small><b>{me.weakest ?? "Start a sectional"}</b><span>{me.weakest ? "Your weakest topic right now. Revise it." : "Solve a few questions to find your weak topics."}</span></Link>
              <Link href="/analytics" className="ld-me-c" data-cur><small>03 · Track</small><b>Your analytics</b><span>Progress, readiness and the rest of your dashboard.</span></Link>
            </div>
          </section>
        )}

        <section className="ld-scrub">
          <div className="eyebrow mono"><span>(01) Why it works</span><span>Keep scrolling</span></div>
          <p data-scr aria-label={STATEMENT}>
            {STATEMENT.split(" ").map((w, i, a) => (
              <span key={i} aria-hidden className={GOLD.test(w.toLowerCase()) ? "g" : ""}>{w}{i < a.length - 1 ? " " : ""}</span>
            ))}
          </p>
        </section>

        <section className="ld-pin" data-pin>
          <div className="st">
            <div className="ld-counter" aria-hidden><span className="n" data-cn>01</span></div>
            <div className="ld-steps">
              {STEPS.map((s, i) => (
                <div key={s.k} data-step className={i === 0 ? "on" : ""}><small>{s.k}</small><h3>{s.h}</h3><p>{s.p}</p></div>
              ))}
            </div>
            <div className="ld-rail" data-rail aria-hidden>
              {["01 Learn", "02 Solve", "03 Rehearse", "04 Rank"].map((r, i) => <i key={r} className={i === 0 ? "on" : ""}>{r}</i>)}
            </div>
          </div>
        </section>

        <section className="ld-hz" data-hz>
          <div className="st">
            <div className="head mono"><span>(02) The toolkit</span><span data-hzp>01 / 05</span></div>
            <div className="ld-track" data-trk>
              {TOOLS.map((t) => (
                <Link key={t.n} href={t.href} className="ld-card" data-cur>
                  <div><i>{t.n}</i><h3>{t.h}</h3><p>{t.p}</p></div>
                  <div className="tick">{t.t}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Showcase />

        <section className="ld-stack">
          <div className="eyebrow mono">(04) How a week goes</div>
          {WEEK.map((w) => (
            <div key={w.c} data-sc className={`ld-sc ${w.c}`}><div><span className="tag">{w.tag}</span><h3>{w.h}</h3></div><p>{w.p}</p></div>
          ))}
        </section>
      </div>

      <footer className="ld-ft" data-ft>
        <div className="ftop" data-ftop>
          <div><span className="lbl mono">Ready when you are</span><h2>Start at<br />step one.</h2></div>
          {me ? <Link href="/setup" className="ld-btn on-ink"><span><RollText>Start a test</RollText></span><Arrow /></Link> : <button type="button" className="ld-btn on-ink" onClick={start}><span><RollText>Start free</RollText></span><Arrow /></button>}
        </div>
        <div className="fcols" data-fcols>
          <div><h4>Practise</h4><Link href="/setup">Test centre</Link><Link href="/pyq">Previous year questions</Link><Link href="/study">Study</Link><Link href="/gate-cse">GATE branches</Link></div>
          <div><h4>Company</h4><Link href="/about">About</Link><Link href="/compare">How we compare</Link><Link href="/contact">Contact</Link></div>
          <div><h4>Legal</h4><Link href="/terms">Terms</Link><Link href="/privacy">Privacy</Link><Link href="/cookies">Cookies</Link><Link href="/refunds">Refunds</Link><Link href="/disclaimer">Disclaimer</Link></div>
          <div><h4>Follow</h4><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a><a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer">YouTube</a><a href={TELEGRAM_FOLDER} target="_blank" rel="noopener noreferrer">Telegram</a></div>
        </div>
        <div className="ld-word" data-word aria-hidden>RENYXERA</div>
        <div className="ld-fbot mono">
          <span>© 2026 RENYXERA</span>
          <button type="button" onClick={() => document.getElementById("app-scroll")?.scrollTo({ top: 0, behavior: "smooth" })}>Back to top ↑</button>
        </div>
      </footer>
    </div>
  );
}
