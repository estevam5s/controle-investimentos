'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger, createScope, type Scope, utils } from 'animejs';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Wallet,
  Building2,
  Landmark,
  Coins,
  PieChart,
  Bitcoin,
  Globe2,
  PiggyBank,
  TrendingUp,
  CalendarClock,
  Receipt,
  Target,
  Scale,
  Bell,
  Brain,
  FileText,
  ArrowDownToLine,
  ArrowUpFromLine,
  History,
  Settings,
  User,
  CreditCard,
  HelpCircle,
  LogOut,
  ChevronLeft,
  Star,
  Calculator,
  ArrowRightLeft,
  CalendarDays,
  Newspaper,
  Gauge,
  DollarSign,
  BarChart3,
  RefreshCw,
  Zap,
} from 'lucide-react';
import { useDashboard } from './dashboard-context';
import { cn } from '@/lib/utils';

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}
interface NavGroup {
  title: string;
  items: NavItem[];
}

const groups: NavGroup[] = [
  {
    title: 'Visão geral',
    items: [
      { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { label: 'Patrimônio', href: '/dashboard/patrimonio', icon: TrendingUp },
      { label: 'Carteiras', href: '/dashboard/carteiras', icon: Wallet },
    ],
  },
  {
    title: 'Ativos',
    items: [
      { label: 'Ações', href: '/dashboard/acoes', icon: Building2 },
      { label: 'Renda Fixa', href: '/dashboard/renda-fixa', icon: Landmark },
      { label: 'FIIs', href: '/dashboard/fiis', icon: Coins },
      { label: 'ETFs', href: '/dashboard/etfs', icon: PieChart },
      { label: 'Criptomoedas', href: '/dashboard/cripto', icon: Bitcoin },
      { label: 'Fundos', href: '/dashboard/fundos', icon: PiggyBank },
      { label: 'Previdência', href: '/dashboard/previdencia', icon: Globe2 },
      { label: 'Internacional', href: '/dashboard/internacional', icon: Globe2 },
    ],
  },
  {
    title: 'Renda & proventos',
    items: [
      { label: 'Dividendos', href: '/dashboard/dividendos', icon: CalendarClock },
      { label: 'Proventos', href: '/dashboard/proventos', icon: Coins },
      { label: 'Aportes', href: '/dashboard/aportes', icon: ArrowDownToLine },
      { label: 'Retiradas', href: '/dashboard/retiradas', icon: ArrowUpFromLine },
      { label: 'Histórico', href: '/dashboard/historico', icon: History },
    ],
  },
  {
    title: 'Análise & IR',
    items: [
      { label: 'Indicadores', href: '/dashboard/indicadores', icon: TrendingUp },
      { label: 'Benchmark', href: '/dashboard/benchmark', icon: PieChart },
      { label: 'Imposto de Renda', href: '/dashboard/ir', icon: Receipt },
      { label: 'Metas', href: '/dashboard/metas', icon: Target },
      { label: 'Rebalanceamento', href: '/dashboard/rebalanceamento', icon: Scale },
      { label: 'Carteira ideal', href: '/dashboard/carteira-ideal', icon: Scale },
      { label: 'Scores & Risco', href: '/dashboard/score', icon: Gauge },
      { label: 'Alertas', href: '/dashboard/alertas', icon: Bell },
    ],
  },
  {
    title: 'Ferramentas',
    items: [
      { label: 'Watchlist', href: '/dashboard/watchlist', icon: Star },
      { label: 'Comparador', href: '/dashboard/comparador', icon: ArrowRightLeft },
      { label: 'Simulador', href: '/dashboard/simulador', icon: Calculator },
      { label: 'Projeção', href: '/dashboard/projecao', icon: TrendingUp },
    ],
  },
  {
    title: 'Mercado',
    items: [
      { label: 'Índices', href: '/dashboard/indices', icon: BarChart3 },
      { label: 'Moedas', href: '/dashboard/moedas', icon: DollarSign },
      { label: 'Cripto', href: '/dashboard/cripto-cotacoes', icon: Bitcoin },
      { label: 'Notícias', href: '/dashboard/noticias', icon: Newspaper },
      { label: 'Calendário', href: '/dashboard/calendario', icon: CalendarDays },
    ],
  },
  {
    title: 'Inteligência',
    items: [
      { label: 'Assistente IA', href: '/dashboard/ia', icon: Brain },
      { label: 'Relatórios', href: '/dashboard/relatorios', icon: FileText },
      { label: 'Sincronização', href: '/dashboard/sincronizacao', icon: RefreshCw },
    ],
  },
  {
    title: 'Conta',
    items: [
      { label: 'Perfil', href: '/dashboard/perfil', icon: User },
      { label: 'Assinatura', href: '/dashboard/assinatura', icon: CreditCard },
      { label: 'Preferências', href: '/dashboard/preferencias', icon: Settings },
      { label: 'Ajuda', href: '/dashboard/ajuda', icon: HelpCircle },
    ],
  },
];

export function Sidebar() {
  const { collapsed, setCollapsed, mobileOpen, setMobileOpen } = useDashboard();
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const scopeRef = useRef<Scope | null>(null);

  // Animate nav items in on mount / when collapsed toggles
  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    scopeRef.current = createScope({ root: el }).add(() => {
      utils.set('[data-navitem]', { opacity: 0, translateX: -12 });
      animate('[data-navitem]', {
        opacity: 1,
        translateX: 0,
        delay: stagger(18, { start: 60 }),
        duration: 400,
        ease: 'out(3)',
      });
    });
    return () => scopeRef.current?.revert();
  }, [collapsed]);

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/70 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        ref={navRef}
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex flex-col border-r border-border bg-background-soft/80 backdrop-blur-xl transition-[width,transform] duration-300 ease-out',
          collapsed ? 'w-[76px]' : 'w-[264px]',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Brand */}
        <div className="flex h-16 items-center gap-2.5 border-b border-border px-4">
          <Link href="/dashboard" className="flex items-center gap-2.5 overflow-hidden">
            <span className="grid h-9 w-9 flex-none place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-[0_0_24px_-4px_hsl(var(--primary)/0.6)]">
              <TrendingUp className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
            </span>
            {!collapsed && (
              <span className="font-sora text-sm font-semibold tracking-tight whitespace-nowrap">
                Controle<span className="text-muted-foreground"> de Inv.</span>
              </span>
            )}
          </Link>
          {!collapsed && (
            <button
              onClick={() => setCollapsed(true)}
              className="ml-auto grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground lg:flex"
              aria-label="Recolher menu"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Expand button (only when collapsed) */}
        {collapsed && (
          <button
            onClick={() => setCollapsed(false)}
            className="mx-3 mt-3 grid h-9 w-full place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
            aria-label="Expandir menu"
          >
            <ChevronLeft className="h-4 w-4 rotate-180" />
          </button>
        )}

        {/* Collapse toggle (floating) */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-20 z-10 hidden h-6 w-6 place-items-center rounded-full border border-border bg-background text-muted-foreground shadow-md transition-all hover:text-primary lg:grid"
          aria-label={collapsed ? 'Expandir menu' : 'Recolher menu'}
        >
          <ChevronLeft className={cn('h-3.5 w-3.5 transition-transform', collapsed && 'rotate-180')} />
        </button>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 [scrollbar-width:thin]">
          {groups.map((g) => (
            <div key={g.title} className="mb-5">
              {!collapsed && (
                <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground/70">
                  {g.title}
                </p>
              )}
              {collapsed && <div className="mb-2 border-t border-border/60" />}
              <ul className="space-y-0.5">
                {g.items.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href} data-navitem>
                      <Link
                        href={item.href}
                        title={collapsed ? item.label : undefined}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          'group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all',
                          active
                            ? 'bg-primary/10 text-primary'
                            : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
                        )}
                      >
                        {active && (
                          <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-primary shadow-[0_0_12px_-2px_hsl(var(--primary))]" />
                        )}
                        <item.icon
                          className={cn(
                            'h-4.5 w-4.5 flex-none transition-transform group-hover:scale-110',
                            active && 'text-primary'
                          )}
                        />
                        {!collapsed && <span className="truncate">{item.label}</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* User */}
        <div className="border-t border-border p-3">
          <div
            data-navitem
            className={cn(
              'flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-muted/60',
              collapsed && 'justify-center'
            )}
          >
            <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-gradient-to-br from-primary/30 to-secondary/20 font-sora text-xs font-semibold">
              US
            </span>
            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">Usuário</p>
                <p className="truncate text-xs text-muted-foreground">usuario@usuario.com</p>
              </div>
            )}
            {!collapsed && (
              <Link
                href="/login"
                className="grid h-8 w-8 flex-none place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-error/10 hover:text-error"
                aria-label="Sair"
              >
                <LogOut className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
