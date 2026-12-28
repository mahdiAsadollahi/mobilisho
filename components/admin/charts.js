"use client";

import { useState } from "react";
import { fa } from "@/lib/format";

export function SalesChart({ data }) {
  const [hover, setHover] = useState(null);
  const W = 720;
  const H = 260;
  const P = { l: 8, r: 8, t: 16, b: 28 };
  const max = Math.max(...data.map((d) => d.value)) * 1.12;
  const x = (i) => P.l + (i * (W - P.l - P.r)) / (data.length - 1);
  const y = (v) => P.t + (1 - v / max) * (H - P.t - P.b);
  const line = data.map((d, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(d.value).toFixed(1)}`).join(" ");
  const area = `${line} L${x(data.length - 1)} ${H - P.b} L${x(0)} ${H - P.b} Z`;
  const ticks = [0, 0.25, 0.5, 0.75, 1];
  const step = Math.ceil(data.length / 7);

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="نمودار فروش">
        <defs>
          <linearGradient id="sg" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="var(--color-signal)" stopOpacity=".22" />
            <stop offset="1" stopColor="var(--color-signal)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((t) => (
          <line key={t} x1={P.l} x2={W - P.r} y1={y(max * t)} y2={y(max * t)} stroke="var(--color-line)" strokeDasharray={t ? "3 5" : "0"} />
        ))}
        <path d={area} fill="url(#sg)" />
        <path d={line} fill="none" stroke="var(--color-signal)" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
        {data.map((d, i) =>
          i % step === 0 || i === data.length - 1 ? (
            <text key={i} x={x(i)} y={H - 8} textAnchor="middle" fontSize="11" fill="var(--color-mute)">
              {d.label}
            </text>
          ) : null
        )}
        {data.map((d, i) => (
          <rect
            key={i}
            x={x(i) - (W / data.length) / 2}
            y={0}
            width={W / data.length}
            height={H}
            fill="transparent"
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
          />
        ))}
        {hover != null ? (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={P.t} y2={H - P.b} stroke="var(--color-ink)" strokeOpacity=".15" />
            <circle cx={x(hover)} cy={y(data[hover].value)} r="5" fill="#fff" stroke="var(--color-signal)" strokeWidth="2.5" />
          </g>
        ) : null}
      </svg>
      {hover != null ? (
        <div
          className="pointer-events-none absolute top-2 rounded-xl bg-ink px-3 py-2 text-xs text-white shadow-lg"
          style={{ left: `${Math.min(88, Math.max(2, (x(hover) / W) * 100 - 6))}%` }}
        >
          <div className="text-white/60">{data[hover].label}</div>
          <b>{fa(data[hover].value)} تومان</b>
        </div>
      ) : null}
    </div>
  );
}

export function Donut({ segments }) {
  const total = segments.reduce((s, x) => s + x.value, 0);
  const r = 52;
  const c = 2 * Math.PI * r;
  let acc = 0;
  return (
    <div className="flex items-center gap-6">
      <svg viewBox="0 0 140 140" className="size-36 shrink-0 -rotate-90" role="img" aria-label="وضعیت سفارش‌ها">
        <circle cx="70" cy="70" r={r} fill="none" stroke="var(--color-fog)" strokeWidth="18" />
        {segments.map((s) => {
          const len = (s.value / total) * c;
          const el = (
            <circle key={s.label} cx="70" cy="70" r={r} fill="none" stroke={s.color} strokeWidth="18" strokeDasharray={`${len - 2} ${c - len + 2}`} strokeDashoffset={-acc} />
          );
          acc += len;
          return el;
        })}
        <text x="70" y="70" transform="rotate(90 70 70)" textAnchor="middle" dominantBaseline="middle" fontSize="22" fontWeight="800" fill="var(--color-ink)">
          {fa(total)}
        </text>
      </svg>
      <ul className="flex-1 space-y-2.5 text-sm">
        {segments.map((s) => (
          <li key={s.label} className="flex items-center gap-2.5">
            <span className="size-2.5 rounded-full" style={{ background: s.color }} />
            <span className="flex-1 text-ink-2">{s.label}</span>
            <b>{fa(s.value)}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Spark({ values, color = "var(--color-signal)" }) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const pts = values.map((v, i) => `${(i / (values.length - 1)) * 100},${100 - ((v - min) / (max - min || 1)) * 100}`).join(" ");
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-8 w-20">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
