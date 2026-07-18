'use client';

import { motion } from 'framer-motion';
import { X, Check, FileSpreadsheet, LineChart, Clock, Zap, EyeOff, Eye, Brain, Bell } from 'lucide-react';
import { useReveal } from '@/hooks/use-reveal';

const before = [
  { icon: FileSpreadsheet, t: 'Planilhas manuais desatualizadas' },
  { icon: EyeOff, t: 'Patrimônio espalhado em várias corretoras' },
  { icon: Clock, t: 'Horas perdidas calculando rentabilidade' },
  { icon: X, t: 'Dividendos sem reinvestimento planejado' },
  { icon: X, t: 'IR calculado manualmente todo mês' },
  { icon: X, t: 'Sem insights ou recomendações inteligentes' },
];

const after = [
  { icon: LineChart, t: 'Tudo consolidado em um painel único' },
  { icon: Eye, t: 'Patrimônio líquido em tempo real' },
  { icon: Zap, t: 'Indicadores calculados automaticamente' },
  { icon: Check, t: 'Calendário de dividendos e reinvestimento' },
  { icon: Check, t: 'IR e DARFs gerados sozinhos' },
  { icon: Brain, t: 'IA sugere rebalanceamento e alertas' },
];

export function Benefits() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3.5 py-1.5 text-xs font-medium text-primary"
          >
            Antes & Depois
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-5 font-sora text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl"
          >
            A diferença entre{' '}
            <span className="text-error">sobreviver</span> e{' '}
            <span className="gradient-text">crescer com inteligência</span>.
          </motion.h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Before */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl border border-error/20 bg-error/5 p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-error/15 text-error">
                <X className="h-5 w-5" />
              </span>
              <h3 className="font-sora text-xl font-semibold">Antes</h3>
            </div>
            <ul className="space-y-4">
              {before.map((b, i) => (
                <motion.li
                  key={b.t}
                  initial={{ opacity: 0, x: -16 }}
                  animate={visible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <b.icon className="mt-0.5 h-5 w-5 flex-none text-error/70" />
                  <span className="text-sm text-muted-foreground">{b.t}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* After */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-3xl border border-primary/30 bg-primary/5 p-8 glow-ring"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15 text-primary">
                <Check className="h-5 w-5" strokeWidth={2.5} />
              </span>
              <h3 className="font-sora text-xl font-semibold">Depois</h3>
            </div>
            <ul className="space-y-4">
              {after.map((a, i) => (
                <motion.li
                  key={a.t}
                  initial={{ opacity: 0, x: 16 }}
                  animate={visible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <a.icon className="mt-0.5 h-5 w-5 flex-none text-primary" />
                  <span className="text-sm text-foreground/90">{a.t}</span>
                </motion.li>
              ))}
            </ul>
            <div className="mt-6 flex items-center gap-2 rounded-xl border border-primary/20 bg-background/40 px-4 py-3 text-xs text-muted-foreground">
              <Bell className="h-4 w-4 text-primary" />
              Tudo isso em uma única plataforma, com alertas em tempo real.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
