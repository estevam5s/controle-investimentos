'use client';
import { PublicPage } from '@/components/sections/public-page';
import { Target, ShieldCheck, Zap, Heart } from 'lucide-react';

const values = [
  { icon: Target, t: 'Missão', d: 'Empoderar investidores brasileiros com dados e inteligência.' },
  { icon: ShieldCheck, t: 'Confiança', d: 'Segurança de nível bancário e conformidade total com a LGPD.' },
  { icon: Zap, t: 'Inovação', d: 'Tecnologia de ponta com IA para decisões melhores.' },
  { icon: Heart, t: 'Paixão', d: 'Feito por investidores, para investidores.' },
];

export default function Page() {
  return (
    <PublicPage title="Sobre nós" description="Somos obcecados por transformar a forma como brasileiros investem.">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v) => (
          <div data-preveal key={v.t} className="rounded-2xl border border-border bg-card/40 p-6 card-hover">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary"><v.icon className="h-5 w-5" /></span>
            <h3 className="mt-4 font-sora text-lg font-semibold">{v.t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
          </div>
        ))}
      </div>
      <div data-preveal className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { n: '50k+', l: 'Investidores ativos' },
          { n: 'R$ 8bi', l: 'Patrimônio controlado' },
          { n: '99,9%', l: 'Uptime' },
          { n: '4,9/5', l: 'Satisfação' },
        ].map((s) => (
          <div key={s.l} className="rounded-2xl border border-border bg-card/40 p-6 text-center">
            <p className="font-sora text-3xl font-semibold gradient-text">{s.n}</p>
            <p className="mt-1 text-xs text-muted-foreground">{s.l}</p>
          </div>
        ))}
      </div>
    </PublicPage>
  );
}
