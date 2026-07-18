'use client';
import { PublicPage } from '@/components/sections/public-page';
import { Panel } from '@/components/dashboard/panel';
import { Building2, Landmark, Coins, PieChart, Bitcoin, Globe2 } from 'lucide-react';

const classes = [
  { icon: Building2, name: 'Ações', desc: 'Acompanhe cotações, proventos e sua posição em ações brasileiras com análise completa.' },
  { icon: Landmark, name: 'Renda Fixa', desc: 'CDBs, LCIs, LCAs, Tesouro Direto e debêntures centralizados com marcação a mercado.' },
  { icon: Coins, name: 'FIIs', desc: 'Gestão de fundos imobiliários com calendário de dividendos e yield calculado.' },
  { icon: PieChart, name: 'ETFs', desc: 'Controle ETFs nacionais e internacionais com benchmark automático.' },
  { icon: Bitcoin, name: 'Criptomoedas', desc: 'Integre exchanges e acompanhe suas posições em cripto em tempo real.' },
  { icon: Globe2, name: 'Internacional', desc: 'Investimentos no exterior com conversão automática para BRL.' },
];

export default function Page() {
  return (
    <PublicPage title="Ativos" description="Todas as classes de ativos em uma única plataforma inteligente.">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {classes.map((c) => (
          <div data-preveal key={c.name} className="rounded-2xl border border-border bg-card/40 p-6 card-hover">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary"><c.icon className="h-5 w-5" /></span>
            <h3 className="mt-4 font-sora text-lg font-semibold">{c.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.desc}</p>
          </div>
        ))}
      </div>
    </PublicPage>
  );
}
