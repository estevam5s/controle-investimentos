'use client';
import { PublicPage } from '@/components/sections/public-page';

const posts = [
  { t: 'Como montar uma carteira de dividendos em 2025', d: 'Guia completo para investidores iniciantes.', tag: 'Estratégia', date: '10 Fev 2025' },
  { t: 'IPCA+ vs Prefixado: qual escolher?', d: 'Análise das duas modalidades de renda fixa.', tag: 'Renda Fixa', date: '08 Fev 2025' },
  { t: '5 FIIs para receber dividendos mensais', d: 'Seleção de fundos imobiliários com bom yield.', tag: 'FIIs', date: '05 Fev 2025' },
  { t: 'Cripto no longo prazo: vale a pena?', d: 'O que esperar do mercado de criptomoedas.', tag: 'Cripto', date: '01 Fev 2025' },
  { t: 'Como declarar investimentos no IR 2025', d: 'Passo a passo para a declaração.', tag: 'IR', date: '28 Jan 2025' },
  { t: 'Diversificação internacional: por que importa', d: 'A importância de investir fora do Brasil.', tag: 'Internacional', date: '25 Jan 2025' },
];

export default function Page() {
  return (
    <PublicPage title="Blog" description="Insights, análises e guias sobre investimentos.">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <article data-preveal key={p.t} className="group cursor-pointer rounded-2xl border border-border bg-card/40 p-6 card-hover">
            <span className="inline-flex rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-medium text-primary">{p.tag}</span>
            <h3 className="mt-3 font-sora text-lg font-semibold leading-tight">{p.t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
            <p className="mt-4 text-xs text-muted-foreground">{p.date}</p>
          </article>
        ))}
      </div>
    </PublicPage>
  );
}
