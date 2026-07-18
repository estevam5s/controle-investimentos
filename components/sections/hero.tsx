'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger, createScope, type Scope, utils } from 'animejs';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Play,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
  Coins,
  ChevronRight,
  Terminal,
} from 'lucide-react';
import { Tilt } from '@/components/tilt';

const stats = [
  { label: 'Patrimônio', value: 'R$ 1.842.930', delta: '+12,4%', up: true },
  { label: 'Rentabilidade 12m', value: '+18,7%', delta: 'vs IBOV +9,2%', up: true },
  { label: 'Dividendos / mês', value: 'R$ 4.218', delta: '+3,1%', up: true },
];

const miniChart = [22, 28, 26, 34, 30, 42, 48, 46, 58, 64, 72, 88];

export function Hero() {
  // Page-load anime.js timeline
  const rootRef = useRef<HTMLDivElement>(null);
  const scopeRef = useRef<Scope | null>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const raf = requestAnimationFrame(() => {
      scopeRef.current = createScope({ root: el }).add(() => {
        // 1) badge
        animate('[data-load="badge"]', {
          opacity: [0, 1],
          translateY: [12, 0],
          duration: 600,
          ease: 'out(3)',
        });
        // 2) headline (word stagger)
        utils.set('[data-load="word"]', { opacity: 0, translateY: 24 });
        animate('[data-load="word"]', {
          opacity: 1,
          translateY: 0,
          delay: stagger(60, { start: 120 }),
          duration: 700,
          ease: 'out(3)',
        });
        // 3) subhead
        animate('[data-load="sub"]', {
          opacity: [0, 1],
          translateY: [20, 0],
          delay: 600,
          duration: 700,
          ease: 'out(3)',
        });
        // 4) CTAs
        animate('[data-load="cta"]', {
          opacity: [0, 1],
          translateY: [16, 0],
          delay: stagger(100, { start: 800 }),
          duration: 600,
          ease: 'out(3)',
        });
        // 5) trust row
        animate('[data-load="trust"]', {
          opacity: [0, 1],
          delay: 1100,
          duration: 600,
          ease: 'out(3)',
        });
        // 6) dashboard mockup
        utils.set('[data-load="mock"]', { opacity: 0, scale: 0.94, rotateY: -12 });
        animate('[data-load="mock"]', {
          opacity: 1,
          scale: 1,
          rotateY: 0,
          delay: 500,
          duration: 1000,
          ease: 'out(3)',
        });
        // 7) floating cards
        utils.set('[data-load="float"]', { opacity: 0, translateX: -20 });
        animate('[data-load="float"]', {
          opacity: 1,
          translateX: 0,
          delay: stagger(140, { start: 1100 }),
          duration: 700,
          ease: 'out(3)',
        });
        // 8) chart bars
        utils.set('[data-load="bar"]', { scaleY: 0, transformOrigin: 'bottom' });
        animate('[data-load="bar"]', {
          scaleY: 1,
          delay: stagger(40, { start: 1200 }),
          duration: 600,
          ease: 'out(3)',
        });
        // 9) KPI cards
        animate('[data-load="kpi"]', {
          opacity: [0, 1],
          translateY: [10, 0],
          delay: stagger(100, { start: 1300 }),
          duration: 500,
          ease: 'out(3)',
        });
      });
    });
    return () => {
      cancelAnimationFrame(raf);
      scopeRef.current?.revert();
    };
  }, []);

  // Mouse parallax for floating cards
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 18 });
  const py = useSpring(my, { stiffness: 60, damping: 18 });
  const layer1X = useTransform(px, [-0.5, 0.5], [-14, 14]);
  const layer1Y = useTransform(py, [-0.5, 0.5], [-10, 10]);
  const layer2X = useTransform(px, [-0.5, 0.5], [10, -10]);
  const layer2Y = useTransform(py, [-0.5, 0.5], [8, -8]);

  const words = [
    'Controle', 'todos', 'os', 'seus', 'investimentos', 'em', 'uma',
    'única', 'plataforma', 'inteligente.',
  ];

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
      onMouseMove={(e) => {
        const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
    >
      {/* Background grid + glow */}
      <div className="absolute inset-0 grid-bg" aria-hidden />
      <div
        className="absolute left-1/2 top-0 h-[480px] w-[820px] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
        style={{ background: 'radial-gradient(circle, hsl(var(--primary) / 0.22), transparent 65%)' }}
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* === LEFT: content === */}
        <div className="lg:col-span-6">
          <div
            data-load="badge"
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3.5 py-1.5 text-xs font-medium text-primary"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Plataforma inteligente para investidores
          </div>

          <h1 className="mt-6 font-sora text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {words.map((w, i) => (
              <span key={i} data-load="word" className="mr-[0.25em] inline-block">
                {w === 'investimentos' ? <span className="gradient-text">{w}</span> : w}
              </span>
            ))}
          </h1>

          <p
            data-load="sub"
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-balance"
          >
            Centralize carteiras, ações, FIIs, ETFs, renda fixa, criptomoedas e investimentos
            internacionais. Acompanhe patrimônio, dividendos e rentabilidade — e tome decisões
            com inteligência artificial.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              data-load="cta"
              href="/login"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground shadow-[0_0_40px_-8px_hsl(var(--primary)/0.8)] transition-all hover:shadow-[0_0_56px_-4px_hsl(var(--primary))] hover:brightness-110"
            >
              Começar gratuitamente
              <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              data-load="cta"
              href="/dashboard"
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card/40 px-6 py-3.5 text-base font-medium text-foreground backdrop-blur transition-colors hover:border-primary/40 hover:bg-card/60"
            >
              <Play className="h-4 w-4 text-primary" />
              Ver demonstração
            </a>
          </div>

          <div
            data-load="trust"
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground"
          >
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Criptografia ponta a ponta
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Conformidade LGPD
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Sem vender seus dados
            </span>
          </div>
        </div>

        {/* === RIGHT: dashboard mockup (terminal/command-prompt aesthetic) === */}
        <div className="lg:col-span-6">
          <div data-load="mock" className="group relative perspective-2000">
            {/* Floating mini cards (parallax layer 1) */}
            <motion.div
              style={{ x: layer1X, y: layer1Y }}
              className="absolute -left-4 top-16 z-20 hidden sm:block"
            >
              <div
                data-load="float"
                className="glass-strong animate-float-slow rounded-2xl p-3.5 shadow-[var(--shadow-elevated)]"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-success/15 text-success">
                    <Wallet className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Patrimônio</p>
                    <p className="font-sora text-sm font-semibold">R$ 1.842.930</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              style={{ x: layer2X, y: layer2Y }}
              className="absolute -right-3 top-40 z-20 hidden sm:block"
            >
              <div
                data-load="float"
                className="glass-strong animate-float rounded-2xl p-3.5 shadow-[var(--shadow-elevated)]"
                style={{ animationDelay: '1.2s' }}
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/15 text-accent">
                    <Coins className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Dividendos / mês</p>
                    <p className="font-sora text-sm font-semibold">R$ 4.218</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Main dashboard card with 3D tilt — command-prompt styled chrome */}
            <Tilt max={8} scale={1.01} className="relative">
              <div className="glow-ring overflow-hidden rounded-2xl border border-border bg-card/80 backdrop-blur-xl">
                {/* Terminal-style window chrome */}
                <div className="flex items-center justify-between border-b border-border bg-background-soft/80 px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-error/70" />
                    <span className="h-3 w-3 rounded-full bg-warning/70" />
                    <span className="h-3 w-3 rounded-full bg-success/70" />
                  </div>
                  <div className="flex items-center gap-2 rounded-md border border-border bg-background/60 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                    <Terminal className="h-3 w-3 text-primary" />
                    <span className="text-primary">~</span>
                    <span>controle-de-investimentos</span>
                    <span className="text-muted-foreground/60">— bash</span>
                  </div>
                  <div className="w-10" />
                </div>

                {/* Command prompt header line */}
                <div className="flex items-center gap-2 border-b border-border/60 bg-background-soft/40 px-4 py-2 font-mono text-[11px] text-muted-foreground">
                  <span className="text-primary">$</span>
                  <span>controle start --dashboard</span>
                  <span className="ml-auto inline-flex items-center gap-1 text-success">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
                    online
                  </span>
                </div>

                {/* Dashboard body */}
                <div className="grid grid-cols-12 gap-3 p-4">
                  {/* Sidebar */}
                  <div className="col-span-2 hidden flex-col gap-1.5 sm:flex">
                    {[
                      { icon: TrendingUp, label: 'Visão geral' },
                      { icon: Wallet, label: 'Carteiras' },
                      { icon: Coins, label: 'Ativos' },
                      { icon: Terminal, label: 'Crypto' },
                      { icon: ShieldCheck, label: 'Relatórios' },
                    ].map((item, i) => (
                      <div
                        key={item.label}
                        className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] ${
                          i === 0 ? 'bg-primary/10 text-primary' : 'text-muted-foreground'
                        }`}
                      >
                        <item.icon className="h-3.5 w-3.5" />
                        <span className="hidden md:inline">{item.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Main content */}
                  <div className="col-span-12 sm:col-span-10">
                    {/* Stat cards */}
                    <div className="grid grid-cols-3 gap-2.5">
                      {stats.map((s) => (
                        <div
                          key={s.label}
                          data-load="kpi"
                          className="rounded-xl border border-border bg-background-soft/50 p-2.5"
                        >
                          <p className="text-[9px] uppercase tracking-wide text-muted-foreground">{s.label}</p>
                          <p className="mt-1 font-sora text-xs font-semibold sm:text-sm">{s.value}</p>
                          <p className={`mt-0.5 text-[10px] font-medium ${s.up ? 'text-success' : 'text-error'}`}>
                            {s.delta}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Chart */}
                    <div className="mt-3 rounded-xl border border-border bg-background-soft/50 p-3">
                      <div className="mb-2 flex items-center justify-between">
                        <p className="text-[11px] font-medium text-foreground">Evolução do patrimônio</p>
                        <span className="rounded-md bg-success/10 px-1.5 py-0.5 text-[10px] font-medium text-success">
                          +18,7%
                        </span>
                      </div>
                      <div className="flex h-24 items-end gap-1">
                        {miniChart.map((h, i) => (
                          <div
                            key={i}
                            data-load="bar"
                            style={{ height: `${h}%` }}
                            className="flex-1 rounded-t bg-gradient-to-t from-primary/30 to-primary"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Allocation + asset rows */}
                    <div className="mt-3 grid grid-cols-2 gap-2.5">
                      <div className="rounded-xl border border-border bg-background-soft/50 p-3">
                        <p className="mb-2 text-[11px] font-medium">Distribuição</p>
                        <div className="flex h-2.5 overflow-hidden rounded-full">
                          <div className="h-full bg-primary" style={{ width: '38%' }} />
                          <div className="h-full bg-accent" style={{ width: '24%' }} />
                          <div className="h-full bg-secondary" style={{ width: '18%' }} />
                          <div className="h-full bg-chart-4" style={{ width: '12%' }} />
                          <div className="h-full bg-chart-5" style={{ width: '8%' }} />
                        </div>
                        <div className="mt-2 space-y-1">
                          {[
                            { c: 'bg-primary', l: 'Ações', v: '38%' },
                            { c: 'bg-accent', l: 'Renda Fixa', v: '24%' },
                            { c: 'bg-secondary', l: 'FIIs', v: '18%' },
                          ].map((x) => (
                            <div key={x.l} className="flex items-center justify-between text-[10px]">
                              <span className="flex items-center gap-1.5 text-muted-foreground">
                                <span className={`h-1.5 w-1.5 rounded-full ${x.c}`} />
                                {x.l}
                              </span>
                              <span className="font-medium">{x.v}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="rounded-xl border border-border bg-background-soft/50 p-3">
                        <p className="mb-2 text-[11px] font-medium">Top ativos</p>
                        <div className="space-y-1.5">
                          {[
                            { t: 'PETR4', v: '+4,2%', up: true },
                            { t: 'HGLG11', v: '+2,1%', up: true },
                            { t: 'BTC', v: '-0,8%', up: false },
                          ].map((a) => (
                            <div key={a.t} className="flex items-center justify-between text-[10px]">
                              <span className="font-medium">{a.t}</span>
                              <span className={`font-medium ${a.up ? 'text-success' : 'text-error'}`}>{a.v}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Terminal footer line */}
                <div className="flex items-center gap-2 border-t border-border/60 bg-background-soft/40 px-4 py-2 font-mono text-[10px] text-muted-foreground">
                  <span className="text-primary">$</span>
                  <span>sync carteiras —</span>
                  <span className="text-success">ok</span>
                  <ChevronRight className="ml-auto h-3 w-3" />
                </div>
              </div>
            </Tilt>

            {/* Glow under card */}
            <div
              className="absolute -bottom-8 left-1/2 h-24 w-3/4 -translate-x-1/2 rounded-full opacity-60 blur-3xl"
              style={{ background: 'radial-gradient(circle, hsl(var(--primary) / 0.4), transparent 70%)' }}
              aria-hidden
            />
          </div>
        </div>
      </div>
    </section>
  );
}
