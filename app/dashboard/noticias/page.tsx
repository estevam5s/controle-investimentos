'use client';
import { Newspaper } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { Panel } from '@/components/dashboard/panel';
import { useAnimePageEnter } from '@/hooks/use-anime-page-enter';
import { news } from '@/lib/mock-data';

const levelColor: Record<string, string> = { success: 'text-success', warning: 'text-warning', info: 'text-secondary' };

export default function Page() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-4xl">
      <PageHeader title="Notícias relevantes" description="Notícias dos ativos da sua carteira e do mercado." />
      <Panel title="Feed de notícias" subtitle="Últimas atualizações">
        <div className="space-y-4">
          {news.concat(news).map((n, i) => (
            <div key={i} data-page-enter className="flex items-start gap-3 rounded-xl border border-border bg-background-soft/40 p-4">
              <Newspaper className={`mt-0.5 h-5 w-5 flex-none ${levelColor[n.level] || 'text-muted-foreground'}`} />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{n.t}</p>
                  <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">{n.tag}</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{n.d}</p>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
