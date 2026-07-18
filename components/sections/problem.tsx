'use client';

import { motion } from 'framer-motion';
import { FileSpreadsheet, Building2, Unlink, EyeOff, AlertTriangle, Clock } from 'lucide-react';
import { useAnimeReveal } from '@/hooks/use-anime-reveal';

const problems = [
  {
    icon: FileSpreadsheet,
    title: 'Planilhas espalhadas',
    desc: 'Dezenas de abas no Excel, versões conflitantes e dados desatualizados que ninguém confia.',
  },
  {
    icon: Building2,
    title: 'Múltiplas corretoras',
    desc: 'Seu dinheiro está em 5, 10, 15 instituições diferentes — e nenhuma conversa com a outra.',
  },
  {
    icon: Unlink,
    title: 'Informação descentralizada',
    desc: 'Ações aqui, FIIs ali, cripto em outra plataforma. Você nunca vê o quadro completo.',
  },
  {
    icon: EyeOff,
    title: 'Patrimônio invisível',
    desc: 'Sem uma visão consolidada, você não sabe quanto realmente tem — nem onde está crescendo.',
  },
  {
    icon: AlertTriangle,
    title: 'Dividendos perdidos',
    desc: 'Proventos, JCP e rendimentos espalhados sem controle. Dinheiro parado sem reinvestir.',
  },
  {
    icon: Clock,
    title: 'Tempo perdido',
    desc: 'Horas atualizando cotações manualmente todo mês. O tempo que deveria ser de análise.',
  },
];

export function Problem() {
  const ref = useAnimeReveal<HTMLDivElement>({ stagger: 70 });

  return (
    <section ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-error/30 bg-error/5 px-3.5 py-1.5 text-xs font-medium text-error"
          >
            O problema
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-5 font-sora text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl"
          >
            Sua vida financeira está{' '}
            <span className="text-error">espalhada</span> em vários lugares.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-5 text-lg text-muted-foreground text-balance"
          >
            Investidores modernos gerenciam patrimônio em planilhas, apps desconexos e múltiplas
            corretoras. O resultado: decisões lentas, dados errados e dinheiro parado.
          </motion.p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((p, i) => (
            <div
              key={p.title}
              data-reveal
              className="group rounded-2xl border border-border bg-card/40 p-6 transition-colors hover:border-error/30"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-error/10 text-error transition-transform group-hover:scale-110">
                <p.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-sora text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
