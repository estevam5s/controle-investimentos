'use client';

import { KpiCard } from '@/components/dashboard/kpi-card';
import { PageHeader } from '@/components/dashboard/page-header';
import { Panel } from '@/components/dashboard/panel';
import { useAnimePageEnter } from '@/hooks/use-anime-page-enter';
import { assets, dividends, goals, irData, transactions, alerts } from '@/lib/mock-data';
import { TrendingUp, Wallet, Coins, Target, ArrowDownToLine, ArrowUpFromLine, Receipt, Gauge, Bell, Scale, Brain, FileText, Building2, Landmark, PieChart, Bitcoin, PiggyBank, Globe2, CalendarClock, History, User, CreditCard, HelpCircle, Settings } from 'lucide-react';

interface PageConfig {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  kpis: { label: string; value: string; delta?: string; up?: boolean; sub?: string; icon: React.ComponentType<{ className?: string }> }[];
  panels: React.ReactNode[];
}

function AssetTable({ filter }: { filter?: string }) {
  const rows = filter ? assets.filter((a) => a.c === filter) : assets;
  return (
    <Panel title="Ativos" subtitle={`${rows.length} ativos`}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
              <th className="pb-3 pr-4 font-medium">Ticker</th>
              <th className="pb-3 pr-4 font-medium">Classe</th>
              <th className="pb-3 pr-4 font-medium">Qtde</th>
              <th className="pb-3 pr-4 font-medium">Preço médio</th>
              <th className="pb-3 pr-4 font-medium">Cotação</th>
              <th className="pb-3 pr-4 font-medium">Total</th>
              <th className="pb-3 font-medium text-right">Rentab.</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((a) => (
              <tr key={a.t} className="border-b border-border/50 transition-colors hover:bg-muted/30">
                <td className="py-3 pr-4 font-medium">{a.t}</td>
                <td className="py-3 pr-4 text-muted-foreground">{a.c}</td>
                <td className="py-3 pr-4">{a.q.toLocaleString('pt-BR')}</td>
                <td className="py-3 pr-4 text-muted-foreground">{a.pm}</td>
                <td className="py-3 pr-4">{a.v}</td>
                <td className="py-3 pr-4 font-medium">{a.tot}</td>
                <td className={`py-3 text-right font-medium ${a.up ? 'text-success' : 'text-error'}`}>{a.ret}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

export function GenericPage({ title, description, icon: Icon }: { title: string; description: string; icon: React.ComponentType<{ className?: string }> }) {
  const { ref } = useAnimePageEnter<HTMLDivElement>();

  return (
    <div ref={ref} className="mx-auto max-w-7xl">
      <PageHeader
        title={title}
        description={description}
        action={
          <button className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_0_24px_-6px_hsl(var(--primary)/0.7)] transition-all hover:brightness-110">
            Adicionar
          </button>
        }
      />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard label="Posição" value="R$ 468.320" delta="+12,4%" up sub="total investido" icon={Icon} />
        <KpiCard label="Rentabilidade" value="+18,7%" delta="CDI +9,8%" up sub="12 meses" icon={Gauge} />
        <KpiCard label="Proventos" value="R$ 2.180" delta="+3,1%" up sub="mês atual" icon={Coins} />
        <KpiCard label="Ativos" value="12" delta="+2" up sub="no módulo" icon={Wallet} />
      </div>
      <div className="mt-6">
        <AssetTable />
      </div>
    </div>
  );
}

export function PatrimonioPage() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  const series = [1240, 1280, 1310, 1380, 1420, 1490, 1560, 1620, 1680, 1720, 1780, 1842];
  const max = Math.max(...series);
  return (
    <div ref={ref} className="mx-auto max-w-7xl">
      <PageHeader title="Patrimônio" description="Evolução e composição do seu patrimônio líquido." />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard label="Patrimônio líquido" value="R$ 1.842.930" delta="+12,4%" up sub="vs. mês anterior" icon={Wallet} />
        <KpiCard label="Investido" value="R$ 1.742.930" delta="+R$ 100k" up sub="aplicado" icon={TrendingUp} />
        <KpiCard label="Caixa" value="R$ 100.000" delta="—" sub="disponível" icon={Coins} />
        <KpiCard label="Valorização" value="+R$ 242.930" delta="+18,7%" up sub="ganho de capital" icon={Gauge} />
      </div>
      <div className="mt-6">
        <Panel title="Evolução do patrimônio" subtitle="Últimos 12 meses">
          <div className="flex h-64 items-end gap-2">
            {series.map((v, i) => (
              <div key={i} className="flex-1">
                <div className="rounded-t bg-gradient-to-t from-primary/30 to-primary" style={{ height: `${(v / max) * 100}%` }} />
                <p className="mt-1 text-center text-[10px] text-muted-foreground">{['J','F','M','A','M','J','J','A','S','O','N','D'][i]}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

export function DividendosPage() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-7xl">
      <PageHeader title="Dividendos" description="Calendário de proventos e rendimentos recebidos." />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard label="Recebido no mês" value="R$ 4.218" delta="+3,1%" up sub="fevereiro" icon={Coins} />
        <KpiCard label="Recebido no ano" value="R$ 12.640" delta="+18%" up sub="2025" icon={CalendarClock} />
        <KpiCard label="Yield médio" value="6,8%" delta="+0,4pp" up sub="12 meses" icon={Gauge} />
        <KpiCard label="Próximo pagamento" value="R$ 1.612" sub="HGLG11 · 10/02" icon={Target} />
      </div>
      <div className="mt-6">
        <Panel title="Calendário de dividendos" subtitle="Próximos 30 dias">
          <div className="space-y-3">
            {dividends.map((d) => (
              <div key={d.t + d.date} className="flex items-center justify-between rounded-lg border border-border bg-background-soft/40 p-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-success/10 text-success"><Coins className="h-4 w-4" /></span>
                  <div>
                    <p className="text-sm font-medium">{d.t}</p>
                    <p className="text-xs text-muted-foreground">{d.type} · {d.date}</p>
                  </div>
                </div>
                <p className="font-sora text-sm font-semibold text-success">{d.d}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

export function IRPage() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-7xl">
      <PageHeader title="Imposto de Renda" description="Cálculo mensal, anual e geração de DARFs." />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard label="IR a pagar" value="R$ 3.842" delta="2 DARFs" sub="mês atual" icon={Receipt} />
        <KpiCard label="Pago no ano" value="R$ 8.920" delta="+12%" up sub="2025" icon={Receipt} />
        <KpiCard label="Isentos" value="R$ 24.180" sub="rendimentos isentos" icon={Coins} />
        <KpiCard label="Prejuízo a compensar" value="R$ 4.200" sub="swing trade" icon={Gauge} />
      </div>
      <div className="mt-6">
        <Panel title="Apuração mensal" subtitle="2025">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="pb-3 pr-4 font-medium">Mês</th>
                  <th className="pb-3 pr-4 font-medium">Swing trade</th>
                  <th className="pb-3 pr-4 font-medium">Day trade</th>
                  <th className="pb-3 font-medium text-right">DARF</th>
                </tr>
              </thead>
              <tbody>
                {irData.map((r) => (
                  <tr key={r.month} className="border-b border-border/50">
                    <td className="py-3 pr-4 font-medium">{r.month}</td>
                    <td className="py-3 pr-4">R$ {r.swing.toLocaleString('pt-BR')}</td>
                    <td className="py-3 pr-4">R$ {r.daytrade.toLocaleString('pt-BR')}</td>
                    <td className={`py-3 text-right font-medium ${r.darf === '—' ? 'text-muted-foreground' : 'text-warning'}`}>{r.darf}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>
    </div>
  );
}

export function MetasPage() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-7xl">
      <PageHeader title="Metas financeiras" description="Acompanhe o progresso das suas metas." />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {goals.map((g) => (
          <Panel key={g.name} title={g.name} subtitle={`${g.current} de ${g.target}`}>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{g.current}</span>
              <span>{g.target}</span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-muted">
              <div className={`h-full rounded-full ${g.color}`} style={{ width: `${g.pct}%` }} />
            </div>
            <p className="mt-2 text-right text-xs font-medium">{g.pct}% concluído</p>
          </Panel>
        ))}
      </div>
    </div>
  );
}

export function AlertasPage() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-7xl">
      <PageHeader title="Alertas inteligentes" description="Notificações e monitoramento da sua carteira." />
      <div className="space-y-3">
        {alerts.concat(alerts).map((a, i) => (
          <div key={i} data-page-enter className="flex items-start gap-3 rounded-2xl border border-border bg-card/40 p-4">
            <span className={`mt-1 grid h-9 w-9 flex-none place-items-center rounded-xl ${
              a.level === 'success' ? 'bg-success/10 text-success' : a.level === 'warning' ? 'bg-warning/10 text-warning' : 'bg-secondary/10 text-secondary'
            }`}>
              <Bell className="h-4 w-4" />
            </span>
            <div className="flex-1">
              <p className="text-sm font-medium">{a.t}</p>
              <p className="text-xs text-muted-foreground">{a.d}</p>
            </div>
            <span className="text-xs text-muted-foreground">há {i + 1}h</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function IAPage() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-3xl">
      <PageHeader title="Assistente de IA" description="Análise inteligente da sua carteira." />
      <Panel>
        <div className="space-y-4">
          <div className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm bg-primary/15 px-4 py-2.5 text-sm">
            Como está minha carteira hoje?
          </div>
          <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-border bg-background-soft/60 px-4 py-3 text-sm">
            <p className="mb-2">Sua carteira está <span className="text-success font-medium">saudável</span>, com 3 pontos de atenção:</p>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              <li>• Concentração em PETR4 acima do recomendado (28%).</li>
              <li>• Exposição em cripto acima do seu perfil moderado.</li>
              <li>• R$ 42.000 parados em caixa — sugiro realocação.</li>
            </ul>
            <div className="mt-3 flex gap-2">
              <button className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">Ver plano de rebalanceamento</button>
            </div>
          </div>
        </div>
        <div className="mt-5 flex items-center gap-2 border-t border-border pt-4">
          <input placeholder="Pergunte sobre sua carteira..." className="h-10 flex-1 rounded-xl border border-border bg-background-soft/50 px-3 text-sm focus:border-primary/50 focus:outline-none" />
          <button className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground"><Brain className="h-4 w-4" /></button>
        </div>
      </Panel>
    </div>
  );
}

export function HistoricoPage() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-7xl">
      <PageHeader title="Histórico" description="Linha do tempo de aportes, retiradas e operações." />
      <Panel title="Transações" subtitle={`${transactions.length} movimentações`}>
        <div className="space-y-3">
          {transactions.concat(transactions).map((t, i) => (
            <div key={i} data-page-enter className="flex items-center justify-between rounded-lg border border-border bg-background-soft/40 p-3">
              <div className="flex items-center gap-3">
                <span className={`grid h-9 w-9 place-items-center rounded-lg ${
                  t.type === 'dividendo' ? 'bg-success/10 text-success' : t.type === 'venda' || t.type === 'resgate' ? 'bg-accent/10 text-accent' : 'bg-primary/10 text-primary'
                }`}>
                  <History className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-medium">{t.t}</p>
                  <p className="text-xs text-muted-foreground">{t.d} · {t.date}</p>
                </div>
              </div>
              <p className={`font-sora text-sm font-semibold ${t.v.startsWith('+') ? 'text-success' : 'text-foreground'}`}>{t.v}</p>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

export function RebalanceamentoPage() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-7xl">
      <PageHeader title="Rebalanceamento" description="Sugestões de rebalanceamento com base no seu perfil." />
      <Panel title="Alocação atual vs. alvo" subtitle="Diferença por classe">
        <div className="space-y-4">
          {[
            { l: 'Ações', atual: 38, alvo: 30 },
            { l: 'Renda Fixa', atual: 24, alvo: 30 },
            { l: 'FIIs', atual: 18, alvo: 20 },
            { l: 'Internacional', atual: 12, alvo: 15 },
            { l: 'Cripto', atual: 8, alvo: 5 },
          ].map((r) => (
            <div key={r.l}>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{r.l}</span>
                <span className="text-muted-foreground">{r.atual}% → {r.alvo}%</span>
              </div>
              <div className="mt-1.5 flex h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full bg-primary" style={{ width: `${r.atual}%` }} />
              </div>
              <p className={`mt-1 text-xs ${r.atual > r.alvo ? 'text-warning' : 'text-success'}`}>
                {r.atual > r.alvo ? `Reduzir ${r.atual - r.alvo}%` : `Aumentar ${r.alvo - r.atual}%`}
              </p>
            </div>
          ))}
        </div>
        <button className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground">
          <Scale className="h-4 w-4" /> Aplicar rebalanceamento
        </button>
      </Panel>
    </div>
  );
}

export function RelatoriosPage() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-7xl">
      <PageHeader title="Relatórios" description="Exporte relatórios completos da sua carteira." />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { t: 'Relatório mensal', d: 'Resumo de fevereiro de 2025', icon: FileText },
          { t: 'IR anual 2024', d: 'Apuração completa para declaração', icon: Receipt },
          { t: 'Rentabilidade por ativo', d: 'Performance individual', icon: TrendingUp },
          { t: 'Fluxo de dividendos', d: 'Proventos recebidos no ano', icon: Coins },
          { t: 'Análise de risco', d: 'Sharpe, beta e drawdown', icon: Gauge },
          { t: 'Carteira consolidada', d: 'Snapshot completo', icon: Wallet },
        ].map((r) => (
          <div key={r.t} data-page-enter className="group rounded-2xl border border-border bg-card/40 p-5 transition-all hover:border-primary/30 hover:shadow-[0_0_32px_-8px_hsl(var(--primary)/0.3)]">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary"><r.icon className="h-5 w-5" /></span>
            <h3 className="mt-3 font-sora text-sm font-semibold">{r.t}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{r.d}</p>
            <button className="mt-3 text-xs font-medium text-primary">Exportar PDF →</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AportesPage() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-7xl">
      <PageHeader title="Aportes" description="Planeje e acompanhe seus aportes recorrentes." />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard label="Aportado no mês" value="R$ 8.500" delta="+R$ 500" up sub="fevereiro" icon={ArrowDownToLine} />
        <KpiCard label="Aportado no ano" value="R$ 17.000" delta="+18%" up sub="2025" icon={ArrowDownToLine} />
        <KpiCard label="Aporte mensal médio" value="R$ 8.000" sub="últimos 6 meses" icon={Gauge} />
        <KpiCard label="Próximo aporte" value="R$ 8.500" sub="programado · 20/02" icon={Target} />
      </div>
      <div className="mt-6"><AssetTable /></div>
    </div>
  );
}

export function RetiradasPage() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-7xl">
      <PageHeader title="Retiradas" description="Controle de resgates e saques da sua carteira." />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard label="Retirado no mês" value="R$ 1.200" delta="-R$ 200" sub="fevereiro" icon={ArrowUpFromLine} />
        <KpiCard label="Retirado no ano" value="R$ 3.500" sub="2025" icon={ArrowUpFromLine} />
        <KpiCard label="Liquidez disponível" value="R$ 100.000" sub="caixa + renda fixa" icon={Coins} />
        <KpiCard label="IR sobre resgates" value="R$ 280" sub="previsto" icon={Receipt} />
      </div>
    </div>
  );
}

export function PerfilPage() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-2xl">
      <PageHeader title="Perfil" description="Gerencie suas informações pessoais." />
      <Panel title="Dados pessoais">
        <div className="flex items-center gap-4">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-primary/30 to-secondary/20 font-sora text-lg font-semibold">US</span>
          <div>
            <p className="font-sora text-base font-semibold">Usuário</p>
            <p className="text-sm text-muted-foreground">usuario@usuario.com</p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div><label className="text-xs text-muted-foreground">Nome</label><input defaultValue="Usuário" className="mt-1 h-10 w-full rounded-xl border border-border bg-background-soft/50 px-3 text-sm focus:border-primary/50 focus:outline-none" /></div>
          <div><label className="text-xs text-muted-foreground">E-mail</label><input defaultValue="usuario@usuario.com" className="mt-1 h-10 w-full rounded-xl border border-border bg-background-soft/50 px-3 text-sm focus:border-primary/50 focus:outline-none" /></div>
          <div><label className="text-xs text-muted-foreground">CPF</label><input defaultValue="***.***.***-**" className="mt-1 h-10 w-full rounded-xl border border-border bg-background-soft/50 px-3 text-sm focus:border-primary/50 focus:outline-none" /></div>
          <div><label className="text-xs text-muted-foreground">Telefone</label><input defaultValue="+55 11 99999-9999" className="mt-1 h-10 w-full rounded-xl border border-border bg-background-soft/50 px-3 text-sm focus:border-primary/50 focus:outline-none" /></div>
        </div>
        <button className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground">Salvar alterações</button>
      </Panel>
    </div>
  );
}

export function AssinaturaPage() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-3xl">
      <PageHeader title="Assinatura" description="Gerencie seu plano e faturamento." />
      <Panel title="Plano atual" subtitle="Premium · R$ 89/mês">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-sora text-lg font-semibold">Premium</p>
            <p className="text-sm text-muted-foreground">Renovação automática em 10/03/2025</p>
          </div>
          <span className="rounded-full bg-success/10 px-3 py-1 text-xs font-medium text-success">Ativo</span>
        </div>
        <div className="mt-5 flex gap-2">
          <button className="rounded-xl border border-border px-4 py-2.5 text-sm font-medium">Trocar plano</button>
          <button className="rounded-xl border border-error/30 px-4 py-2.5 text-sm font-medium text-error">Cancelar</button>
        </div>
      </Panel>
    </div>
  );
}

export function PreferenciasPage() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-2xl">
      <PageHeader title="Preferências" description="Personalize a plataforma." />
      <Panel title="Geral">
        <div className="space-y-4">
          {['Notificações por e-mail', 'Alertas de preço', 'Resumo mensal', 'Tema escuro', '2FA'].map((p) => (
            <div key={p} data-page-enter className="flex items-center justify-between">
              <span className="text-sm">{p}</span>
              <span className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary"><span className="absolute right-0.5 h-5 w-5 rounded-full bg-white" /></span>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

export function AjudaPage() {
  const { ref } = useAnimePageEnter<HTMLDivElement>();
  return (
    <div ref={ref} className="mx-auto max-w-3xl">
      <PageHeader title="Ajuda" description="Central de suporte e documentação." />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[
          { t: 'Central de ajuda', d: 'Artigos e tutoriais', icon: HelpCircle },
          { t: 'Documentação', d: 'Guias técnicos e API', icon: FileText },
          { t: 'Contato', d: 'Fale com o suporte', icon: User },
          { t: 'Status', d: 'Status dos serviços', icon: Gauge },
        ].map((h) => (
          <div key={h.t} data-page-enter className="group rounded-2xl border border-border bg-card/40 p-5 transition-all hover:border-primary/30">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary"><h.icon className="h-5 w-5" /></span>
            <h3 className="mt-3 font-sora text-sm font-semibold">{h.t}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{h.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
