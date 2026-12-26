"use client";

/**
 * "Inside the app" on Home: a pinned stage. Scrolling moves through four features; each one is a small working demo you can play with
 * (flip bits in a Study lab, fight a Citadel Clash round, ask the Mentor why, fill the exam palette). Tabs also jump to a feature.
 * Everything is local state: no data, no network. Motion stops for reduced-motion.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MentorLogo } from "@/components/brand/mentor-logo";

const FEATURES = [
  { k: "01", h: "Study", p: "Textbook-depth notes with a lab in every topic.", href: "/study", cta: "Open Study" },
  { k: "02", h: "Citadel Clash", p: "Duel a friend on GATE questions. Right answers hit.", href: "/citadel-clash", cta: "Enter the arena" },
  { k: "03", h: "AI Mentor", p: "Ask why, and get your exact mistake explained.", href: "/ai-mentor", cta: "Meet the Mentor" },
  { k: "04", h: "Test centre", p: "The real hall, the real palette, the real clock.", href: "/setup", cta: "Start a test" },
] as const;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const prefersReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Where to go after trying a demo: quiet while you play, filled once you have finished it. */
function Go({ n, done }: { n: number; done?: boolean }) {
  const f = FEATURES[n];
  return <Link href={f.href} data-no-wipe className={done ? "sc-go" : "sc-next"}>{f.cta} →</Link>;
}

/* 1 · Study lab: two's complement bits */
function StudyDemo() {
  const [bits, setBits] = useState([1, 1, 1, 1, 0, 1, 1, 0]);
  const [tried, setTried] = useState(false);
  const u = bits.reduce((n, b) => n * 2 + b, 0);
  const s = bits[0] ? u - 256 : u;
  return (
    <div className="sc-demo">
      <small className="sc-kick">Digital logic · Number systems · Lab 3</small>
      <h4>Flip the bits. Watch the number.</h4>
      <div className="sc-bits" role="group" aria-label="Eight bits">
        {bits.map((b, i) => (
          <button key={i} type="button" className={b ? "on" : ""} aria-pressed={!!b} aria-label={`Bit ${7 - i}`}
            onClick={() => { setTried(true); setBits((x) => x.map((v, j) => (j === i ? 1 - v : v))); }}>{b}<i>{i === 0 ? "-128" : 2 ** (7 - i)}</i></button>
        ))}
      </div>
      <div className="sc-read"><div><b>{u}</b><small>unsigned</small></div><div><b className={s < 0 ? "neg" : ""}>{s}</b><small>two&apos;s complement</small></div></div>
      <p className="sc-hint">Try flipping the left-most bit: it carries a negative weight.</p>
      <Go n={0} done={tried} />
    </div>
  );
}

/* 2 · Citadel Clash: a tiny round */
const QS = [
  { q: "Which sort is NOT stable?", o: ["Merge sort", "Heap sort", "Insertion sort"], a: 1 },
  { q: "Worst case of binary search?", o: ["O(n)", "O(log n)", "O(n log n)"], a: 1 },
  { q: "Which needs a stack?", o: ["DFS", "BFS", "Dijkstra"], a: 0 },
  { q: "Which layer routes packets?", o: ["Transport", "Data link", "Network"], a: 2 },
  { q: "Which normal form removes partial dependency?", o: ["2NF", "1NF", "BCNF"], a: 0 },
];
function ClashDemo() {
  const [qi, setQi] = useState(0);
  const [me, setMe] = useState(100);
  const [foe, setFoe] = useState(100);
  const [fx, setFx] = useState<"" | "hit" | "miss">("");
  const [end, setEnd] = useState<"" | "win" | "lose">("");
  const q = QS[Math.min(qi, QS.length - 1)]; // a round ends within five questions, so none repeats
  const pick = (i: number) => {
    if (fx || end) return;
    const ok = i === q.a;
    setFx(ok ? "hit" : "miss");
    window.setTimeout(() => {
      const nf = ok ? Math.max(0, foe - 34) : foe;
      const nm = ok ? me : Math.max(0, me - 34);
      setFoe(nf); setMe(nm);
      setFx("");
      if (nf === 0 || nm === 0) {
        setEnd(nf === 0 ? "win" : "lose");
      } else setQi((n) => n + 1);
    }, prefersReduced() ? 80 : 650);
  };
  return (
    <div className="sc-demo sc-clash" data-fx={fx} data-end={end}>
      <small className="sc-kick">Live duel · first to break the other&apos;s citadel</small>
      <div className="sc-arena" aria-hidden>
        <div className="sc-tower me"><svg viewBox="0 0 60 80"><path d="M6 80V30h8v8h8v-8h8v8h8v-8h8v8h8V30h0v50z" /><path d="M24 80V58a6 6 0 0 1 12 0v22" className="gate" /></svg><i style={{ ["--hp" as string]: `${me}%` }}><b /></i><em>You</em></div>
        <span className="sc-shot" />
        <div className="sc-tower foe"><svg viewBox="0 0 60 80"><path d="M6 80V30h8v8h8v-8h8v8h8v-8h8v8h8V30h0v50z" /><path d="M24 80V58a6 6 0 0 1 12 0v22" className="gate" /></svg><i style={{ ["--hp" as string]: `${foe}%` }}><b /></i><em>Rival</em></div>
      </div>
      {end ? <><p className="sc-end">{end === "win" ? "Citadel broken. You win." : "Your citadel fell. Take it back in the arena."}</p><Go n={1} done /></> : (
        <>
          <h4 key={qi}>{q.q}</h4>
          <div className="sc-opts">{q.o.map((o, i) => <button key={o} type="button" onClick={() => pick(i)}>{String.fromCharCode(65 + i)}<span>{o}</span></button>)}</div>
          <div className="sc-clock" key={`c${qi}`} aria-hidden><b /></div>
          <Go n={1} />
        </>
      )}
    </div>
  );
}

/* 3 · Mentor: typed reply */
const REPLY = "You checked only the current request. Banker's algorithm needs a safe sequence for all processes. Let's find it step by step: first compute Need = Max - Allocation for every process.";
function MentorDemo() {
  const [n, setN] = useState(0);
  const [on, setOn] = useState(false);
  const t = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const ask = useCallback(() => {
    clearInterval(t.current);
    if (prefersReduced()) { setOn(true); setN(REPLY.length); return; }
    setOn(true); setN(0);
    let i = 0;
    t.current = setInterval(() => { i += 2; setN(i); if (i >= REPLY.length) clearInterval(t.current); }, 26);
  }, []);
  useEffect(() => () => clearInterval(t.current), []);
  return (
    <div className="sc-demo sc-chat">
      <small className="sc-kick">AI Mentor · reads your attempts</small>
      <p className="me">Why is my answer to this deadlock question wrong?</p>
      {on ? (
        <p className="ai"><MentorLogo className="h-7" mode="still" /><span>{REPLY.slice(0, n)}{n < REPLY.length && <u />}</span></p>
      ) : <button type="button" className="sc-go" onClick={ask}>Ask the Mentor →</button>}
      {!on || n >= REPLY.length ? <Go n={2} done={on} /> : null}
    </div>
  );
}

/* 4 · Test hall: the palette */
function HallDemo() {
  const [done, setDone] = useState(18);
  const st = (i: number) => (i >= done ? "" : i % 7 === 3 ? "wr" : i % 11 === 5 ? "mk" : "ok");
  return (
    <div className="sc-demo sc-hall">
      <small className="sc-kick">GATE CSE · 65 questions · 3 hours</small>
      <div className="sc-pal" role="img" aria-label={`${done} of 65 answered`}>{Array.from({ length: 65 }, (_, i) => <span key={i} className={st(i)}>{i + 1}</span>)}</div>
      <div className="sc-row"><div><b>{done}</b><small>/ 65 answered</small></div>
        {done < 65 ? <button type="button" data-no-wipe className="sc-go" onClick={() => setDone((d) => Math.min(65, d + 12))}>Answer more →</button> : <Go n={3} done />}</div>
      {done < 65 && <Go n={3} />}
    </div>
  );
}

export function Showcase() {
  const sec = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const cur = useRef(0);
  const range = useCallback(() => {
    const el = sec.current, sc = document.getElementById("app-scroll");
    if (!el || !sc) return null;
    const cs = getComputedStyle(el);
    const H = parseFloat(cs.getPropertyValue("--H")) || window.innerHeight;
    const T = parseFloat(cs.getPropertyValue("--T")) || 0;
    const doc = sc.scrollHeight - sc.clientHeight < 2;
    const top = doc ? T : sc.getBoundingClientRect().top;
    return { el, sc, H, top, doc };
  }, []);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      const r = range(); if (!r) return;
      const rect = r.el.getBoundingClientRect();
      const p = clamp(-(rect.top - r.top) / Math.max(1, rect.height - r.H));
      const n = Math.min(FEATURES.length - 1, Math.floor(p * FEATURES.length));
      if (n !== cur.current) { cur.current = n; setI(n); }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const sc = document.getElementById("app-scroll");
    sc?.addEventListener("scroll", on, { passive: true });
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    tick();
    return () => { sc?.removeEventListener("scroll", on); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, [range]);

  const jump = (n: number) => {
    const r = range(); if (!r) return;
    const rect = r.el.getBoundingClientRect();
    const span = rect.height - r.H;
    const y0 = (r.doc ? window.scrollY : r.sc.scrollTop) + (rect.top - r.top);
    const to = y0 + span * ((n + 0.5) / FEATURES.length);
    if (r.doc) window.scrollTo({ top: to, behavior: "smooth" }); else r.sc.scrollTo({ top: to, behavior: "smooth" });
  };

  const f = FEATURES[i];
  return (
    <section className="ld-show" ref={sec} data-show>
      <div className="st">
        <div className="head mono"><span>(03) Inside the app</span><span>0{i + 1} / 0{FEATURES.length}</span></div>
        <div className="sc-grid">
          <div className="sc-tabs" role="tablist" aria-label="Features">
            {FEATURES.map((x, n) => (
              <button key={x.k} type="button" role="tab" aria-selected={n === i} className={n === i ? "on" : ""} onClick={() => jump(n)}>
                <i>{x.k}</i><span>{x.h}</span>
              </button>
            ))}
            <div className="sc-copy" key={f.k}><p>{f.p}</p></div>
          </div>
          <div className="sc-stage">
            <div className="sc-pane" data-on={i === 0}><StudyDemo /></div>
            <div className="sc-pane" data-on={i === 1}><ClashDemo /></div>
            <div className="sc-pane" data-on={i === 2}><MentorDemo /></div>
            <div className="sc-pane" data-on={i === 3}><HallDemo /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
