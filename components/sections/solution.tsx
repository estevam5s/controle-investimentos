'use client';

import { motion } from 'framer-motion';
import { Check, ArrowRight, Layers, BarChart3, Bell, Brain } from 'lucide-react';
import { useReveal } from '@/hooks/use-reveal';

const points = [
  'Toda sua carteira consolidada em um só lugar',
  'Patrimônio atualizado automaticamente',
  'Dividendos e proventos centralizados',
  'Rentabilidade por ativo, classe e carteira',
  'Alertas inteligentes e rebalanceamento',
  'Análise com inteligência artificial',
];

const features = [
  { icon: Layers, label: 'Consolidação' },
  { icon: BarChart3, label: 'Performance' },
  { icon: Bell, label: 'Alertas' },
  { icon: Brain, label: 'IA' },
];

export function Solution() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative py-24 sm:py-32">
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
        aria-hidden
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3.5 py-1.5 text-xs font-medium text-primary"
            >
              A solução
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-5 font-sora text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl"
            >
              Uma plataforma única para{' '}
              <span className="gradient-text">toda sua vida financeira</span>.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-5 text-lg text-muted-foreground text-balance"
            >
              O Controle de Investimentos unifica suas corretoras, carteiras e ativos em um painel
              inteligente — com indicadores, dividendos e análise automatizada por IA.
            </motion.p>

            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {points.map((p, i) => (
                <motion.li
                  key={p}
                  initial={{ opacity: 0, x: -16 }}
                  animate={visible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.06 }}
                  className="flex items-start gap-3 text-sm"
                >
                  <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-primary/15 text-primary">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span className="text-foreground/90">{p}</span>
                </motion.li>
              ))}
            </ul>

            <motion.a
              href="#cta"
              initial={{ opacity: 0, y: 16 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[0_0_32px_-8px_hsl(var(--primary)/0.8)] transition-all hover:brightness-110"
            >
              Criar minha conta grátis
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.a>
          </div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={visible ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="glow-ring overflow-hidden rounded-3xl border border-border bg-card/60 p-6 backdrop-blur-xl">
              <div className="grid grid-cols-2 gap-3">
                {features.map((f, i) => (
                  <motion.div
                    key={f.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={visible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                    className="rounded-2xl border border-border bg-background-soft/50 p-5"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15 text-primary">
                      <f.icon className="h-5 w-5" />
                    </span>
                    <p className="mt-3 font-sora text-sm font-semibold">{f.label}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Automatizado em tempo real.
                    </p>
                  </motion.div>
                ))}
              </div>
              <div className="mt-3 rounded-2xl border border-border bg-background-soft/50 p-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium">Patrimônio consolidado</p>
                  <span className="rounded-md bg-success/10 px-2 py-0.5 text-[10px] font-medium text-success">
                    +18,7%
                  </span>
                </div>
                <p className="mt-2 font-sora text-2xl font-semibold">R$ 1.842.930,00</p>
                <div className="mt-3 flex h-2 overflow-hidden rounded-full">
                  <div className="bg-primary" style={{ width: '38%' }} />
                  <div className="bg-accent" style={{ width: '24%' }} />
                  <div className="bg-secondary" style={{ width: '18%' }} />
                  <div className="bg-chart-4" style={{ width: '12%' }} />
                  <div className="bg-chart-5" style={{ width: '8%' }} />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
