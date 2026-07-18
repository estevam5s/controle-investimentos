'use client';

import { Menu, Search, Bell, Plus, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useDashboard } from './dashboard-context';

export function Topbar() {
  const { setMobileOpen } = useDashboard();
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/70 px-4 backdrop-blur-xl sm:px-6">
      <button
        onClick={() => setMobileOpen(true)}
        className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground lg:hidden"
        aria-label="Abrir menu"
      >
        <Menu className="h-4.5 w-4.5" />
      </button>

      {/* Search */}
      <div className="relative hidden flex-1 max-w-md sm:block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          placeholder="Buscar ativo, carteira, transação..."
          className="h-10 w-full rounded-xl border border-border bg-background-soft/50 pl-10 pr-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="ml-auto flex items-center gap-2">
        <Link
          href="/dashboard/ia"
          className="hidden items-center gap-1.5 rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/10 sm:flex"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Assistente IA
        </Link>
        <button
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-sm font-semibold text-primary-foreground shadow-[0_0_24px_-6px_hsl(var(--primary)/0.7)] transition-all hover:brightness-110"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Novo aporte</span>
        </button>
        <button
          className="relative grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:text-foreground"
          aria-label="Notificações"
        >
          <Bell className="h-4.5 w-4.5" />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-primary" />
        </button>
      </div>
    </header>
  );
}
