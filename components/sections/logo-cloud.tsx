'use client';

import { motion } from 'framer-motion';

const logos = [
  'VORTX',
  'XP Investimentos',
  'Itaú Corretora',
  'Banco Inter',
  'Nubank',
  'Clear Corretora',
  'BTG Pactual',
  'Rico',
  'Agora Corretora',
  'Toro Investimentos',
];

export function LogoCloud() {
  return (
    <section className="relative border-y border-border/60 bg-background-soft/30 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground"
        >
          Investidores de todo o Brasil já controlam seu patrimônio conosco
        </motion.p>

        <div className="relative overflow-hidden mask-fade-b">
          <motion.div
            className="flex gap-12 whitespace-nowrap"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
          >
            {[...logos, ...logos].map((logo, i) => (
              <span
                key={i}
                className="font-sora text-lg font-semibold text-muted-foreground/70 transition-colors hover:text-foreground"
              >
                {logo}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
