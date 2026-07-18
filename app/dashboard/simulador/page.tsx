'use client';
import { Calculator, TrendingUp, ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { Panel } from '@/components/dashboard/panel';
import { useAnimePageEnter } from '@/hooks/use-anime-page-enter';
import { simuladorCenarios } from '@/lib/mock-data';

export default function Page() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-5xl">
      <PageHeader title="Simulador de investimentos" description="Projeja seu patrimônio com diferentes cenários de aporte e rentabilidade." />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Panel title="Parâmetros" className="lg:col-span-1">
          <div className="space-y-4">
            <div>
              <label className="text-xs text-muted-foreground">Aporte mensal</label>
              <input defaultValue="R$ 2.500" className="mt-1.5 h-10 w-full rounded-xl border border-border bg-background-soft/50 px-3 text-sm focus:border-primary/50 focus:outline-none" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Rentabilidade anual</label>
              <input defaultValue="12%" className="mt-1.5 h-10 w-full rounded-xl border border-border bg-background-soft/50 px-3 text-sm focus:border-primary/50 focus:outline-none" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Período (anos)</label>
              <input defaultValue="20" className="mt-1.5 h-10 w-full rounded-xl border border-border bg-background-soft/50 px-3 text-sm focus:border-primary/50 focus:outline-none" />
            </div>
            <button className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"><Calculator className="h-4 w-4" /> Simular</button>
          </div>
        </Panel>
        <Panel title="Cenários de rentabilidade" subtitle="Projeção para 20 anos" className="lg:col-span-2">
          <div className="space-y-3">
            {simuladorCenarios.map((s) => (
              <div key={s.aporte} data-page-enter className="rounded-xl border border-border bg-background-soft/40 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{s.aporte}</span>
                  <span className="text-xs text-muted-foreground">{s.tempo}</span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Patrimônio final</p>
                    <p className="font-sora text-lg font-semibold text-primary">{s.final}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Renda passiva</p>
                    <p className="font-sora text-lg font-semibold text-success">{s.renda}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
