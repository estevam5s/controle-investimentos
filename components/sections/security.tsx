'use client';

import { motion } from 'framer-motion';
import { Lock, ShieldCheck, KeyRound, FileCheck, DatabaseBackup, Eye } from 'lucide-react';
import { useReveal } from '@/hooks/use-reveal';

const items = [
  { icon: Lock, title: 'Criptografia ponta a ponta', desc: 'Todos os dados sensíveis são criptografados em trânsito (TLS 1.3) e em repouso (AES-256).' },
  { icon: KeyRound, title: 'Autenticação robusta', desc: 'Suporte a 2FA, TOTP e biometria para garantir que só você acessa sua conta.' },
  { icon: DatabaseBackup, title: 'Backups automáticos', desc: 'Cópias de segurança contínuas e geograficamente distribuídas, com recuperação rápida.' },
  { icon: FileCheck, title: 'Conformidade LGPD', desc: 'Total aderência à Lei Geral de Proteção de Dados. Você controla seus dados.' },
  { icon: Eye, title: 'Privacidade primeiro', desc: 'Nunca vendemos seus dados. Sem rastreamento, sem compartilhamento com terceiros.' },
  { icon: ShieldCheck, title: 'Monitoramento 24/7', desc: 'Detecção de fraudes e atividades suspeitas em tempo integral.' },
];

export function Security() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="security" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3.5 py-1.5 text-xs font-medium text-primary"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Segurança & Privacidade
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-5 font-sora text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl"
            >
              Seu patrimônio merece{' '}
              <span className="gradient-text">proteção de nível bancário</span>.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-5 text-lg text-muted-foreground text-balance"
            >
              Tratamos seus dados com o mesmo rigor que instituições financeiras — porque sua
              confiança é o nosso ativo mais valioso.
            </motion.p>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {items.map((it, i) => (
                <motion.div
                  key={it.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={visible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.06 }}
                  className="rounded-2xl border border-border bg-card/40 p-4 card-hover"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
                    <it.icon className="h-4.5 w-4.5" />
                  </span>
                  <h3 className="mt-3 text-sm font-semibold">{it.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{it.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Visual shield */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={visible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto flex max-w-md items-center justify-center"
          >
            <div className="relative h-72 w-72">
              <div
                className="absolute inset-0 animate-pulse rounded-full opacity-30 blur-2xl"
                style={{ background: 'radial-gradient(circle, hsl(var(--primary) / 0.6), transparent 70%)' }}
              />
              <div className="absolute inset-8 rounded-full border border-primary/30" />
              <div className="absolute inset-16 rounded-full border border-primary/20" />
              <div className="absolute inset-24 rounded-full border border-primary/10" />
              <div className="absolute inset-0 grid place-items-center">
                <span className="grid h-24 w-24 place-items-center rounded-3xl bg-gradient-to-br from-primary/30 to-secondary/20 backdrop-blur-xl">
                  <ShieldCheck className="h-12 w-12 text-primary" strokeWidth={1.5} />
                </span>
              </div>
              {/* Orbiting badges */}
              {['AES-256', 'LGPD', '2FA', 'TLS 1.3'].map((b, i) => (
                <motion.span
                  key={b}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border bg-card/80 px-2.5 py-1 text-[10px] font-medium backdrop-blur"
                  style={{ transformOrigin: 'center' }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  <span
                    style={{
                      display: 'inline-block',
                      transform: `rotate(${i * 90}deg) translateY(-130px) rotate(-${i * 90}deg)`,
                    }}
                  >
                    {b}
                  </span>
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
