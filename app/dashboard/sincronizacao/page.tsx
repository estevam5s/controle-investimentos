'use client';
import { RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { Panel } from '@/components/dashboard/panel';
import { useAnimePageEnter } from '@/hooks/use-anime-page-enter';
import { syncStatus } from '@/lib/mock-data';

export default function Page() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-3xl">
      <PageHeader title="Sincronização com corretoras" description="Status das conexões com suas corretoras." action={
        <button className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"><RefreshCw className="h-4 w-4" /> Sincronizar todas</button>
      } />
      <Panel title="Corretoras conectadas" subtitle={`${syncStatus.length} instituições`}>
        <div className="space-y-3">
          {syncStatus.map((s) => (
            <div key={s.broker} data-page-enter className="flex items-center justify-between rounded-xl border border-border bg-background-soft/40 p-4">
              <div className="flex items-center gap-3">
                {s.ok ? <CheckCircle2 className="h-5 w-5 text-success" /> : <AlertCircle className="h-5 w-5 text-error" />}
                <div>
                  <p className="text-sm font-medium">{s.broker}</p>
                  <p className="text-xs text-muted-foreground">Última sync: {s.last}</p>
                </div>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-medium ${s.ok ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`}>{s.status}</span>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
