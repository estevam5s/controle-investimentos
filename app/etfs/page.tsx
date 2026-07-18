'use client';
import { PublicPage } from '@/components/sections/public-page';
import { PieChart } from 'lucide-react';
export default function Page() {
  return (
    <PublicPage title="ETFs" description="ETFs nacionais e internacionais com benchmark automático.">
      <div data-preveal className="rounded-2xl border border-border bg-card/40 p-8 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary"><PieChart className="h-6 w-6" /></span>
        <p className="mt-4 text-sm text-muted-foreground">Controle ETFs com benchmark automático contra IBOV, S&P 500 e índices customizados.</p>
      </div>
    </PublicPage>
  );
}
