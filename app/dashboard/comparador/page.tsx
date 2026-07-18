'use client';
import { ArrowRightLeft } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { Panel } from '@/components/dashboard/panel';
import { useAnimePageEnter } from '@/hooks/use-anime-page-enter';
import { comparadorAtivos } from '@/lib/mock-data';

export default function Page() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-7xl">
      <PageHeader title="Comparador de ativos" description="Compare performance, risco e indicadores entre ativos." />
      <Panel title="Comparativo" subtitle="Rentabilidade, Sharpe, volatilidade e drawdown">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="pb-3 pr-4 font-medium">Ticker</th>
                <th className="pb-3 pr-4 font-medium">Retorno 1A</th>
                <th className="pb-3 pr-4 font-medium">Sharpe</th>
                <th className="pb-3 pr-4 font-medium">Volatilidade</th>
                <th className="pb-3 font-medium text-right">Drawdown máx.</th>
              </tr>
            </thead>
            <tbody>
              {comparadorAtivos.map((a) => (
                <tr key={a.t} data-page-enter className="border-b border-border/50 transition-colors hover:bg-muted/30">
                  <td className="py-3 pr-4 font-medium">{a.t}</td>
                  <td className={`py-3 pr-4 font-medium ${a.ret1a.startsWith('+') ? 'text-success' : 'text-error'}`}>{a.ret1a}</td>
                  <td className="py-3 pr-4">{a.sharpe}</td>
                  <td className="py-3 pr-4">{a.vol}</td>
                  <td className="py-3 text-right text-error">{a.drawdown}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
