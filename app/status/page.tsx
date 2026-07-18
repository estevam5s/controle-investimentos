'use client';
import { PublicPage } from '@/components/sections/public-page';

const services = [
  { n: 'API', s: 'Operacional', ok: true, uptime: '99,98%' },
  { n: 'Dashboard', s: 'Operacional', ok: true, uptime: '99,99%' },
  { n: 'Sincronização de corretoras', s: 'Operacional', ok: true, uptime: '99,95%' },
  { n: 'Inteligência Artificial', s: 'Operacional', ok: true, uptime: '99,9%' },
  { n: 'Notificações', s: 'Operacional', ok: true, uptime: '99,97%' },
  { n: 'Relatórios', s: 'Degradado', ok: false, uptime: '98,2%' },
];

export default function Page() {
  return (
    <PublicPage title="Status" description="Acompanhe a disponibilidade dos nossos serviços.">
      <div data-preveal className="mb-6 rounded-2xl border border-success/30 bg-success/5 p-5 text-center">
        <p className="font-sora text-lg font-semibold text-success">Todos os sistemas operacionais</p>
        <p className="text-xs text-muted-foreground">Última verificação: há 2 minutos</p>
      </div>
      <div className="space-y-3">
        {services.map((s) => (
          <div data-preveal key={s.n} className="flex items-center justify-between rounded-xl border border-border bg-card/40 p-4">
            <div className="flex items-center gap-3">
              <span className={`h-2.5 w-2.5 rounded-full ${s.ok ? 'bg-success' : 'bg-warning'}`} />
              <span className="text-sm font-medium">{s.n}</span>
            </div>
            <div className="text-right">
              <p className={`text-sm font-medium ${s.ok ? 'text-success' : 'text-warning'}`}>{s.s}</p>
              <p className="text-xs text-muted-foreground">Uptime: {s.uptime}</p>
            </div>
          </div>
        ))}
      </div>
    </PublicPage>
  );
}
