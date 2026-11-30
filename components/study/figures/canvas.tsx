"use client";

import { useId, useMemo } from "react";
import type { DEdge, DNode, DiagramFig, GanttFig } from "@/lib/study/figures";
import { ArrowDefs, FigFrame, INK, MUTED, SUB, toneStyle } from "./shared";

/* ------------------------------------------------------------------ Gantt: time on one axis, one lane per row */

export function Gantt({ fig }: { fig: GanttFig }) {
  const maxT = Math.max(1, ...fig.lanes.flatMap((l) => l.spans.map((s) => s.to)), ...(fig.marks ?? []).map((m) => m.at));
  const minT = Math.min(0, ...fig.lanes.flatMap((l) => l.spans.map((s) => s.from)));
  const unitPx = Math.max(14, Math.min(34, Math.floor(620 / (maxT - minT))));
  const labelW = 78, top = fig.marks?.length ? 34 : 14, laneH = 38;
  const W = labelW + (maxT - minT) * unitPx + 18, H = top + fig.lanes.length * laneH + 30;
  const x = (t: number) => labelW + (t - minT) * unitPx;
  const ticks = fig.ticks ?? Array.from({ length: Math.floor(maxT - minT) + 1 }, (_, i) => minT + i).filter((t) => (maxT - minT <= 24 ? true : t % 2 === 0));
  return (
    <FigFrame title={fig.title} note={fig.note} label={fig.title ?? "Timeline"}>
      <div className="max-w-full overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} width={W} style={{ maxWidth: "100%", height: "auto" }} role="img" aria-label={fig.title ?? "Timeline"}>
          {(fig.marks ?? []).map((m, i) => (
            <g key={`m${i}`}>
              <line x1={x(m.at)} x2={x(m.at)} y1={top - 6} y2={top + fig.lanes.length * laneH} stroke={m.tone === "bad" ? "#dc2626" : "var(--st-accent)"} strokeWidth="1.4" strokeDasharray="4 3" />
              <text x={x(m.at)} y={top - 10} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={m.tone === "bad" ? "#dc2626" : "var(--st-accent)"}>{m.label}</text>
            </g>
          ))}
          {fig.lanes.map((l, i) => (
            <g key={l.name}>
              <text x={labelW - 8} y={top + i * laneH + laneH / 2 + 4} textAnchor="end" fontSize="12" fontWeight="800" fill={INK}>{l.name}</text>
              <line x1={labelW} x2={W - 14} y1={top + (i + 1) * laneH - 2} y2={top + (i + 1) * laneH - 2} stroke="var(--border)" strokeWidth="1" />
              {l.spans.map((s, k) => {
                const w = Math.max(2, (s.to - s.from) * unitPx);
                return (
                  <g key={k}>
                    <rect x={x(s.from) + 0.5} y={top + i * laneH + 4} width={w - 1} height={laneH - 12} rx="4" strokeWidth="1.5" style={toneStyle(s.tone)} />
                    {(s.label || s.sub) && <text x={x(s.from) + w / 2} y={top + i * laneH + laneH / 2 + (s.sub ? 0 : 3)} textAnchor="middle" fontSize={w < 26 ? 9.5 : 11.5} fontWeight="800" fill={INK}>{s.label}</text>}
                    {s.sub && <text x={x(s.from) + w / 2} y={top + i * laneH + laneH / 2 + 9} textAnchor="middle" fontSize="8.5" fill={SUB}>{s.sub}</text>}
                  </g>
                );
              })}
            </g>
          ))}
          <line x1={labelW} x2={W - 14} y1={top + fig.lanes.length * laneH} y2={top + fig.lanes.length * laneH} stroke={INK} strokeWidth="1.5" />
          {ticks.map((t) => (
            <g key={t}>
              <line x1={x(t)} x2={x(t)} y1={top + fig.lanes.length * laneH} y2={top + fig.lanes.length * laneH + 5} stroke={INK} strokeWidth="1.2" />
              <text x={x(t)} y={top + fig.lanes.length * laneH + 18} textAnchor="middle" fontSize="10.5" fill={SUB}>{t}</text>
            </g>
          ))}
          {fig.unit && <text x={W - 14} y={H - 2} textAnchor="end" fontSize="10" fill={MUTED}>{fig.unit}</text>}
        </svg>
      </div>
    </FigFrame>
  );
}

/* ------------------------------------------------------------------ Free-form diagram */

const dims = (n: DNode) => {
  const g = ["and", "or", "not", "nand", "nor", "xor", "xnor"].includes(n.shape ?? "");
  const w = n.w ?? (g ? 54 : n.shape === "circle" ? 46 : n.small ? 80 : 110);
  const h = n.h ?? (g ? 40 : n.shape === "circle" ? 46 : n.small ? 32 : 46);
  return { w, h };
};

/** Where the line from the node's centre towards (tx, ty) leaves the node's outline. */
function leave(n: DNode, tx: number, ty: number) {
  const { w, h } = dims(n);
  const dx = tx - n.x, dy = ty - n.y, len = Math.hypot(dx, dy) || 1;
  const sh = n.shape ?? "box";
  if (sh === "oval" || sh === "oval2" || sh === "circle") {
    const a = w / 2, b = h / 2, t = 1 / Math.sqrt((dx / len / a) ** 2 + (dy / len / b) ** 2);
    return { x: n.x + (dx / len) * t, y: n.y + (dy / len) * t };
  }
  if (sh === "diamond" || sh === "ddiamond") {
    const t = 1 / (Math.abs(dx / len) / (w / 2) + Math.abs(dy / len) / (h / 2));
    return { x: n.x + (dx / len) * t, y: n.y + (dy / len) * t };
  }
  const sx = (w / 2) / Math.max(Math.abs(dx), 1e-6), sy = (h / 2) / Math.max(Math.abs(dy), 1e-6), s = Math.min(sx, sy);
  return { x: n.x + dx * s, y: n.y + dy * s };
}

function gatePath(shape: string, l: number, t: number, w: number, h: number) {
  const m = t + h / 2;
  if (shape === "and" || shape === "nand") return `M${l} ${t} H${l + w * 0.5} A${w * 0.5} ${h / 2} 0 0 1 ${l + w * 0.5} ${t + h} H${l} Z`;
  if (shape === "or" || shape === "nor" || shape === "xor" || shape === "xnor") return `M${l} ${t} Q${l + w * 0.6} ${t} ${l + w} ${m} Q${l + w * 0.6} ${t + h} ${l} ${t + h} Q${l + w * 0.25} ${m} ${l} ${t} Z`;
  if (shape === "not") return `M${l} ${t} L${l + w * 0.82} ${m} L${l} ${t + h} Z`;
  if (shape === "mux") return `M${l} ${t} L${l + w} ${t + h * 0.18} L${l + w} ${t + h * 0.82} L${l} ${t + h} Z`;
  if (shape === "alu") return `M${l} ${t} L${l + w * 0.4} ${t} L${l + w * 0.5} ${t + h * 0.16} L${l + w * 0.6} ${t} L${l + w} ${t} L${l + w * 0.78} ${t + h} L${l + w * 0.22} ${t + h} Z`;
  return "";
}

function Shape({ n }: { n: DNode }) {
  const { w, h } = dims(n), l = n.x - w / 2, t = n.y - h / 2, st = toneStyle(n.tone), sw = 1.8, dash = n.dashed ? "5 3" : undefined;
  const sh = n.shape ?? "box";
  const gate = ["and", "or", "not", "nand", "nor", "xor", "xnor", "mux", "alu"].includes(sh);
  const bubble = sh === "nand" || sh === "nor" || sh === "xnor" || sh === "not";
  const lines = (n.label ?? "").split("\n");
  const fs = n.small ? 11 : lines.some((x) => x.length > 12) ? 11.5 : 13;
  return (
    <g>
      {(sh === "box" || sh === "stack") && <rect x={l} y={t} width={w} height={h} rx="4" strokeWidth={sw} strokeDasharray={dash} style={st} />}
      {sh === "stack" && <><rect x={l + 5} y={t - 5} width={w} height={h} rx="4" strokeWidth={sw} fill="none" stroke={INK} opacity="0.55" /><rect x={l + 10} y={t - 10} width={w} height={h} rx="4" strokeWidth={sw} fill="none" stroke={INK} opacity="0.3" /></>}
      {sh === "round" && <rect x={l} y={t} width={w} height={h} rx={Math.min(18, h / 2)} strokeWidth={sw} strokeDasharray={dash} style={st} />}
      {sh === "double" && <><rect x={l} y={t} width={w} height={h} rx="3" strokeWidth={sw} style={st} /><rect x={l + 4} y={t + 4} width={w - 8} height={h - 8} rx="2" strokeWidth="1.3" fill="none" stroke={INK} /></>}
      {(sh === "oval" || sh === "circle") && <ellipse cx={n.x} cy={n.y} rx={w / 2} ry={h / 2} strokeWidth={sw} strokeDasharray={dash} style={st} />}
      {sh === "oval2" && <><ellipse cx={n.x} cy={n.y} rx={w / 2} ry={h / 2} strokeWidth={sw} style={st} /><ellipse cx={n.x} cy={n.y} rx={w / 2 - 4} ry={h / 2 - 4} strokeWidth="1.3" fill="none" stroke={INK} /></>}
      {(sh === "diamond" || sh === "ddiamond") && <polygon points={`${n.x},${t} ${l + w},${n.y} ${n.x},${t + h} ${l},${n.y}`} strokeWidth={sw} strokeDasharray={dash} style={st} />}
      {sh === "ddiamond" && <polygon points={`${n.x},${t + 5} ${l + w - 8},${n.y} ${n.x},${t + h - 5} ${l + 8},${n.y}`} strokeWidth="1.3" fill="none" stroke={INK} />}
      {sh === "disk" && <><path d={`M${l} ${t + 8} v${h - 16} a${w / 2} 8 0 0 0 ${w} 0 v${-(h - 16)}`} strokeWidth={sw} style={st} /><ellipse cx={n.x} cy={t + 8} rx={w / 2} ry="8" strokeWidth={sw} style={st} /></>}
      {gate && <path d={gatePath(sh, l, t, w, h)} strokeWidth={sw} strokeLinejoin="round" style={st} />}
      {sh === "xor" || sh === "xnor" ? <path d={`M${l - 6} ${t} Q${l + w * 0.19} ${n.y} ${l - 6} ${t + h}`} fill="none" stroke={INK} strokeWidth={sw} /> : null}
      {bubble && <circle cx={sh === "not" ? l + w * 0.82 + 4.5 : l + w + 4.5} cy={n.y} r="4.5" strokeWidth={sw} style={{ ...st, fill: "var(--surface)" }} />}
      {lines.map((tx, i) => (
        <text key={i} x={gate ? n.x - (sh === "not" ? 6 : 0) : n.x} y={n.y + (i - (lines.length - 1) / 2) * (fs + 2) + (n.sub ? -4 : 4.5)} textAnchor="middle" fontSize={gate ? 10.5 : fs} fontWeight="800" fill={INK} textDecoration={n.key ? "underline" : undefined}>{tx}</text>
      ))}
      {n.sub && <text x={n.x} y={n.y + (lines.length - 1) * 7 + 12} textAnchor="middle" fontSize="10" fill={SUB}>{n.sub}</text>}
    </g>
  );
}

function Edge({ e, by, id }: { e: DEdge; by: Map<string, DNode>; id: string }) {
  const a = by.get(e.from), b = by.get(e.to);
  if (!a || !b) return null;
  const tone = e.tone === "hl" ? "var(--st-accent)" : e.tone === "bad" ? "#dc2626" : e.tone === "ok" ? "#16a34a" : INK;
  const marker = e.tone === "hl" ? `url(#${id}-a)` : `url(#${id}-n)`;
  const first = e.via?.[0] ?? [b.x, b.y], last = e.via?.[e.via.length - 1] ?? [a.x, a.y];
  const p = leave(a, first[0], first[1]), q = leave(b, last[0], last[1]);
  let d: string, mx: number, my: number;
  if (e.via?.length) {
    const pts = [[p.x, p.y], ...e.via, [q.x, q.y]];
    d = "M" + pts.map((v) => v.join(" ")).join(" L");
    const mid = pts[Math.floor(pts.length / 2)]; mx = mid[0]; my = mid[1] - 6;
  } else if (e.bend) {
    const dx = q.x - p.x, dy = q.y - p.y, L = Math.hypot(dx, dy) || 1;
    const cx = (p.x + q.x) / 2 - (dy / L) * e.bend, cy = (p.y + q.y) / 2 + (dx / L) * e.bend;
    d = `M${p.x} ${p.y} Q${cx} ${cy} ${q.x} ${q.y}`; mx = (p.x + 2 * cx + q.x) / 4; my = (p.y + 2 * cy + q.y) / 4;
  } else {
    d = `M${p.x} ${p.y} L${q.x} ${q.y}`; mx = (p.x + q.x) / 2; my = (p.y + q.y) / 2;
  }
  return (
    <g>
      <path d={d} fill="none" stroke={tone} strokeWidth={e.tone === "hl" ? 2.4 : 1.6} strokeDasharray={e.dashed ? "6 4" : undefined} markerEnd={e.arrow === "none" ? undefined : marker} markerStart={e.arrow === "both" ? `url(#${id}-r)` : undefined} />
      {e.double && <path d={d} fill="none" stroke="var(--surface)" strokeWidth="1" />}
      {e.label && <text x={mx} y={my - 4} textAnchor="middle" fontSize="11" fontWeight="800" fill={SUB} stroke="var(--surface)" strokeWidth="3" paintOrder="stroke">{e.label}</text>}
    </g>
  );
}

export function FreeDiagram({ fig }: { fig: DiagramFig }) {
  const id = useId().replace(/:/g, "");
  const by = useMemo(() => new Map(fig.nodes.map((n) => [n.id, n])), [fig.nodes]);
  return (
    <FigFrame title={fig.title} note={fig.note} label={fig.title ?? "Diagram"}>
      <div className="max-w-full overflow-x-auto">
        <svg viewBox={`0 0 ${fig.w} ${fig.h}`} width={fig.w} style={{ maxWidth: "100%", height: "auto" }} role="img" aria-label={fig.title ?? "Diagram"}>
          <ArrowDefs id={id} />
          <defs><marker id={`${id}-r`} viewBox="0 0 10 10" refX="1" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M10 0L0 5L10 10z" fill="var(--text-primary)" /></marker></defs>
          {fig.edges.map((e, i) => <Edge key={i} e={e} by={by} id={id} />)}
          {fig.nodes.map((n) => <Shape key={n.id} n={n} />)}
          {(fig.texts ?? []).map((t, i) => <text key={i} x={t.x} y={t.y} textAnchor={t.anchor ?? "middle"} fontSize={t.size ?? 11} fontWeight="700" fill={t.tone === "hl" ? "var(--st-accent)" : t.tone === "bad" ? "#dc2626" : SUB}>{t.text}</text>)}
        </svg>
      </div>
    </FigFrame>
  );
}
