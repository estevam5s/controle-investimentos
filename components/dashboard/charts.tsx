'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger, createScope, type Scope, utils } from 'animejs';

interface BarChartProps {
  data: { label: string; value: number }[];
  color?: string;
  height?: number;
  format?: (v: number) => string;
}

export function BarChart({ data, color = 'hsl(var(--primary))', height = 220, format }: BarChartProps) {
  const ref = useRef<HTMLDivElement>(null);
  const scopeRef = useRef<Scope | null>(null);
  const max = Math.max(...data.map((d) => d.value));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const raf = requestAnimationFrame(() => {
      scopeRef.current = createScope({ root: el }).add(() => {
        utils.set('[data-bar]', { scaleY: 0, transformOrigin: 'bottom' });
        animate('[data-bar]', {
          scaleY: 1,
          delay: stagger(40),
          duration: 700,
          ease: 'out(3)',
        });
      });
    });
    return () => {
      cancelAnimationFrame(raf);
      scopeRef.current?.revert();
    };
  }, []);

  return (
    <div ref={ref} className="flex items-end gap-2" style={{ height }}>
      {data.map((d, i) => (
        <div key={i} className="flex flex-1 flex-col items-center justify-end gap-1.5">
          <span className="text-[10px] text-muted-foreground">{format ? format(d.value) : d.value}</span>
          <div
            data-bar
            className="w-full rounded-t"
            style={{ height: `${(d.value / max) * 100}%`, background: `linear-gradient(to top, ${color}40, ${color})` }}
          />
          <span className="text-[10px] text-muted-foreground">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

interface LineChartProps {
  data: { m: string; v: number }[];
  color?: string;
  height?: number;
}

export function LineChart({ data, color = 'hsl(var(--primary))', height = 220 }: LineChartProps) {
  const ref = useRef<HTMLDivElement>(null);
  const max = Math.max(...data.map((d) => d.v));
  const points = data.map((d, i) => ({
    x: (i / (data.length - 1)) * 600,
    y: 220 - (d.v / max) * 200,
  }));
  const path = points.map((p) => `${p.x},${p.y}`).join(' ');
  const area = `0,220 ${path} 600,220`;

  return (
    <div ref={ref} style={{ height }} className="w-full">
      <svg viewBox="0 0 600 220" className="h-full w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`grad-${color.replace(/[^a-z0-9]/gi, '')}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.4" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[44, 88, 132, 176].map((y) => (
          <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="hsl(var(--border))" strokeWidth="0.5" strokeDasharray="2 4" />
        ))}
        <polygon points={area} fill={`url(#grad-${color.replace(/[^a-z0-9]/gi, '')})`} />
        <polyline points={path} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="3" fill={color} />
        ))}
      </svg>
      <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
        {data.map((d) => <span key={d.m}>{d.m}</span>)}
      </div>
    </div>
  );
}

interface MultiLineChartProps {
  data: { m: string; [k: string]: string | number }[];
  series: { key: string; color: string; label: string }[];
  height?: number;
}

export function MultiLineChart({ data, series, height = 220 }: MultiLineChartProps) {
  const max = Math.max(...data.flatMap((d) => series.map((s) => Number(d[s.key]))));
  return (
    <div style={{ height }} className="w-full">
      <svg viewBox="0 0 600 220" className="h-full w-full" preserveAspectRatio="none">
        {[44, 88, 132, 176].map((y) => (
          <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="hsl(var(--border))" strokeWidth="0.5" strokeDasharray="2 4" />
        ))}
        {series.map((s) => {
          const points = data.map((d, i) => `${(i / (data.length - 1)) * 600},${220 - (Number(d[s.key]) / max) * 200}`).join(' ');
          return (
            <polyline
              key={s.key}
              points={points}
              fill="none"
              stroke={s.color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={s.key === 'cdi' ? '4 4' : undefined}
            />
          );
        })}
      </svg>
      <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
        {data.map((d) => <span key={d.m}>{d.m}</span>)}
      </div>
    </div>
  );
}

interface DonutProps {
  data: { label: string; pct: number; color: string; hex: string }[];
  centerLabel?: string;
  centerValue?: string;
}

export function Donut({ data, centerLabel = 'Total', centerValue = 'R$ 1,8M' }: DonutProps) {
  let offset = 0;
  return (
    <div className="flex items-center gap-6">
      <div className="relative h-32 w-32 flex-none">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          <circle cx="50" cy="50" r="40" fill="none" stroke="hsl(var(--muted))" strokeWidth="12" />
          {data.map((a) => {
            const len = (a.pct / 100) * 251.2;
            const el = (
              <circle
                key={a.label}
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke={a.hex}
                strokeWidth="12"
                strokeDasharray={`${len} 251.2`}
                strokeDashoffset={-offset}
                strokeLinecap="round"
              />
            );
            offset += len;
            return el;
          })}
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <div className="text-center">
            <p className="text-[10px] text-muted-foreground">{centerLabel}</p>
            <p className="font-sora text-sm font-semibold">{centerValue}</p>
          </div>
        </div>
      </div>
      <div className="flex-1 space-y-2">
        {data.map((a) => (
          <div key={a.label} className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 text-muted-foreground">
              <span className={`h-2 w-2 rounded-full ${a.color}`} />
              {a.label}
            </span>
            <span className="font-medium">{a.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface ProgressBarProps {
  label: string;
  current: string;
  target: string;
  pct: number;
  color?: string;
  eta?: string;
}

export function ProgressBar({ label, current, target, pct, color = 'bg-primary', eta }: ProgressBarProps) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="text-muted-foreground">{current} / {target}</span>
      </div>
      <div className="mt-2 h-3 overflow-hidden rounded-full bg-muted">
        <div className={`h-full rounded-full ${color} transition-all`} style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-1.5 flex items-center justify-between text-xs">
        <span className="font-medium text-primary">{pct}%</span>
        {eta && <span className="text-muted-foreground">{eta}</span>}
      </div>
    </div>
  );
}
