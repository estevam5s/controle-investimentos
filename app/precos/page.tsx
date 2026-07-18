'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger, createScope, type Scope, utils } from 'animejs';
import { Check, Sparkles, TrendingUp, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Navbar } from '@/components/sections/navbar';
import { Footer } from '@/components/sections/footer';

const plans = [
  {
    name: 'Free',
    price: 'R$ 0',
    period: '/mês',
    desc: 'Para começar a organizar seus investimentos.',
    features: [
      'Até 2 carteiras',
      'Patrimônio consolidado',
      'Ações, FIIs e renda fixa',
      'Dividendos e proventos',
      '1 corretora conectada',
    ],
    cta: 'Começar grátis',
    highlighted: false,
  },
  {
    name: 'Premium',
    price: 'R$ 89',
    period: '/mês',
    desc: 'Para investidores ativos que querem mais controle.',
    features: [
      'Carteiras ilimitadas',
      'Todas as classes de ativos',
      'Indicadores avançados (Sharpe, beta)',
      'Benchmark e comparativos',
      'Cálculo de IR e DARFs',
      'Alertas inteligentes',
      '5 corretoras conectadas',
    ],
    cta: 'Assinar Premium',
    highlighted: true,
  },
  {
    name: 'Pro',
    price: 'R$ 199',
    period: '/mês',
    desc: 'Para investidores profissionais e quants.',
    features: [
      'Tudo do Premium',
      'Assistente IA completo',
      'Rebalanceamento automático',
      'Relatórios avançados em PDF',
      'API de integração',
      'Corretoras ilimitadas',
      'Suporte prioritário',
    ],
    cta: 'Assinar Pro',
    highlighted: false,
  },
];

export default function PrecosPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const scopeRef = useRef<Scope | null>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        scopeRef.current = createScope({ root: el }).add(() => {
          utils.set('[data-plan]', { opacity: 0, translateY: 30, rotateY: -8 });
          animate('[data-plan]', {
            opacity: 1,
            translateY: 0,
            rotateY: 0,
            delay: stagger(120, { start: 100 }),
            duration: 800,
            ease: 'out(3)',
          });
        });
        observer.disconnect();
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      scopeRef.current?.revert();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section ref={rootRef} className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 grid-bg" aria-hidden />
        <div
          className="absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
          style={{ background: 'radial-gradient(circle, hsl(var(--primary) / 0.2), transparent 65%)' }}
          aria-hidden
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3.5 py-1.5 text-xs font-medium text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Planos & Preços
            </span>
            <h1 className="mt-5 font-sora text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Escolha o plano que <span className="gradient-text">cresce com você</span>.
            </h1>
            <p className="mt-5 text-lg text-muted-foreground text-balance">
              Comece grátis. Faça upgrade quando precisar de mais poder — IA, relatórios e integrações.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {plans.map((p) => (
              <div
                key={p.name}
                data-plan
                className={`group relative overflow-hidden rounded-3xl border p-8 transition-all duration-500 ${
                  p.highlighted
                    ? 'border-primary/40 bg-gradient-to-b from-primary/10 to-card/40 glow-ring'
                    : 'border-border bg-card/40 hover:border-primary/30'
                }`}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Hover glow */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: 'radial-gradient(400px circle at 50% 0%, hsl(var(--primary) / 0.12), transparent 60%)' }}
                  aria-hidden
                />

                <div className="relative">
                  {p.highlighted && (
                    <span className="absolute -top-4 right-0 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-primary-foreground shadow-[0_0_20px_-4px_hsl(var(--primary))]">
                      <TrendingUp className="h-3 w-3" /> Mais popular
                    </span>
                  )}

                  <h3 className="font-sora text-xl font-semibold">{p.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>

                  <div className="mt-6 flex items-end gap-1">
                    <span className="font-sora text-4xl font-semibold tracking-tight">{p.price}</span>
                    <span className="mb-1 text-sm text-muted-foreground">{p.period}</span>
                  </div>

                  <Link
                    href="/login"
                    className={`group/cta mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all ${
                      p.highlighted
                        ? 'bg-primary text-primary-foreground shadow-[0_0_32px_-8px_hsl(var(--primary)/0.8)] hover:brightness-110'
                        : 'border border-border bg-card/40 hover:border-primary/40 hover:bg-card/60'
                    }`}
                  >
                    {p.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-1" />
                  </Link>

                  <ul className="mt-7 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-primary/15 text-primary">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        <span className="text-foreground/90">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-12 text-center text-sm text-muted-foreground">
            Todos os planos incluem criptografia AES-256, conformidade LGPD e suporte em português.
          </p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
