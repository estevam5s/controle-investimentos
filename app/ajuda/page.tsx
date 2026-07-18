'use client';
import { PublicPage } from '@/components/sections/public-page';
import { Search } from 'lucide-react';

const topics = [
  { t: 'Primeiros passos', d: 'Como criar sua conta e importar investimentos.' },
  { t: 'Carteiras', d: 'Como organizar e gerenciar suas carteiras.' },
  { t: 'Dividendos', d: 'Acompanhamento de proventos e rendimentos.' },
  { t: 'Imposto de Renda', d: 'Cálculo e geração de DARFs.' },
  { t: 'Inteligência Artificial', d: 'Como usar o assistente de IA.' },
  { t: 'Integrações', d: 'Conectar corretoras via API.' },
];

export default function Page() {
  return (
    <PublicPage title="Central de ajuda" description="Encontre respostas rápidas e tutoriais.">
      <div className="mx-auto max-w-2xl">
        <div data-preveal className="relative mb-10">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <input placeholder="Buscar na ajuda..." className="h-12 w-full rounded-xl border border-border bg-card/40 pl-12 pr-4 text-sm focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {topics.map((t) => (
            <div data-preveal key={t.t} className="rounded-2xl border border-border bg-card/40 p-5 card-hover">
              <h3 className="font-sora text-sm font-semibold">{t.t}</h3>
              <p className="mt-1.5 text-xs text-muted-foreground">{t.d}</p>
            </div>
          ))}
        </div>
      </div>
    </PublicPage>
  );
}
