'use client';
import { PublicPage } from '@/components/sections/public-page';
import { Landmark } from 'lucide-react';
export default function Page() {
  return (
    <PublicPage title="Renda Fixa" description="CDBs, LCIs, LCAs, Tesouro Direto e debêntures em um só lugar.">
      <div data-preveal className="rounded-2xl border border-border bg-card/40 p-8 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary"><Landmark className="h-6 w-6" /></span>
        <p className="mt-4 text-sm text-muted-foreground">Marcação a mercado, vencimentos automáticos e rentabilidade líquida de impostos.</p>
      </div>
    </PublicPage>
  );
}
