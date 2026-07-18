'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { animate, stagger, createScope, type Scope, utils } from 'animejs';
import { TrendingUp, Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('usuario@usuario.com');
  const [password, setPassword] = useState('usuario123');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);
  const scopeRef = useRef<Scope | null>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const raf = requestAnimationFrame(() => {
      scopeRef.current = createScope({ root: el }).add(() => {
        utils.set('[data-l]', { opacity: 0, translateY: 24 });
        animate('[data-l]', {
          opacity: 1,
          translateY: 0,
          delay: stagger(100, { start: 100 }),
          duration: 700,
          ease: 'out(3)',
        });
      });
    });
    return () => {
      cancelAnimationFrame(raf);
      scopeRef.current?.revert();
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setTimeout(() => {
      if (email === 'usuario@usuario.com' && password === 'usuario123') {
        router.push('/dashboard');
      } else {
        setError('Credenciais inválidas. Use usuario@usuario.com / usuario123');
        setLoading(false);
      }
    }, 700);
  };

  return (
    <div ref={rootRef} className="relative min-h-screen overflow-hidden bg-background">
      {/* Background */}
      <div className="absolute inset-0 grid-bg" aria-hidden />
      <div
        className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, hsl(var(--primary) / 0.25), transparent 65%)' }}
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4 py-12">
        <div className="grid w-full grid-cols-1 overflow-hidden rounded-3xl border border-border bg-card/60 backdrop-blur-xl lg:grid-cols-2">
          {/* Left: brand panel */}
          <div className="relative hidden flex-col justify-between p-10 lg:flex" style={{ background: 'linear-gradient(135deg, hsl(var(--primary)/0.08), hsl(var(--secondary)/0.06))' }}>
            <div data-l className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-[0_0_24px_-4px_hsl(var(--primary)/0.6)]">
                <TrendingUp className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
              </span>
              <span className="font-sora text-base font-semibold tracking-tight">
                Controle<span className="text-muted-foreground"> de Investimentos</span>
              </span>
            </div>

            <div data-l>
              <h2 className="font-sora text-3xl font-semibold leading-tight text-balance">
                Toda sua vida financeira em uma <span className="gradient-text">plataforma inteligente</span>.
              </h2>
              <p className="mt-4 text-sm text-muted-foreground">
                Patrimônio, dividendos, rentabilidade e análise com IA — tudo em um só lugar.
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                {['Carteiras consolidadas', 'Indicadores automáticos', 'IA para decisões'].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-primary" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div data-l className="flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Criptografia AES-256 · LGPD
            </div>
          </div>

          {/* Right: form */}
          <div className="p-8 sm:p-10">
            <div data-l className="mb-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
                <Sparkles className="h-3 w-3" /> Acesso à plataforma
              </span>
              <h1 className="mt-4 font-sora text-2xl font-semibold tracking-tight">Entrar na sua conta</h1>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Use as credenciais de demonstração abaixo para acessar.
              </p>
            </div>

            <form data-l onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">E-mail</label>
                <div className="relative mt-1.5">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-11 w-full rounded-xl border border-border bg-background-soft/50 pl-10 pr-3 text-sm focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground">Senha</label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type={show ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="h-11 w-full rounded-xl border border-border bg-background-soft/50 pl-10 pr-10 text-sm focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShow(!show)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label="Mostrar senha"
                  >
                    {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 text-muted-foreground">
                  <input type="checkbox" defaultChecked className="h-3.5 w-3.5 rounded border-border" />
                  Lembrar de mim
                </label>
                <a href="#" className="font-medium text-primary">Esqueci a senha</a>
              </div>

              {error && (
                <div className="rounded-lg border border-error/30 bg-error/5 px-3 py-2 text-xs text-error">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-[0_0_32px_-8px_hsl(var(--primary)/0.8)] transition-all hover:brightness-110 disabled:opacity-60"
              >
                {loading ? 'Entrando...' : 'Entrar'}
                {!loading && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
              </button>
            </form>

            <div data-l className="mt-6 rounded-xl border border-border bg-background-soft/40 p-3.5 text-xs">
              <p className="font-medium text-foreground">Credenciais de demonstração:</p>
              <p className="mt-1 text-muted-foreground">Login: <span className="font-mono text-primary">usuario@usuario.com</span></p>
              <p className="text-muted-foreground">Senha: <span className="font-mono text-primary">usuario123</span></p>
            </div>

            <p data-l className="mt-6 text-center text-xs text-muted-foreground">
              Não tem conta? <a href="#" className="font-medium text-primary">Criar conta grátis</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
