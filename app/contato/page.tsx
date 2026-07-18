'use client';
import { useState } from 'react';
import { PublicPage } from '@/components/sections/public-page';
import { Mail, MapPin, Send } from 'lucide-react';

export default function Page() {
  const [sent, setSent] = useState(false);
  return (
    <PublicPage title="Contato" description="Fale com nossa equipe. Respondemos em até 24h.">
      <div className="mx-auto max-w-2xl">
        <div data-preveal className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card/40 p-5">
            <Mail className="h-5 w-5 text-primary" />
            <p className="mt-3 text-sm font-semibold">E-mail</p>
            <p className="text-xs text-muted-foreground">contato@controledeinvestimentos.com.br</p>
          </div>
          <div className="rounded-2xl border border-border bg-card/40 p-5">
            <MapPin className="h-5 w-5 text-primary" />
            <p className="mt-3 text-sm font-semibold">Endereço</p>
            <p className="text-xs text-muted-foreground">São Paulo, Brasil</p>
          </div>
        </div>
        <form data-preveal onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="rounded-2xl border border-border bg-card/40 p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input placeholder="Nome" className="h-11 rounded-xl border border-border bg-background-soft/50 px-3 text-sm focus:border-primary/50 focus:outline-none" />
            <input placeholder="E-mail" className="h-11 rounded-xl border border-border bg-background-soft/50 px-3 text-sm focus:border-primary/50 focus:outline-none" />
          </div>
          <textarea placeholder="Mensagem" rows={5} className="mt-4 w-full rounded-xl border border-border bg-background-soft/50 p-3 text-sm focus:border-primary/50 focus:outline-none" />
          <button type="submit" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
            <Send className="h-4 w-4" /> {sent ? 'Enviado!' : 'Enviar mensagem'}
          </button>
        </form>
      </div>
    </PublicPage>
  );
}
