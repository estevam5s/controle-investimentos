'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger, createScope, type Scope, utils } from 'animejs';
import Link from 'next/link';
import { TrendingUp, Mail, Twitter, Linkedin, Instagram, Github, ArrowUp, Sun, Moon, Heart } from 'lucide-react';
import { useTheme } from 'next-themes';

const sections = [
  {
    id: 'plataforma',
    name: 'Plataforma',
    items: [
      { name: 'Dashboard', href: '/dashboard' },
      { name: 'Funcionalidades', href: '/#features' },
      { name: 'Inteligência Artificial', href: '/#ai' },
      { name: 'Segurança', href: '/#security' },
      { name: 'Como funciona', href: '/#how' },
    ],
  },
  {
    id: 'ativos',
    name: 'Ativos',
    items: [
      { name: 'Ações', href: '/acoes' },
      { name: 'FIIs', href: '/fiis' },
      { name: 'ETFs', href: '/etfs' },
      { name: 'Renda Fixa', href: '/renda-fixa' },
      { name: 'Criptomoedas', href: '/criptomoedas' },
      { name: 'Internacional', href: '/internacional' },
    ],
  },
  {
    id: 'recursos',
    name: 'Recursos',
    items: [
      { name: 'Blog', href: '/blog' },
      { name: 'Central de ajuda', href: '/ajuda' },
      { name: 'Documentação', href: '/docs' },
      { name: 'API', href: '/api-docs' },
      { name: 'Status', href: '/status' },
    ],
  },
  {
    id: 'empresa',
    name: 'Empresa',
    items: [
      { name: 'Sobre nós', href: '/sobre' },
      { name: 'Carreiras', href: '/carreiras' },
      { name: 'Contato', href: '/contato' },
      { name: 'Privacidade', href: '/privacidade' },
      { name: 'Termos', href: '/termos' },
    ],
  },
];

const socials = [
  { icon: Mail, href: 'mailto:contato@controledeinvestimentos.com.br', label: 'E-mail' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Github, href: '#', label: 'GitHub' },
];

const underline = 'hover:-translate-y-1 border border-dotted rounded-xl p-2.5 transition-transform';

function handleScrollTop() {
  if (typeof window !== 'undefined') {
    window.scroll({ top: 0, behavior: 'smooth' });
  }
}

export function Footer() {
  const { theme, setTheme } = useTheme();
  const rootRef = useRef<HTMLElement>(null);
  const scopeRef = useRef<Scope | null>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        scopeRef.current = createScope({ root: el }).add(() => {
          utils.set('[data-freveal]', { opacity: 0, translateY: 24 });
          animate('[data-freveal]', {
            opacity: 1,
            translateY: 0,
            delay: stagger(60, { start: 0 }),
            duration: 700,
            ease: 'out(3)',
          });
        });
        observer.disconnect();
      },
      { threshold: 0.1, rootMargin: '0px 0px -10% 0px' }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      scopeRef.current?.revert();
    };
  }, []);

  return (
    <footer ref={rootRef} className="border-border/20 mx-auto w-full border-t px-2 sm:px-4">
      {/* Brand + description */}
      <div data-freveal className="relative mx-auto grid max-w-7xl items-center justify-center gap-6 p-10 pb-0 md:flex">
        <Link href="/" className="flex items-center justify-center rounded-full">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary shadow-[0_0_24px_-4px_hsl(var(--primary)/0.6)]">
            <TrendingUp className="h-6 w-6 text-primary-foreground" strokeWidth={2.5} />
          </span>
        </Link>
        <p className="bg-transparent text-center text-xs leading-5 text-muted-foreground md:text-left md:max-w-2xl">
          Bem-vindo ao Controle de Investimentos, onde tecnologia e inteligência se encontram
          para transformar a forma como você gerencia seu patrimônio. Centralizamos toda sua vida
          financeira em uma única plataforma inteligente — carteiras, dividendos, rentabilidade e
          análise com IA. Nossa missão é empoderar investidores brasileiros a tomarem decisões
          melhores, com dados em tempo real e segurança de nível bancário.
        </p>
      </div>

      {/* Link columns */}
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="border-b border-dotted border-border/40" />
        <div data-freveal className="py-10">
          <div className="grid grid-cols-2 gap-6 md:flex md:flex-row md:justify-between md:gap-6">
            {sections.map((section) => (
              <div key={section.id} className="flex flex-col gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-foreground/80">{section.name}</p>
                <ul className="flex flex-col space-y-2">
                  {section.items.map((item) => (
                    <li key={item.name} className="flow-root">
                      <Link
                        href={item.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="border-b border-dotted border-border/40" />
      </div>

      {/* Socials + theme toggle */}
      <div data-freveal className="flex flex-wrap justify-center gap-y-6">
        <div className="flex flex-wrap items-center justify-center gap-3 gap-y-4 px-6">
          {socials.map((s) => (
            <Link
              key={s.label}
              aria-label={s.label}
              href={s.href}
              rel="noreferrer"
              target="_blank"
              className={underline + ' text-muted-foreground hover:text-primary'}
            >
              <s.icon className="h-5 w-5" strokeWidth={1.5} />
            </Link>
          ))}
        </div>

        {/* Theme toggle (dotted border pill) */}
        <div className="flex items-center justify-center">
          <div className="flex items-center rounded-full border border-dotted border-border/60">
            <button
              onClick={() => setTheme('light')}
              className="mr-3 rounded-full p-2 text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Tema claro"
            >
              <Sun className="h-5 w-5" strokeWidth={1} />
            </button>
            <button
              type="button"
              onClick={handleScrollTop}
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Voltar ao topo"
            >
              <ArrowUp className="h-3 w-3" />
            </button>
            <button
              onClick={() => setTheme('dark')}
              className="ml-3 rounded-full p-2 text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Tema escuro"
            >
              <Moon className="h-5 w-5" strokeWidth={1} />
            </button>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto mb-10 mt-10 flex flex-col justify-between text-center text-xs md:max-w-7xl">
        <div className="flex flex-row items-center justify-center gap-1 text-muted-foreground">
          <span>©</span>
          <span>{new Date().getFullYear()}</span>
          <span>Feito com</span>
          <Heart className="mx-1 h-4 w-4 animate-pulse text-primary" />
          <span>por</span>
          <Link
            aria-label="Controle de Investimentos"
            className="cursor-pointer font-bold text-foreground transition-colors hover:text-primary"
            href="/"
          >
            Controle de Investimentos
          </Link>
          <span>—</span>
          <span className="cursor-pointer text-muted-foreground transition-colors hover:text-primary">
            <Link aria-label="Home" href="/">
              controledeinvestimentos.com.br
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
