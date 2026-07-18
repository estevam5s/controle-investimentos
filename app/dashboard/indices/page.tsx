'use client';
import { BarChart3 } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { Panel } from '@/components/dashboard/panel';
import { useAnimePageEnter } from '@/hooks/use-anime-page-enter';
import { marketIndicators } from '@/lib/mock-data';

export default function Page() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-5xl">
      <PageHeader title="Índices do mercado" description="Ibovespa, Nasdaq, S&P 500, Dow Jones e mais." />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { l: 'IBOVESPA', v: marketIndicators.ibovespa.value, d: marketIndicators.ibovespa.delta, up: marketIndicators.ibovespa.up },
          { l: 'S&P 500', v: marketIndicators.sp500.value, d: marketIndicators.sp500.delta, up: marketIndicators.sp500.up },
          { l: 'Nasdaq', v: marketIndicators.nasdaq.value, d: marketIndicators.nasdaq.delta, up: marketIndicators.nasdaq.up },
          { l: 'Dow Jones', v: marketIndicators.dowjones.value, d: marketIndicators.dowjones.delta, up: marketIndicators.dowjones.up },
        ].map((m) => (
          <div key={m.l} data-page-enter className="rounded-2xl border border-border bg-card/40 p-5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary"><BarChart3 className="h-5 w-5" /></span>
            <p className="mt-4 text-xs uppercase tracking-wide text-muted-foreground">{m.l}</p>
            <p className="mt-1 font-sora text-xl font-semibold">{m.v}</p>
            <p className={`text-xs font-medium ${m.up ? 'text-success' : 'text-error'}`}>{m.d}</p>
          </div>
        ))}
      </div>
      <Panel title="Indicadores econômicos" subtitle="Taxa Selic, CDI, IPCA" className="mt-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { l: 'Taxa Selic', v: marketIndicators.selic.value, d: marketIndicators.selic.delta },
            { l: 'CDI', v: marketIndicators.cdi.value, d: marketIndicators.cdi.delta },
            { l: 'IPCA', v: marketIndicators.ipca.value, d: marketIndicators.ipca.delta },
          ].map((m) => (
            <div key={m.l} data-page-enter className="rounded-xl border border-border bg-background-soft/40 p-4">
              <p className="text-xs text-muted-foreground">{m.l}</p>
              <p className="mt-1 font-sora text-lg font-semibold">{m.v}</p>
              <p className="text-xs text-muted-foreground">{m.d}</p>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
