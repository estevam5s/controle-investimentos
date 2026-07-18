'use client';

import { Wallet, TrendingUp, Coins, Target, ArrowDownToLine, ArrowUpFromLine, Receipt, Gauge, Scale, Bell, Brain, Sparkles, Activity, DollarSign, Percent, ShieldCheck, Eye, Star, Plus, Minus, ArrowRightLeft, CalendarClock, Newspaper, Globe2, Zap, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { KpiCard } from '@/components/dashboard/kpi-card';
import { PageHeader } from '@/components/dashboard/page-header';
import { Panel } from '@/components/dashboard/panel';
import { BarChart, LineChart, MultiLineChart, Donut, ProgressBar } from '@/components/dashboard/charts';
import { useAnimePageEnter } from '@/hooks/use-anime-page-enter';
import {
  kpis, patrimonioSeries, aportesSeries, dividendosSeries, rentabilidadeSeries,
  allocation, allocationBySector, allocationByCountry, allocationByBroker, allocationByCurrency,
  topGainers, topLosers, dividends, goals, alerts, news, marketIndicators, marketSentiment,
  performanceByPeriod, iaInsights, transactions, syncStatus, fixedIncomeMaturities,
} from '@/lib/mock-data';

const quickActions = [
  { label: 'Comprar', icon: Plus, color: 'bg-success/10 text-success' },
  { label: 'Vender', icon: Minus, color: 'bg-error/10 text-error' },
  { label: 'Aporte', icon: ArrowDownToLine, color: 'bg-primary/10 text-primary' },
  { label: 'Resgate', icon: ArrowUpFromLine, color: 'bg-accent/10 text-accent' },
];

const levelIcon = { success: CheckCircle2, warning: AlertTriangle, info: Info };
const levelColor = { success: 'text-success', warning: 'text-warning', info: 'text-secondary' };

export default function DashboardPage() {
  const { ref } = useAnimePageEnter<HTMLDivElement>({ stagger: 50 });

  return (
    <div ref={ref} className="mx-auto max-w-7xl">
      <PageHeader
        title="Visão geral"
        description="Resumo consolidado do seu patrimônio em 10 de fevereiro de 2025."
        action={
          <div className="flex gap-2">
            <button className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card/40 px-4 py-2.5 text-sm font-medium transition-colors hover:border-primary/40">
              <Eye className="h-4 w-4" /> Modo executivo
            </button>
            <button className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_0_24px_-6px_hsl(var(--primary)/0.7)] transition-all hover:brightness-110">
              <Zap className="h-4 w-4" /> Exportar
            </button>
          </div>
        }
      />

      {/* Quick actions */}
      <div data-page-enter className="mb-6 flex flex-wrap gap-2">
        {quickActions.map((a) => (
          <button key={a.label} className={`inline-flex items-center gap-1.5 rounded-xl border border-border bg-card/40 px-3.5 py-2 text-sm font-medium transition-all hover:-translate-y-0.5 hover:shadow-md`}>
            <span className={`grid h-6 w-6 place-items-center rounded-lg ${a.color}`}><a.icon className="h-3.5 w-3.5" /></span>
            {a.label}
          </button>
        ))}
      </div>

      {/* === Patrimônio row === */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard label="Patrimônio total" value={kpis.patrimonio.value} delta={kpis.patrimonio.delta} up={kpis.patrimonio.up} sub={kpis.patrimonio.sub} icon={Wallet} />
        <KpiCard label="Total investido" value={kpis.investido.value} delta={kpis.investido.delta} up={kpis.investido.up} sub={kpis.investido.sub} icon={DollarSign} />
        <KpiCard label="Lucro/Prejuízo acumulado" value={kpis.lucroAcumulado.value} delta={kpis.lucroAcumulado.delta} up={kpis.lucroAcumulado.up} sub={kpis.lucroAcumulado.sub} icon={TrendingUp} />
        <KpiCard label="Lucro/Prejuízo do dia" value={kpis.lucroDia.value} delta={kpis.lucroDia.delta} up={kpis.lucroDia.up} sub={kpis.lucroDia.sub} icon={Activity} />
      </div>

      {/* === Rentabilidade row === */}
      <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard label="Rentabilidade acumulada" value={kpis.rentAcumulada.value} delta={kpis.rentAcumulada.delta} up={kpis.rentAcumulada.up} sub={kpis.rentAcumulada.sub} icon={Percent} />
        <KpiCard label="Rentabilidade mensal" value={kpis.rentMensal.value} delta={kpis.rentMensal.delta} up={kpis.rentMensal.up} sub={kpis.rentMensal.sub} icon={Gauge} />
        <KpiCard label="Rentabilidade anual" value={kpis.rentAnual.value} delta={kpis.rentAnual.delta} up={kpis.rentAnual.up} sub={kpis.rentAnual.sub} icon={TrendingUp} />
        <KpiCard label="Caixa disponível" value={kpis.caixa.value} delta={kpis.caixa.delta} up={kpis.caixa.up} sub={kpis.caixa.sub} icon={Coins} />
      </div>

      {/* === Performance por período === */}
      <div data-page-enter className="mt-4 rounded-2xl border border-border bg-card/40 p-5">
        <div className="mb-4 flex items-center justify-between">
          <p className="font-sora text-sm font-semibold">Performance por período</p>
          <span className="text-xs text-muted-foreground">Rentabilidade consolidada</span>
        </div>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {performanceByPeriod.map((p) => (
            <div key={p.p} className="rounded-xl border border-border bg-background-soft/40 p-3 text-center">
              <p className="text-xs text-muted-foreground">{p.p}</p>
              <p className={`mt-1 font-sora text-sm font-semibold ${p.up ? 'text-success' : 'text-error'}`}>{p.v}</p>
            </div>
          ))}
        </div>
      </div>

      {/* === Charts: evolução === */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Panel title="Evolução do patrimônio" subtitle="Últimos 12 meses (R$ mil)">
          <LineChart data={patrimonioSeries.map((p) => ({ m: p.m, v: p.v }))} color="hsl(var(--primary))" />
        </Panel>
        <Panel title="Evolução da rentabilidade" subtitle="Carteira vs CDI (%)">
          <MultiLineChart
            data={rentabilidadeSeries}
            series={[
              { key: 'me', color: 'hsl(var(--primary))', label: 'Carteira' },
              { key: 'cdi', color: 'hsl(var(--secondary))', label: 'CDI' },
            ]}
          />
        </Panel>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Panel title="Evolução dos aportes" subtitle="Aportes mensais (R$ mil)">
          <BarChart data={aportesSeries.map((a) => ({ label: a.m, value: a.v }))} color="hsl(var(--accent))" format={(v) => `${v}k`} />
        </Panel>
        <Panel title="Evolução dos dividendos" subtitle="Dividendos recebidos (R$ mil)">
          <BarChart data={dividendosSeries.map((d) => ({ label: d.m, value: d.v }))} color="hsl(var(--success))" format={(v) => `${v}k`} />
        </Panel>
      </div>

      {/* === Benchmark comparison === */}
      <Panel title="Comparação com benchmark" subtitle="Rentabilidade acumulada 12 meses (%)">
        <MultiLineChart
          data={rentabilidadeSeries.map((r, i) => ({ m: r.m, me: r.me, ibov: r.ibov, cdi: r.cdi, sp500: r.ibov * 1.4 }))}
          series={[
            { key: 'me', color: 'hsl(var(--primary))', label: 'Minha carteira' },
            { key: 'ibov', color: 'hsl(var(--chart-5))', label: 'IBOVESPA' },
            { key: 'cdi', color: 'hsl(var(--secondary))', label: 'CDI' },
            { key: 'sp500', color: 'hsl(var(--accent))', label: 'S&P 500' },
          ]}
        />
      </Panel>

      {/* === Allocations === */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Panel title="Carteira por classe de ativos" subtitle="Distribuição percentual">
          <Donut data={allocation} />
        </Panel>
        <Panel title="Carteira por setor" subtitle="Exposição setorial">
          <div className="space-y-3">
            {allocationBySector.map((s) => (
              <div key={s.label}>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">{s.label}</span>
                  <span className="font-medium">{s.pct}%</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                  <div className={`h-full rounded-full ${s.color}`} style={{ width: `${s.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Panel title="Carteira por país" subtitle="Exposição geográfica">
          <Donut data={allocationByCountry as any} centerValue="88% BR" />
        </Panel>
        <Panel title="Carteira por corretora" subtitle="Distribuição por instituição">
          <div className="space-y-3">
            {allocationByBroker.map((b) => (
              <div key={b.label}>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">{b.label}</span>
                  <span className="font-medium">{b.pct}%</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                  <div className={`h-full rounded-full ${b.color}`} style={{ width: `${b.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Carteira por moeda" subtitle="Exposição cambial">
          <Donut data={allocationByCurrency as any} centerValue="88% BRL" />
        </Panel>
      </div>

      {/* === Top gainers / losers === */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Panel title="Ativos com maior valorização" subtitle="Top 5">
          <div className="space-y-3">
            {topGainers.map((a) => (
              <div key={a.t} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-success/10 text-success font-sora text-xs font-semibold">{a.t.slice(0, 2)}</span>
                  <div>
                    <p className="text-sm font-medium">{a.t}</p>
                    <p className="text-xs text-muted-foreground">{a.c} · {a.setor}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-success">{a.ret}</p>
                  <p className="text-xs text-muted-foreground">{a.tot}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Ativos com maior desvalorização" subtitle="Bottom 5">
          <div className="space-y-3">
            {topLosers.map((a) => (
              <div key={a.t} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-error/10 text-error font-sora text-xs font-semibold">{a.t.slice(0, 2)}</span>
                  <div>
                    <p className="text-sm font-medium">{a.t}</p>
                    <p className="text-xs text-muted-foreground">{a.c} · {a.setor}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-error">{a.ret}</p>
                  <p className="text-xs text-muted-foreground">{a.tot}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* === Dividendos & renda === */}
      <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard label="Dividendos no mês" value={kpis.dividendosMes.value} delta={kpis.dividendosMes.delta} up={kpis.dividendosMes.up} sub={kpis.dividendosMes.sub} icon={Coins} />
        <KpiCard label="Dividendos no ano" value={kpis.dividendosAno.value} delta={kpis.dividendosAno.delta} up={kpis.dividendosAno.up} sub={kpis.dividendosAno.sub} icon={CalendarClock} />
        <KpiCard label="Juros recebidos" value={kpis.jurosRecebidos.value} delta={kpis.jurosRecebidos.delta} up={kpis.jurosRecebidos.up} sub={kpis.jurosRecebidos.sub} icon={Percent} />
        <KpiCard label="Rendimentos totais" value={kpis.rendimentosTotais.value} delta={kpis.rendimentosTotais.delta} up={kpis.rendimentosTotais.up} sub={kpis.rendimentosTotais.sub} icon={TrendingUp} />
      </div>

      {/* === Cash flow & taxes === */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Panel title="Fluxo de caixa dos investimentos" subtitle="Aportes vs retiradas (R$ mil)">
          <BarChart
            data={aportesSeries.map((a, i) => ({ label: a.m, value: a.v - (i % 3 === 0 ? 2 : 1) }))}
            color="hsl(var(--primary))"
            format={(v) => `${v}k`}
          />
        </Panel>
        <Panel title="Resumo tributário" subtitle="Impostos, custos e taxas">
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-lg border border-border bg-background-soft/40 p-3">
              <div className="flex items-center gap-2"><Receipt className="h-4 w-4 text-warning" /><span className="text-sm">Impostos estimados</span></div>
              <span className="font-sora text-sm font-semibold text-warning">{kpis.irPrevisto.value}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border bg-background-soft/40 p-3">
              <div className="flex items-center gap-2"><Receipt className="h-4 w-4 text-error" /><span className="text-sm">Custos e taxas pagas</span></div>
              <span className="font-sora text-sm font-semibold">{kpis.custosTaxas.value}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border bg-background-soft/40 p-3">
              <div className="flex items-center gap-2"><ArrowDownToLine className="h-4 w-4 text-primary" /><span className="text-sm">Aportes programados</span></div>
              <span className="font-sora text-sm font-semibold text-primary">{kpis.aportesProgramados.value}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border bg-background-soft/40 p-3">
              <div className="flex items-center gap-2"><Coins className="h-4 w-4 text-success" /><span className="text-sm">Total disponível em caixa</span></div>
              <span className="font-sora text-sm font-semibold text-success">{kpis.caixa.value}</span>
            </div>
          </div>
        </Panel>
      </div>

      {/* === Scores & risk === */}
      <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard label="Score de diversificação" value={kpis.scoreDiversificacao.value} delta={kpis.scoreDiversificacao.delta} up={kpis.scoreDiversificacao.up} sub={kpis.scoreDiversificacao.sub} icon={Scale} />
        <KpiCard label="Score de risco" value={kpis.scoreRisco.value} delta={kpis.scoreRisco.delta} up={kpis.scoreRisco.up} sub={kpis.scoreRisco.sub} icon={ShieldCheck} />
        <KpiCard label="Índice Sharpe" value={kpis.sharpe.value} delta={kpis.sharpe.delta} up={kpis.sharpe.up} sub={kpis.sharpe.sub} icon={Gauge} />
        <KpiCard label="Volatilidade" value={kpis.volatilidade.value} delta={kpis.volatilidade.delta} up={kpis.volatilidade.up} sub={kpis.volatilidade.sub} icon={Activity} />
      </div>

      {/* === Saúde da carteira (visual indicator) === */}
      <div data-page-enter className="mt-4 rounded-2xl border border-border bg-card/40 p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-sora text-sm font-semibold">Saúde geral da carteira</p>
            <p className="text-xs text-muted-foreground">Indicador visual consolidado</p>
          </div>
          <span className="rounded-full bg-success/10 px-3 py-1 text-xs font-medium text-success">Saudável</span>
        </div>
        <div className="mt-4 flex h-3 overflow-hidden rounded-full">
          <div className="bg-error" style={{ width: '15%' }} />
          <div className="bg-warning" style={{ width: '25%' }} />
          <div className="bg-success" style={{ width: '60%' }} />
        </div>
        <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
          <span>Risco alto</span><span>Moderado</span><span>Saudável</span>
        </div>
      </div>

      {/* === Goals === */}
      <Panel title="Metas financeiras" subtitle="Progresso e tempo estimado">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {goals.map((g) => (
            <ProgressBar key={g.name} label={g.name} current={g.current} target={g.target} pct={g.pct} color={g.color} eta={g.eta} />
          ))}
        </div>
      </Panel>

      {/* === Alerts & news === */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Panel title="Alertas importantes" subtitle="Notificações inteligentes">
          <div className="space-y-3">
            {alerts.map((a, i) => {
              const Icon = levelIcon[a.level as keyof typeof levelIcon];
              return (
                <div key={i} className="flex items-start gap-3">
                  <Icon className={`mt-0.5 h-4 w-4 flex-none ${levelColor[a.level as keyof typeof levelColor]}`} />
                  <div>
                    <p className="text-sm font-medium">{a.t}</p>
                    <p className="text-xs text-muted-foreground">{a.d}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>
        <Panel title="Notícias relevantes dos ativos" subtitle="Últimas atualizações">
          <div className="space-y-3">
            {news.map((n, i) => (
              <div key={i} className="flex items-start gap-3">
                <Newspaper className={`mt-0.5 h-4 w-4 flex-none ${levelColor[n.level as keyof typeof levelColor]}`} />
                <div>
                  <p className="text-sm font-medium">{n.t}</p>
                  <p className="text-xs text-muted-foreground">{n.d} · {n.tag}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* === Dividendos + aportes recentes === */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Panel title="Próximos dividendos previstos" subtitle="Próximos 30 dias">
          <div className="space-y-3">
            {dividends.map((d) => (
              <div key={d.t + d.date} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{d.t}</p>
                  <p className="text-xs text-muted-foreground">{d.type} · {d.date}</p>
                </div>
                <p className="font-sora text-sm font-semibold text-success">{d.d}</p>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Últimos aportes realizados" subtitle="Movimentações recentes">
          <div className="space-y-3">
            {transactions.slice(0, 5).map((t, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{t.t}</p>
                  <p className="text-xs text-muted-foreground">{t.date}</p>
                </div>
                <p className={`font-sora text-sm font-semibold ${t.v.startsWith('+') ? 'text-success' : 'text-foreground'}`}>{t.v}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* === Vencimentos renda fixa === */}
      <Panel title="Próximos vencimentos de renda fixa" subtitle="Resgates programados">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="pb-3 pr-4 font-medium">Título</th>
                <th className="pb-3 pr-4 font-medium">Vencimento</th>
                <th className="pb-3 pr-4 font-medium">Valor</th>
                <th className="pb-3 font-medium text-right">Dias restantes</th>
              </tr>
            </thead>
            <tbody>
              {fixedIncomeMaturities.map((m) => (
                <tr key={m.t} className="border-b border-border/50">
                  <td className="py-3 pr-4 font-medium">{m.t}</td>
                  <td className="py-3 pr-4 text-muted-foreground">{m.d}</td>
                  <td className="py-3 pr-4">{m.v}</td>
                  <td className={`py-3 text-right font-medium ${m.days < 60 ? 'text-warning' : 'text-muted-foreground'}`}>{m.days} dias</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      {/* === Market indicators === */}
      <div data-page-enter className="mt-4 rounded-2xl border border-border bg-card/40 p-5">
        <p className="mb-4 font-sora text-sm font-semibold">Indicadores econômicos em tempo real</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { l: 'Selic', v: marketIndicators.selic.value, d: marketIndicators.selic.delta, up: marketIndicators.selic.up },
            { l: 'CDI', v: marketIndicators.cdi.value, d: marketIndicators.cdi.delta, up: marketIndicators.cdi.up },
            { l: 'IPCA', v: marketIndicators.ipca.value, d: marketIndicators.ipca.delta, up: marketIndicators.ipca.up },
            { l: 'USD/BRL', v: marketIndicators.cambioUSD.value, d: marketIndicators.cambioUSD.delta, up: marketIndicators.cambioUSD.up },
            { l: 'EUR/BRL', v: marketIndicators.cambioEUR.value, d: marketIndicators.cambioEUR.delta, up: marketIndicators.cambioEUR.up },
            { l: 'IBOVESPA', v: marketIndicators.ibovespa.value, d: marketIndicators.ibovespa.delta, up: marketIndicators.ibovespa.up },
          ].map((m) => (
            <div key={m.l} className="rounded-xl border border-border bg-background-soft/40 p-3">
              <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{m.l}</p>
              <p className="mt-1 font-sora text-sm font-semibold">{m.v}</p>
              <p className={`text-[10px] font-medium ${m.up === true ? 'text-success' : m.up === false ? 'text-error' : 'text-muted-foreground'}`}>{m.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { l: 'S&P 500', v: marketIndicators.sp500.value, d: marketIndicators.sp500.delta, up: marketIndicators.sp500.up },
            { l: 'Nasdaq', v: marketIndicators.nasdaq.value, d: marketIndicators.nasdaq.delta, up: marketIndicators.nasdaq.up },
            { l: 'Dow Jones', v: marketIndicators.dowjones.value, d: marketIndicators.dowjones.delta, up: marketIndicators.dowjones.up },
            { l: 'BTC', v: marketIndicators.btc.value, d: marketIndicators.btc.delta, up: marketIndicators.btc.up },
          ].map((m) => (
            <div key={m.l} className="rounded-xl border border-border bg-background-soft/40 p-3">
              <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{m.l}</p>
              <p className="mt-1 font-sora text-sm font-semibold">{m.v}</p>
              <p className={`text-[10px] font-medium ${m.up ? 'text-success' : 'text-error'}`}>{m.d}</p>
            </div>
          ))}
        </div>
      </div>

      {/* === Market sentiment === */}
      <div data-page-enter className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Panel title="Sentimento do mercado" subtitle="Índice de medo e ganância">
          <div className="flex items-center gap-4">
            <div className="font-sora text-3xl font-semibold text-success">{marketSentiment.pct}</div>
            <div className="flex-1">
              <p className="text-sm font-medium text-success">{marketSentiment.value}</p>
              <div className="mt-2 flex h-2 overflow-hidden rounded-full">
                <div className="bg-error" style={{ width: '25%' }} />
                <div className="bg-warning" style={{ width: '25%' }} />
                <div className="bg-success" style={{ width: '50%' }} />
              </div>
            </div>
          </div>
        </Panel>
        <Panel title="Resumo diário do mercado" subtitle="10 de fevereiro de 2025">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Mercado brasileiro fechou em alta, com IBOVESPA avançando <span className="text-success">+0,8%</span>. Criptomoedas em destaque com BTC subindo <span className="text-success">+5,4%</span>. Copom mantém Selic em 10,75%. Fluxo estrangeiro positivo no balcão.
          </p>
        </Panel>
      </div>

      {/* === IA insights === */}
      <Panel title="Resumo personalizado com IA" subtitle="Insights automáticos sobre sua carteira" action={<span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"><Sparkles className="h-3 w-3" /> IA</span>}>
        <div className="space-y-3">
          {iaInsights.map((ins, i) => {
            const Icon = levelIcon[ins.level as keyof typeof levelIcon];
            return (
              <div key={i} className="flex items-start gap-3 rounded-xl border border-border bg-background-soft/40 p-3">
                <Icon className={`mt-0.5 h-4 w-4 flex-none ${levelColor[ins.level as keyof typeof levelColor]}`} />
                <div>
                  <p className="text-sm font-medium">{ins.t}</p>
                  <p className="text-xs text-muted-foreground">{ins.d}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Panel>

      {/* === Sync status === */}
      <Panel title="Status de sincronização com corretoras" subtitle="Última atualização">
        <div className="space-y-2.5">
          {syncStatus.map((s) => (
            <div key={s.broker} className="flex items-center justify-between rounded-lg border border-border bg-background-soft/40 p-3">
              <div className="flex items-center gap-3">
                <span className={`h-2 w-2 rounded-full ${s.ok ? 'bg-success' : 'bg-error'}`} />
                <span className="text-sm font-medium">{s.broker}</span>
              </div>
              <div className="text-right">
                <p className={`text-xs font-medium ${s.ok ? 'text-success' : 'text-error'}`}>{s.status}</p>
                <p className="text-[10px] text-muted-foreground">{s.last}</p>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
