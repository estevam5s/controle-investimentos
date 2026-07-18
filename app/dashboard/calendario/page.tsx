'use client';
import { Calendar, Bell } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { Panel } from '@/components/dashboard/panel';
import { useAnimePageEnter } from '@/hooks/use-anime-page-enter';
import { economicCalendar, corporateEvents, calendarEvents } from '@/lib/mock-data';

const typeColor: Record<string, string> = { dividendo: 'bg-success', macro: 'bg-secondary', aporte: 'bg-primary', vencimento: 'bg-warning', ir: 'bg-error' };

export default function Page() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-7xl">
      <PageHeader title="Calendário econômico" description="Eventos macroeconômicos, corporativos e seus vencimentos." />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Panel title="Calendário econômico" subtitle="Próximos eventos macro">
          <div className="space-y-3">
            {economicCalendar.map((e, i) => (
              <div key={i} data-page-enter className="flex items-center justify-between rounded-lg border border-border bg-background-soft/40 p-3">
                <div>
                  <p className="text-sm font-medium">{e.t}</p>
                  <p className="text-xs text-muted-foreground">{e.d} · Consenso: {e.exp}</p>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${e.impact === 'high' ? 'bg-error/10 text-error' : 'bg-warning/10 text-warning'}`}>{e.impact === 'high' ? 'Alto' : 'Médio'}</span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Eventos corporativos" subtitle="Dos seus ativos">
          <div className="space-y-3">
            {corporateEvents.map((e, i) => (
              <div key={i} data-page-enter className="flex items-center justify-between rounded-lg border border-border bg-background-soft/40 p-3">
                <div>
                  <p className="text-sm font-medium">{e.t}</p>
                  <p className="text-xs text-muted-foreground">{e.e}</p>
                </div>
                <span className="text-xs text-muted-foreground">{e.d}</span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Seus eventos financeiros" subtitle="Próximos vencimentos e pagamentos">
          <div className="space-y-3">
            {calendarEvents.map((e, i) => (
              <div key={i} data-page-enter className="flex items-center gap-3 rounded-lg border border-border bg-background-soft/40 p-3">
                <span className={`h-2 w-2 flex-none rounded-full ${typeColor[e.type] || 'bg-muted'}`} />
                <div className="flex-1">
                  <p className="text-sm font-medium">{e.t}</p>
                </div>
                <span className="text-xs text-muted-foreground">{e.d}</span>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
