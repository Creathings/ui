import * as React from "react";
import { cn } from "../../lib/utils";

export interface ChartDatum { label: string; value: number }
export interface ChartProps { data: ChartDatum[]; type?: "bar" | "line"; title: string; unit?: string; className?: string }

const W = 600, H = 220, PAD = { t: 12, r: 12, b: 28, l: 40 };

/** Dependency-free SVG chart. Colors come from design tokens, so it follows the theme. */
export function Chart({ data, type = "bar", title, unit = "", className }: ChartProps) {
  const max = Math.max(1, ...data.map((d) => d.value)) * 1.1;
  const iw = W - PAD.l - PAD.r, ih = H - PAD.t - PAD.b;
  const x = (i: number) => PAD.l + (data.length === 1 ? iw / 2 : (i / (data.length - 1)) * iw);
  const band = iw / Math.max(1, data.length);
  const y = (v: number) => PAD.t + ih - (v / max) * ih;
  const ticks = [0, 0.25, 0.5, 0.75, 1];
  return (
    <figure className={cn("w-full", className)}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} className="w-full text-muted-foreground">
        <title>{title}</title>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(max * t)} y2={y(max * t)} stroke="var(--border)" />
            <text x={PAD.l - 6} y={y(max * t) + 4} textAnchor="end" fontSize="11" fill="currentColor">{Math.round(max * t)}</text>
          </g>
        ))}
        {type === "bar" ? data.map((d, i) => (
          <rect key={d.label} x={PAD.l + i * band + band * 0.2} y={y(d.value)} width={band * 0.6} height={PAD.t + ih - y(d.value)} rx="2" fill="var(--primary)">
            <title>{`${d.label}: ${d.value}${unit}`}</title>
          </rect>
        )) : (
          <>
            <polyline fill="none" stroke="var(--primary)" strokeWidth="2" points={data.map((d, i) => `${x(i)},${y(d.value)}`).join(" ")} />
            {data.map((d, i) => <circle key={d.label} cx={x(i)} cy={y(d.value)} r="3.5" fill="var(--card)" stroke="var(--primary)" strokeWidth="2"><title>{`${d.label}: ${d.value}${unit}`}</title></circle>)}
          </>
        )}
        {data.map((d, i) => (
          <text key={d.label} x={type === "bar" ? PAD.l + i * band + band / 2 : x(i)} y={H - 8} textAnchor="middle" fontSize="11" fill="currentColor">{d.label}</text>
        ))}
      </svg>
    </figure>
  );
}
