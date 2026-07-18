'use client';
import { Star, Eye, TrendingUp, TrendingDown, Plus } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { Panel } from '@/components/dashboard/panel';
import { useAnimePageEnter } from '@/hooks/use-anime-page-enter';
import { watchlist, favorites } from '@/lib/mock-data';

export default function Page() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-7xl">
      <PageHeader title="Watchlist & Favoritos" description="Acompanhe os ativos que você monitora de perto." action={
        <button className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"><Plus className="h-4 w-4" /> Adicionar ativo</button>
      } />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Panel title="Favoritos" subtitle={`${favorites.length} ativos favoritos`}>
          <div className="space-y-3">
            {favorites.map((a) => (
              <div key={a.t} data-page-enter className="flex items-center justify-between rounded-lg border border-border bg-background-soft/40 p-3">
                <div className="flex items-center gap-3">
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  <span className="text-sm font-medium">{a.t}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{a.v}</p>
                  <p className={`text-xs font-medium ${a.up ? 'text-success' : 'text-error'}`}>{a.d}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Watchlist" subtitle={`${watchlist.length} ativos monitorados`}>
          <div className="space-y-3">
            {watchlist.map((a) => (
              <div key={a.t} data-page-enter className="flex items-center justify-between rounded-lg border border-border bg-background-soft/40 p-3">
                <div className="flex items-center gap-3">
                  <Eye className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">{a.t}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{a.v}</p>
                  <p className={`text-xs font-medium ${a.up ? 'text-success' : 'text-error'}`}>{a.d}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
