'use client';
import { DollarSign, Globe2 } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { Panel } from '@/components/dashboard/panel';
import { useAnimePageEnter } from '@/hooks/use-anime-page-enter';
import { marketIndicators } from '@/lib/mock-data';

export default function Page() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-5xl">
      <PageHeader title="Cotação das moedas" description="Acompanhe o câmbio em tempo real." />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { l: 'USD / BRL', v: marketIndicators.cambioUSD.value, d: marketIndicators.cambioUSD.delta, up: marketIndicators.cambioUSD.up, icon: DollarSign },
          { l: 'EUR / BRL', v: marketIndicators.cambioEUR.value, d: marketIndicators.cambioEUR.delta, up: marketIndicators.cambioEUR.up, icon: Globe2 },
          { l: 'GBP / BRL', v: 'R$ 6,42', d: '+0,1%', up: true, icon: Globe2 },
        ].map((m) => (
          <div key={m.l} data-page-enter className="rounded-2xl border border-border bg-card/40 p-5">
            <div className="flex items-center justify-between">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary"><m.icon className="h-5 w-5" /></span>
              <span className={`text-xs font-medium ${m.up ? 'text-success' : 'text-error'}`}>{m.d}</span>
            </div>
            <p className="mt-4 text-xs uppercase tracking-wide text-muted-foreground">{m.l}</p>
            <p className="mt-1 font-sora text-2xl font-semibold">{m.v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
