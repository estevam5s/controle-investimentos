'use client';
import { TrendingUp } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { Panel } from '@/components/dashboard/panel';
import { BarChart } from '@/components/dashboard/charts';
import { useAnimePageEnter } from '@/hooks/use-anime-page-enter';
import { projecaoPatrimonio, cenariosRentabilidade } from '@/lib/mock-data';

export default function Page() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-7xl">
      <PageHeader title="Projeção futura do patrimônio" description="Simule cenários e visualize a projeção do seu patrimônio." />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Panel title="Projeção do patrimônio" subtitle="Próximos 5 anos (R$ mil)">
          <BarChart data={projecaoPatrimonio.map((p) => ({ label: p.year, value: p.v }))} color="hsl(var(--primary))" format={(v) => `${v}k`} />
        </Panel>
        <Panel title="Cenários de rentabilidade" subtitle="Conservador, moderado e otimista">
          <div className="space-y-3">
            {cenariosRentabilidade.map((c) => (
              <div key={c.c} data-page-enter className="rounded-xl border border-border bg-background-soft/40 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{c.c}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${c.color} text-white`}>{c.v}</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">Patrimônio final projetado: <span className="font-semibold text-foreground">{c.final}</span></p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
