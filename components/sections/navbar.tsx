'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, TrendingUp, ChevronRight } from 'lucide-react';
import { useScrolled } from '@/hooks/use-scrolled';
import { cn } from '@/lib/utils';

const links = [
  { label: 'Plataforma', href: '#dashboard' },
  { label: 'Funcionalidades', href: '#features' },
  { label: 'Inteligência', href: '#ai' },
  { label: 'Segurança', href: '#security' },
  { label: 'Como funciona', href: '/#how' },
  { label: 'Preços', href: '/precos' },
  { label: 'FAQ', href: '/#faq' },
];

export function Navbar() {
  const scrolled = useScrolled(20);
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled ? 'py-3' : 'py-5'
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          className={cn(
            'flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 sm:px-6',
            scrolled ? 'glass-strong shadow-[var(--shadow-soft)]' : 'border border-transparent'
          )}
        >
          <a href="#" className="flex items-center gap-2.5" aria-label="Controle de Investimentos">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-[0_0_24px_-4px_hsl(var(--primary)/0.6)]">
              <TrendingUp className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
            </span>
            <span className="font-sora text-[15px] font-semibold tracking-tight">
              Controle<span className="text-muted-foreground"> de Investimentos</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-lg px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2 lg:flex">
            <a
              href="#login"
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Entrar
            </a>
            <a
              href="#cta"
              className="group inline-flex items-center gap-1 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[0_0_24px_-6px_hsl(var(--primary)/0.7)] transition-all hover:shadow-[0_0_32px_-4px_hsl(var(--primary)/0.9)]"
            >
              Começar grátis
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          <button
            className="grid h-10 w-10 place-items-center rounded-lg text-foreground lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Abrir menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-2 overflow-hidden lg:hidden"
            >
              <div className="glass-strong rounded-2xl p-3">
                <ul className="flex flex-col">
                  {links.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="block rounded-lg px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-2 flex flex-col gap-2 p-2">
                  <a
                    href="#login"
                    className="rounded-lg border border-border px-4 py-2.5 text-center text-sm font-medium"
                  >
                    Entrar
                  </a>
                  <a
                    href="#cta"
                    className="rounded-lg bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground"
                  >
                    Começar grátis
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
