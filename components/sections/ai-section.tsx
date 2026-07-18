'use client';

import { motion } from 'framer-motion';
import { Brain, Sparkles, ShieldAlert, Scale, TrendingUp, Lightbulb } from 'lucide-react';
import { useReveal } from '@/hooks/use-reveal';

const aiFeatures = [
  {
    icon: Lightbulb,
    title: 'Insights automáticos',
    desc: 'A IA detecta padrões, oportunidades e desvios da sua estratégia — e te avisa em linguagem natural.',
  },
  {
    icon: TrendingUp,
    title: 'Recomendações inteligentes',
    desc: 'Sugestões de aporte e realocação com base no seu perfil, metas e cenário de mercado.',
  },
  {
    icon: ShieldAlert,
    title: 'Identificação de riscos',
    desc: 'Concentração, correlação e drawdown monitorados continuamente pela inteligência artificial.',
  },
  {
    icon: Scale,
    title: 'Rebalanceamento inteligente',
    desc: 'Proposta de rebalanceamento automática alinhada à sua alocação-alvo.',
  },
];

export function AISection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="ai" ref={ref} className="relative overflow-hidden py-24 sm:py-32">
      <div
        className="absolute left-1/2 top-1/2 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, hsl(var(--primary) / 0.2), transparent 65%)' }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Visual / chat mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, rotateY: 10 }}
            animate={visible ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 lg:order-1"
          >
            <div className="glow-ring overflow-hidden rounded-3xl border border-border bg-card/70 p-6 backdrop-blur-xl">
              <div className="flex items-center gap-3 border-b border-border pb-4">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary text-primary-foreground">
                  <Brain className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-sora text-sm font-semibold">Assistente de Investimentos</p>
                  <p className="text-xs text-muted-foreground">Análise de carteira com IA</p>
                </div>
                <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-success/10 px-2.5 py-1 text-[10px] font-medium text-success">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
                  Online
                </span>
              </div>

              <div className="mt-4 space-y-3">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={visible ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 }}
                  className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm bg-primary/15 px-4 py-2.5 text-sm"
                >
                  Como está minha carteira hoje?
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={visible ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 }}
                  className="max-w-[88%] rounded-2xl rounded-tl-sm border border-border bg-background-soft/60 px-4 py-3 text-sm"
                >
                  <p className="mb-2">Sua carteira está <span className="text-success font-medium">saudável</span>, com 3 pontos de atenção:</p>
                  <ul className="space-y-1.5 text-xs text-muted-foreground">
                    <li className="flex items-start gap-2"><Sparkles className="mt-0.5 h-3 w-3 flex-none text-primary" /> Concentração em PETR4 acima do recomendado (28%).</li>
                    <li className="flex items-start gap-2"><Sparkles className="mt-0.5 h-3 w-3 flex-none text-primary" /> Exposição em cripto acima do seu perfil moderado.</li>
                    <li className="flex items-start gap-2"><Sparkles className="mt-0.5 h-3 w-3 flex-none text-primary" /> R$ 42.000 parados em caixa — sugiro realocação.</li>
                  </ul>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={visible ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.7 }}
                  className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm bg-primary/15 px-4 py-2.5 text-sm"
                >
                  Pode rebalancear para mim?
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={visible ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.9 }}
                  className="max-w-[88%] rounded-2xl rounded-tl-sm border border-border bg-background-soft/60 px-4 py-3 text-sm"
                >
                  Pronto! Gerei um plano de rebalanceamento em 4 etapas. Você pode revisar e aplicar
                  com um clique.
                  <div className="mt-2 flex gap-2">
                    <button className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">Ver plano</button>
                    <button className="rounded-lg border border-border px-3 py-1.5 text-xs">Depois</button>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3.5 py-1.5 text-xs font-medium text-primary"
            >
              <Brain className="h-3.5 w-3.5" />
              Inteligência Artificial
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-5 font-sora text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl"
            >
              Uma IA que entende sua carteira{' '}
              <span className="gradient-text">como você deveria</span>.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-5 text-lg text-muted-foreground text-balance"
            >
              Insights automáticos, recomendações personalizadas, análise de risco e rebalanceamento
              inteligente — tudo conversando com você em linguagem natural.
            </motion.p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {aiFeatures.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={visible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                  className="rounded-2xl border border-border bg-card/40 p-5 card-hover"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15 text-primary">
                    <f.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-sora text-sm font-semibold">{f.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
