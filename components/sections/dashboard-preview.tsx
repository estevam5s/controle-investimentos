'use client';

import { motion } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Coins,
  Target,
  Gauge,
  Activity,
  ArrowUpRight,
} from 'lucide-react';
import { useReveal } from '@/hooks/use-reveal';
import { Tilt } from '@/components/tilt';

const kpis = [
  { label: 'Patrimônio líquido', value: 'R$ 1.842.930', delta: '+12,4%', up: true, icon: Wallet },
  { label: 'Rentabilidade 12m', value: '+18,7%', delta: 'CDI +9,8%', up: true, icon: Gauge },
  { label: 'Dividendos / mês', value: 'R$ 4.218', delta: '+3,1%', up: true, icon: Coins },
  { label: 'Meta anual', value: '78%', delta: 'R$ 2,3M', up: true, icon: Target },
];

const assets = [
  { t: 'PETR4', c: 'Ações', v: '+4,2%', up: true, heat: 0.9 },
  { t: 'HGLG11', c: 'FIIs', v: '+2,1%', up: true, heat: 0.7 },
  { t: 'BOVA11', c: 'ETFs', v: '+1,4%', up: true, heat: 0.5 },
  { t: 'BTC', c: 'Crypto', v: '-0,8%', up: false, heat: 0.3 },
  { t: 'CDB Banco XP', c: 'Renda Fixa', v: '+0,9%', up: true, heat: 0.4 },
  { t: 'IVVB11', c: 'Internacional', v: '+3,2%', up: true, heat: 0.8 },
  { t: 'MXRF11', c: 'FIIs', v: '+0,6%', up: true, heat: 0.4 },
  { t: 'ITSA4', c: 'Ações', v: '-1,1%', up: false, heat: 0.2 },
];

const benchmark = [
  { m: 'Jan', me: 6, ibov: 4 },
  { m: 'Fev', me: 8, ibov: 3 },
  { m: 'Mar', me: 5, ibov: 6 },
  { m: 'Abr', me: 12, ibov: 7 },
  { m: 'Mai', me: 9, ibov: 5 },
  { m: 'Jun', me: 14, ibov: 8 },
  { m: 'Jul', me: 11, ibov: 6 },
  { m: 'Ago', me: 18, ibov: 9 },
];

export function DashboardPreview() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="dashboard" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3.5 py-1.5 text-xs font-medium text-primary"
          >
            <Activity className="h-3.5 w-3.5" />
            Dashboard completo
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-5 font-sora text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl"
          >
            Toda sua carteira em um painel{' '}
            <span className="gradient-text">de classe institucional</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-5 text-lg text-muted-foreground text-balance"
          >
            Indicadores, gráficos, heatmaps e comparativos de benchmark — tudo em tempo real,
            atualizado automaticamente.
          </motion.p>
        </div>

        {/* KPI row */}
        <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {kpis.map((k, i) => (
            <motion.div
              key={k.label}
              initial={{ opacity: 0, y: 24 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              className="rounded-2xl border border-border bg-card/40 p-5 card-hover"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15 text-primary">
                  <k.icon className="h-5 w-5" />
                </span>
                <span
                  className={`inline-flex items-center gap-0.5 text-xs font-medium ${
                    k.up ? 'text-success' : 'text-error'
                  }`}
                >
                  <ArrowUpRight className={`h-3 w-3 ${k.up ? '' : 'rotate-90'}`} />
                  {k.delta}
                </span>
              </div>
              <p className="mt-4 text-xs uppercase tracking-wide text-muted-foreground">
                {k.label}
              </p>
              <p className="mt-1 font-sora text-xl font-semibold">{k.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Main dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8"
        >
          <Tilt max={5} scale={1.005} className="group">
            <div className="glow-ring overflow-hidden rounded-3xl border border-border bg-card/70 backdrop-blur-xl">
              <div className="grid grid-cols-1 gap-0 lg:grid-cols-3">
                {/* Chart panel */}
                <div className="border-b border-border p-6 lg:col-span-2 lg:border-b-0 lg:border-r">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold">Evolução do patrimônio</p>
                      <p className="text-xs text-muted-foreground">Últimos 12 meses</p>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <span className="h-2 w-2 rounded-full bg-primary" /> Minha carteira
                      </span>
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <span className="h-2 w-2 rounded-full bg-chart-5" /> IBOVESPA
                      </span>
                    </div>
                  </div>

                  {/* SVG line chart */}
                  <div className="mt-6 h-56 w-full">
                    <svg viewBox="0 0 400 200" className="h-full w-full" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="gradMe" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.35" />
                          <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      {[40, 80, 120, 160].map((y) => (
                        <line
                          key={y}
                          x1="0"
                          y1={y}
                          x2="400"
                          y2={y}
                          stroke="hsl(var(--border))"
                          strokeWidth="0.5"
                          strokeDasharray="2 4"
                        />
                      ))}
                      {/* IBOV line */}
                      <polyline
                        points={benchmark
                          .map((b, i) => `${(i / (benchmark.length - 1)) * 400},${200 - b.ibov * 9}`)
                          .join(' ')}
                        fill="none"
                        stroke="hsl(var(--chart-5))"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                      />
                      {/* My portfolio area */}
                      <polygon
                        points={`0,200 ${benchmark
                          .map((b, i) => `${(i / (benchmark.length - 1)) * 400},${200 - b.me * 9}`)
                          .join(' ')} 400,200`}
                        fill="url(#gradMe)"
                      />
                      <polyline
                        points={benchmark
                          .map((b, i) => `${(i / (benchmark.length - 1)) * 400},${200 - b.me * 9}`)
                          .join(' ')}
                        fill="none"
                        stroke="hsl(var(--primary))"
                        strokeWidth="2.5"
                      />
                    </svg>
                  </div>
                  <div className="mt-3 flex justify-between text-[10px] text-muted-foreground">
                    {benchmark.map((b) => (
                      <span key={b.m}>{b.m}</span>
                    ))}
                  </div>
                </div>

                {/* Heatmap panel */}
                <div className="p-6">
                  <p className="text-sm font-semibold">Heatmap de ativos</p>
                  <p className="text-xs text-muted-foreground">Rentabilidade do dia</p>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {assets.map((a, i) => (
                      <motion.div
                        key={a.t}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={visible ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.4, delay: 0.4 + i * 0.05 }}
                        className="rounded-lg p-3"
                        style={{
                          background: a.up
                            ? `hsl(152 62% ${30 + a.heat * 25}% / ${0.3 + a.heat * 0.5})`
                            : `hsl(0 70% ${40 - a.heat * 15}% / ${0.3 + a.heat * 0.5})`,
                          border: `1px solid hsl(${a.up ? '152' : '0'} / 0.2)`,
                        }}
                      >
                        <p className="text-xs font-semibold">{a.t}</p>
                        <p className="text-[10px] text-muted-foreground">{a.c}</p>
                        <p
                          className={`mt-1 text-sm font-semibold ${
                            a.up ? 'text-success' : 'text-error'
                          }`}
                        >
                          {a.v}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom row: benchmark comparison + allocation */}
              <div className="grid grid-cols-1 border-t border-border lg:grid-cols-2">
                <div className="border-b border-border p-6 lg:border-b-0 lg:border-r">
                  <p className="text-sm font-semibold">Comparativo de benchmark</p>
                  <div className="mt-4 space-y-3">
                    {[
                      { l: 'Minha carteira', v: 18.7, c: 'bg-primary', w: '90%' },
                      { l: 'IBOVESPA', v: 9.2, c: 'bg-chart-5', w: '45%' },
                      { l: 'CDI', v: 9.8, c: 'bg-secondary', w: '48%' },
                      { l: 'S&P 500 (BRL)', v: 14.1, c: 'bg-accent', w: '70%' },
                    ].map((b) => (
                      <div key={b.l}>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">{b.l}</span>
                          <span className="font-medium">+{b.v}%</span>
                        </div>
                        <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={visible ? { width: b.w } : {}}
                            transition={{ duration: 0.8, delay: 0.5 }}
                            className={`h-full rounded-full ${b.c}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm font-semibold">Distribuição da carteira</p>
                  <div className="mt-4 flex items-center gap-6">
                    {/* Donut */}
                    <div className="relative h-28 w-28 flex-none">
                      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                        <circle cx="50" cy="50" r="40" fill="none" stroke="hsl(var(--muted))" strokeWidth="12" />
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="hsl(var(--primary))"
                          strokeWidth="12"
                          strokeDasharray="95 251"
                          strokeLinecap="round"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="hsl(var(--accent))"
                          strokeWidth="12"
                          strokeDasharray="60 251"
                          strokeDashoffset="-95"
                          strokeLinecap="round"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="hsl(var(--secondary))"
                          strokeWidth="12"
                          strokeDasharray="45 251"
                          strokeDashoffset="-155"
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 grid place-items-center">
                        <div className="text-center">
                          <p className="text-[10px] text-muted-foreground">Total</p>
                          <p className="font-sora text-sm font-semibold">R$ 1,8M</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex-1 space-y-2">
                      {[
                        { c: 'bg-primary', l: 'Ações', v: '38%' },
                        { c: 'bg-accent', l: 'Renda Fixa', v: '24%' },
                        { c: 'bg-secondary', l: 'FIIs', v: '18%' },
                        { c: 'bg-chart-4', l: 'Internacional', v: '12%' },
                        { c: 'bg-chart-5', l: 'Crypto', v: '8%' },
                      ].map((x) => (
                        <div key={x.l} className="flex items-center justify-between text-xs">
                          <span className="flex items-center gap-2 text-muted-foreground">
                            <span className={`h-2 w-2 rounded-full ${x.c}`} />
                            {x.l}
                          </span>
                          <span className="font-medium">{x.v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Tilt>
        </motion.div>
      </div>
    </section>
  );
}
