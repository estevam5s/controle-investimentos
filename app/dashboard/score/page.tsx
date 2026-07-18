'use client';
import { Gauge, ShieldCheck, Activity, Scale } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { Panel } from '@/components/dashboard/panel';
import { useAnimePageEnter } from '@/hooks/use-anime-page-enter';
import { kpis, peerComparison } from '@/lib/mock-data';

export default function Page() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-5xl">
      <PageHeader title="Scores & Risco" description="Indicadores de risco, diversificação e comparação com investidores semelhantes." />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div data-page-enter className="rounded-2xl border border-border bg-card/40 p-5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary"><Scale className="h-5 w-5" /></span>
          <p className="mt-4 text-xs uppercase tracking-wide text-muted-foreground">Diversificação</p>
          <p className="mt-1 font-sora text-2xl font-semibold">{kpis.scoreDiversificacao.value}</p>
        </div>
        <div data-page-enter className="rounded-2xl border border-border bg-card/40 p-5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-secondary/10 text-secondary"><ShieldCheck className="h-5 w-5" /></span>
          <p className="mt-4 text-xs uppercase tracking-wide text-muted-foreground">Risco</p>
          <p className="mt-1 font-sora text-2xl font-semibold">{kpis.scoreRisco.value}</p>
        </div>
        <div data-page-enter className="rounded-2xl border border-border bg-card/40 p-5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent"><Gauge className="h-5 w-5" /></span>
          <p className="mt-4 text-xs uppercase tracking-wide text-muted-foreground">Sharpe</p>
          <p className="mt-1 font-sora text-2xl font-semibold">{kpis.sharpe.value}</p>
        </div>
        <div data-page-enter className="rounded-2xl border border-border bg-card/40 p-5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-chart-5/10 text-chart-5"><Activity className="h-5 w-5" /></span>
          <p className="mt-4 text-xs uppercase tracking-wide text-muted-foreground">Drawdown máx.</p>
          <p className="mt-1 font-sora text-2xl font-semibold">{kpis.drawdown.value}</p>
        </div>
      </div>
      <Panel title="Comparação com investidores semelhantes" subtitle="Perfil moderado" className="mt-4">
        <div className="space-y-3">
          {peerComparison.map((p) => (
            <div key={p.perfil} data-page-enter>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{p.perfil}</span>
                <span className="text-muted-foreground">Retorno: {p.ret} · Diversificação: {p.diversification}</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                <div className={`h-full rounded-full ${p.color}`} style={{ width: `${parseFloat(p.ret)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
