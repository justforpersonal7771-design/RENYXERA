"use client";
// The Analytics charts live in their own file so the chart library (about 300 KB) loads after the page's text and numbers are drawn.
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer,
  AreaChart, Area, Cell, ReferenceLine,
} from "recharts";

function ChartTooltip({ active, payload, label, unit }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[var(--surface-elevated)] border border-[var(--border)] px-3 py-2.5 rounded-xl shadow-xl">
      <p className="font-bold text-[var(--text-primary)] mb-1 text-xs">{payload[0]?.payload?.full || label}</p>
      {payload.map((p: any, idx: number) => {
        const u = unit ?? (/accuracy/i.test(String(p.name)) ? "%" : "");
        return (
          <p key={idx} className="text-xs font-semibold flex items-center gap-1.5" style={{ color: p.color }}>
            <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
            {p.name}: <span className="font-num">{p.value}{u}</span>
          </p>
        );
      })}
    </div>
  );
}

export function SubjectChart({ subjectData, subjectMetric, metricName, metricColor, metricUnit, subjectFilter, onPick }: { subjectData: any[]; subjectMetric: string; metricName: string; metricColor: string; metricUnit: string; subjectFilter: string | null; onPick: (full: string) => void }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={subjectData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" opacity={0.1} horizontal={false} />
        <XAxis type="number" stroke="var(--text-muted)" fontSize={10} tickLine={false} axisLine={false} domain={subjectMetric === "accuracy" ? [0, 100] : [0, "auto"]} />
        <YAxis dataKey="name" type="category" width={120} stroke="var(--text-muted)" fontSize={10} tickLine={false} axisLine={false} />
        <RechartsTooltip cursor={{ fill: "var(--surface-secondary)" }} content={<ChartTooltip unit={metricUnit} />} />
        {subjectMetric === "time" && <ReferenceLine x={108} stroke="#f43f5e" strokeDasharray="4 4" />}
        <Bar
          dataKey={subjectMetric}
          name={metricName}
          radius={[0, 6, 6, 0]}
          maxBarSize={18}
          cursor="pointer"
          animationDuration={700}
          onClick={(d: any) => {
            const full = d?.full ?? d?.payload?.full;
            if (full) onPick(full);
          }}
        >
          {subjectData.map((s) => (
            <Cell key={s.full} fill={metricColor} fillOpacity={!subjectFilter || subjectFilter === s.full ? 1 : 0.25} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function TrendChart({ trendData, trendMetric }: { trendData: any[]; trendMetric: string }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={trendData}>
        <defs>
          <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={trendMetric === "accuracy" ? "#6366f1" : "#ec4899"} stopOpacity={0.4} />
            <stop offset="95%" stopColor={trendMetric === "accuracy" ? "#6366f1" : "#ec4899"} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" opacity={0.1} vertical={false} />
        <XAxis dataKey="session" stroke="var(--text-muted)" fontSize={10} tickLine={false} axisLine={false} interval="equidistantPreserveStart" />
        <YAxis stroke="var(--text-muted)" fontSize={10} tickLine={false} axisLine={false} />
        <RechartsTooltip content={<ChartTooltip unit={trendMetric === "accuracy" ? "%" : ""} />} cursor={{ stroke: "var(--border)", strokeWidth: 1, strokeDasharray: "4 4" }} />
        <Area
          key={trendMetric}
          type="monotone"
          dataKey={trendMetric}
          name={trendMetric === "accuracy" ? "Accuracy" : "Score"}
          stroke={trendMetric === "accuracy" ? "#6366f1" : "#ec4899"}
          strokeWidth={3}
          fill="url(#trendFill)"
          activeDot={{ r: 6, stroke: "var(--surface)", strokeWidth: 2 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function DiffChart({ diffData }: { diffData: any[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={diffData}>
        <CartesianGrid strokeDasharray="3 3" opacity={0.1} vertical={false} />
        <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={10} tickLine={false} axisLine={false} />
        <YAxis yAxisId="left" stroke="var(--text-muted)" fontSize={10} tickLine={false} axisLine={false} />
        <YAxis yAxisId="right" orientation="right" stroke="var(--text-muted)" fontSize={10} tickLine={false} axisLine={false} />
        <RechartsTooltip cursor={{ fill: "var(--surface-secondary)" }} content={<ChartTooltip />} />
        <Legend iconType="circle" wrapperStyle={{ paddingTop: "16px", fontSize: "11px" }} formatter={(v) => <span style={{ color: "var(--text-secondary)" }}>{v}</span>} />
        <Bar yAxisId="left" dataKey="Attempted" name="Questions solved" fill="#cbd5e1" radius={[6, 6, 0, 0]} maxBarSize={30} />
        <Bar yAxisId="right" dataKey="Accuracy" name="Accuracy" fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={30} />
      </BarChart>
    </ResponsiveContainer>
  );
}
