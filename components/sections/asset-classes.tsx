'use client';

import { motion } from 'framer-motion';
import {
  Building2,
  Landmark,
  Coins,
  PieChart,
  Bitcoin,
  PiggyBank,
  Globe2,
  TrendingUp,
} from 'lucide-react';
import { useReveal } from '@/hooks/use-reveal';

const classes = [
  { icon: Building2, name: 'Ações', pct: '38%', color: 'from-primary/30 to-primary/5', text: 'text-primary' },
  { icon: Landmark, name: 'Renda Fixa', pct: '24%', color: 'from-accent/30 to-accent/5', text: 'text-accent' },
  { icon: Coins, name: 'FIIs', pct: '18%', color: 'from-secondary/30 to-secondary/5', text: 'text-secondary' },
  { icon: PieChart, name: 'ETFs', pct: '12%', color: 'from-chart-4/30 to-chart-4/5', text: 'text-chart-4' },
  { icon: Bitcoin, name: 'Criptomoedas', pct: '8%', color: 'from-chart-5/30 to-chart-5/5', text: 'text-chart-5' },
  { icon: PiggyBank, name: 'Fundos', pct: '—', color: 'from-primary/20 to-primary/5', text: 'text-primary' },
  { icon: Globe2, name: 'Internacional', pct: '—', color: 'from-accent/20 to-accent/5', text: 'text-accent' },
  { icon: TrendingUp, name: 'Previdência', pct: '—', color: 'from-secondary/20 to-secondary/5', text: 'text-secondary' },
];

export function AssetClasses() {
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
            Diversificação
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-5 font-sora text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl"
          >
            Todas as classes de ativos,{' '}
            <span className="gradient-text">em uma só visão</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-5 text-lg text-muted-foreground text-balance"
          >
            Diversifique entre renda fixa, ações, FIIs, ETFs, criptomoedas, fundos, previdência e
            investimentos internacionais — tudo consolidado.
          </motion.p>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {classes.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 24, rotateY: -10 }}
              animate={visible ? { opacity: 1, y: 0, rotateY: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br ${c.color} p-6 card-hover preserve-3d`}
            >
              <span className={`grid h-12 w-12 place-items-center rounded-xl bg-background/40 ${c.text} transition-transform group-hover:scale-110`}>
                <c.icon className="h-6 w-6" />
              </span>
              <p className="mt-4 font-sora text-base font-semibold">{c.name}</p>
              <p className="mt-1 text-2xl font-sora font-semibold text-muted-foreground">{c.pct}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
