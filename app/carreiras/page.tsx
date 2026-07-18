'use client';
import { PublicPage } from '@/components/sections/public-page';
import { Briefcase, MapPin, Clock } from 'lucide-react';

const jobs = [
  { t: 'Engenheiro de Software Sênior', d: 'React, Next.js, TypeScript', loc: 'Remoto', type: 'CLT' },
  { t: 'Product Designer', d: 'UX/UI, Design System', loc: 'São Paulo', type: 'CLT' },
  { t: 'Cientista de Dados', d: 'Python, ML, LLMs', loc: 'Remoto', type: 'CLT' },
  { t: 'Especialista em Suporte', d: 'Atendimento ao cliente', loc: 'São Paulo', type: 'CLT' },
];

export default function Page() {
  return (
    <PublicPage title="Carreiras" description="Venha construir o futuro dos investimentos no Brasil.">
      <div className="space-y-4">
        {jobs.map((j) => (
          <div data-preveal key={j.t} className="group flex flex-col gap-3 rounded-2xl border border-border bg-card/40 p-6 card-hover sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-sora text-base font-semibold">{j.t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{j.d}</p>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {j.loc}</span>
              <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {j.type}</span>
              <button className="rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground">Aplicar</button>
            </div>
          </div>
        ))}
      </div>
    </PublicPage>
  );
}
