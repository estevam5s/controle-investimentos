'use client';
import { Scale, ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { Panel } from '@/components/dashboard/panel';
import { useAnimePageEnter } from '@/hooks/use-anime-page-enter';
import { carteiraIdeal, rebalanceamentoSugestoes } from '@/lib/mock-data';

export default function Page() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-7xl">
      <PageHeader title="Carteira ideal vs atual" description="Identifique desbalanceamentos e rebalanceie com inteligência." />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Panel title="Alocação atual vs alvo" subtitle="Diferença por classe">
          <div className="space-y-4">
            {carteiraIdeal.map((r) => (
              <div key={r.l} data-page-enter>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{r.l}</span>
                  <span className="text-muted-foreground">{r.atual}% → {r.alvo}%</span>
                </div>
                <div className="mt-1.5 flex h-2 overflow-hidden rounded-full bg-muted">
                  <div className="h-full bg-primary" style={{ width: `${r.atual}%` }} />
                </div>
                <p className={`mt-1 text-xs ${r.atual > r.alvo ? 'text-warning' : 'text-success'}`}>
                  {r.atual > r.alvo ? `Reduzir ${r.atual - r.alvo}%` : `Aumentar ${r.alvo - r.atual}%`}
                </p>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Rebalanceamentos sugeridos" subtitle="Pela IA">
          <div className="space-y-3">
            {rebalanceamentoSugestoes.map((r, i) => (
              <div key={i} data-page-enter className="rounded-xl border border-border bg-background-soft/40 p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{r.a}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${r.acao === 'Reduzir' ? 'bg-error/10 text-error' : 'bg-success/10 text-success'}`}>{r.acao}</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{r.motivo} · {r.qtd}</p>
              </div>
            ))}
            <button className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"><Scale className="h-4 w-4" /> Aplicar rebalanceamento</button>
          </div>
        </Panel>
      </div>
    </div>
  );
}
