'use client';
import { PublicPage } from '@/components/sections/public-page';
import { Coins } from 'lucide-react';
export default function Page() {
  return (
    <PublicPage title="FIIs" description="Fundos Imobiliários com dividendos, yield e calendário de proventos.">
      <div data-preveal className="rounded-2xl border border-border bg-card/40 p-8 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary"><Coins className="h-6 w-6" /></span>
        <p className="mt-4 text-sm text-muted-foreground">Gestão completa de fundos imobiliários com yield médio, dividendos recebidos e projeção de fluxo futuro.</p>
      </div>
    </PublicPage>
  );
}
