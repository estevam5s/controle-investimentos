'use client';
import { PublicPage } from '@/components/sections/public-page';
import { Globe2 } from 'lucide-react';
export default function Page() {
  return (
    <PublicPage title="Internacional" description="Investimentos no exterior com conversão automática para BRL.">
      <div data-preveal className="rounded-2xl border border-border bg-card/40 p-8 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary"><Globe2 className="h-6 w-6" /></span>
        <p className="mt-4 text-sm text-muted-foreground">Acompanhe ações, ETFs e renda fixa internacional com câmbio automático e exposição por país.</p>
      </div>
    </PublicPage>
  );
}
