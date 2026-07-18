'use client';
import { Bitcoin } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { Panel } from '@/components/dashboard/panel';
import { useAnimePageEnter } from '@/hooks/use-anime-page-enter';
import { marketIndicators } from '@/lib/mock-data';

export default function Page() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-5xl">
      <PageHeader title="Cotação das criptomoedas" description="Acompanhe suas criptos em tempo real." />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[
          { l: 'Bitcoin', t: 'BTC', v: marketIndicators.btc.value, d: marketIndicators.btc.delta, up: marketIndicators.btc.up },
          { l: 'Ethereum', t: 'ETH', v: marketIndicators.eth.value, d: marketIndicators.eth.delta, up: marketIndicators.eth.up },
        ].map((m) => (
          <div key={m.l} data-page-enter className="rounded-2xl border border-border bg-card/40 p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-chart-5/10 text-chart-5"><Bitcoin className="h-5 w-5" /></span>
                <div>
                  <p className="text-sm font-semibold">{m.l}</p>
                  <p className="text-xs text-muted-foreground">{m.t}</p>
                </div>
              </div>
              <span className={`text-sm font-medium ${m.up ? 'text-success' : 'text-error'}`}>{m.d}</span>
            </div>
            <p className="mt-4 font-sora text-2xl font-semibold">{m.v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
