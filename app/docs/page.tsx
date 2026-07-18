'use client';
import { PublicPage } from '@/components/sections/public-page';
import { Terminal, Code2, Webhook, KeyRound } from 'lucide-react';

const sections = [
  { icon: Terminal, t: 'Quickstart', d: 'Faça sua primeira requisição em 5 minutos.' },
  { icon: KeyRound, t: 'Autenticação', d: 'Gere API keys e gerencie permissões.' },
  { icon: Code2, t: 'Endpoints', d: 'Referência completa de todos os endpoints.' },
  { icon: Webhook, t: 'Webhooks', d: 'Receba eventos em tempo real.' },
];

export default function Page() {
  return (
    <PublicPage title="Documentação" description="Tudo que você precisa para integrar com nossa API.">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {sections.map((s) => (
          <div data-preveal key={s.t} className="rounded-2xl border border-border bg-card/40 p-6 card-hover">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary"><s.icon className="h-5 w-5" /></span>
            <h3 className="mt-3 font-sora text-sm font-semibold">{s.t}</h3>
            <p className="mt-1.5 text-xs text-muted-foreground">{s.d}</p>
          </div>
        ))}
      </div>
    </PublicPage>
  );
}
