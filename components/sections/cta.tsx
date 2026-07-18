'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import { useReveal } from '@/hooks/use-reveal';

export function CTA() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="cta" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card/60 to-secondary/10 p-10 text-center sm:p-16"
        >
          {/* Glow */}
          <div
            className="absolute left-1/2 top-0 h-64 w-[700px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
            style={{ background: 'radial-gradient(circle, hsl(var(--primary) / 0.4), transparent 65%)' }}
            aria-hidden
          />
          <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />

          <div className="relative">
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={visible ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background/40 px-4 py-1.5 text-xs font-medium text-primary backdrop-blur"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Comece hoje, grátis
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.18, duration: 0.6 }}
              className="mx-auto mt-6 max-w-3xl font-sora text-4xl font-semibold leading-tight tracking-tight text-balance sm:text-5xl lg:text-6xl"
            >
              Tome o controle do seu{' '}
              <span className="gradient-text">patrimônio</span> hoje mesmo.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.26, duration: 0.6 }}
              className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground text-balance"
            >
              Junte-se a milhares de investidores que centralizam toda sua vida financeira em uma
              plataforma inteligente.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.34, duration: 0.6 }}
              className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <a
                href="#signup"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-4 text-base font-semibold text-primary-foreground shadow-[0_0_48px_-8px_hsl(var(--primary)/0.9)] transition-all hover:brightness-110 hover:shadow-[0_0_64px_-4px_hsl(var(--primary))]"
              >
                Criar conta gratuita
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#demo"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card/40 px-7 py-4 text-base font-medium backdrop-blur transition-colors hover:border-primary/40 hover:bg-card/60"
              >
                Agendar demonstração
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={visible ? { opacity: 1 } : {}}
              transition={{ delay: 0.45 }}
              className="mt-6 inline-flex items-center gap-2 text-xs text-muted-foreground"
            >
              <ShieldCheck className="h-4 w-4 text-primary" />
              Sem cartão de crédito. Dados protegidos com criptografia AES-256.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
