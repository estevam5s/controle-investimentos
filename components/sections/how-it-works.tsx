'use client';

import { motion } from 'framer-motion';
import { FilePlus2, DownloadCloud, Gauge, Brain } from 'lucide-react';
import { useReveal } from '@/hooks/use-reveal';

const steps = [
  {
    icon: FilePlus2,
    step: '01',
    title: 'Cadastre seus ativos',
    desc: 'Adicione ações, FIIs, ETFs, renda fixa, cripto e investimentos internacionais em segundos.',
  },
  {
    icon: DownloadCloud,
    step: '02',
    title: 'Importe seus investimentos',
    desc: 'Importe posições de corretoras via arquivo, API ou importe manual em poucos cliques.',
  },
  {
    icon: Gauge,
    step: '03',
    title: 'Acompanhe os indicadores',
    desc: 'Patrimônio, rentabilidade, dividendos, benchmark e IR — tudo calculado automaticamente.',
  },
  {
    icon: Brain,
    step: '04',
    title: 'Tome decisões com inteligência',
    desc: 'Use insights, alertas e recomendações da IA para rebalancear e crescer seu patrimônio.',
  },
];

export function HowItWorks() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="how" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3.5 py-1.5 text-xs font-medium text-primary"
          >
            Como funciona
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-5 font-sora text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl"
          >
            Comece a controlar seu patrimônio em{' '}
            <span className="gradient-text">4 passos</span>.
          </motion.h2>
        </div>

        <div className="relative mt-16">
          {/* Connecting line */}
          <div
            className="absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent lg:block"
            aria-hidden
          />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 24 }}
                animate={visible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="relative text-center"
              >
                <div className="relative mx-auto mb-5 grid h-24 w-24 place-items-center">
                  <div
                    className="absolute inset-0 rounded-full opacity-30 blur-xl"
                    style={{ background: 'radial-gradient(circle, hsl(var(--primary) / 0.5), transparent 70%)' }}
                  />
                  <span className="relative grid h-16 w-16 place-items-center rounded-2xl border border-border bg-card/80 backdrop-blur-xl">
                    <s.icon className="h-7 w-7 text-primary" />
                  </span>
                  <span className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground shadow-[0_0_20px_-4px_hsl(var(--primary))]">
                    {s.step}
                  </span>
                </div>
                <h3 className="font-sora text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
