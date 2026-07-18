'use client';
import { PublicPage } from '@/components/sections/public-page';
import { Bitcoin } from 'lucide-react';
export default function Page() {
  return (
    <PublicPage title="Criptomoedas" description="Integre exchanges e acompanhe suas posições em cripto.">
      <div data-preveal className="rounded-2xl border border-border bg-card/40 p-8 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary"><Bitcoin className="h-6 w-6" /></span>
        <p className="mt-4 text-sm text-muted-foreground">Conecte exchanges, acompanhe cotações em tempo real e calcule rentabilidade em BRL.</p>
      </div>
    </PublicPage>
  );
}
