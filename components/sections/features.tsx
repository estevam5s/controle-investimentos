'use client';

import { motion } from 'framer-motion';
import {
  Wallet,
  TrendingUp,
  Building2,
  Landmark,
  PiggyBank,
  Bitcoin,
  Globe2,
  Coins,
  Receipt,
  CalendarClock,
  BarChart3,
  Target,
  Scale,
  Bell,
  Brain,
  FileText,
  ArrowDownToLine,
  ArrowUpFromLine,
  PieChart,
  History,
  LineChart,
  Gauge,
} from 'lucide-react';
import { useReveal } from '@/hooks/use-reveal';

const features = [
  { icon: Wallet, title: 'Carteiras', desc: 'Crie e organize múltiplas carteiras por objetivo ou perfil de risco.' },
  { icon: TrendingUp, title: 'Patrimônio', desc: 'Acompanhe a evolução do seu patrimônio líquido em tempo real.' },
  { icon: Landmark, title: 'Renda Fixa', desc: 'CDBs, LCIs, LCAs, Tesouro Direto e debêntures em um só lugar.' },
  { icon: Building2, title: 'Ações', desc: 'Acompanhe cotações, proventos e sua posição em ações brasileiras.' },
  { icon: PieChart, title: 'ETFs', desc: 'Controle ETFs nacionais e internacionais com benchmark automático.' },
  { icon: Coins, title: 'FIIs', desc: 'Gestão completa de fundos imobiliários com dividendos e yield.' },
  { icon: PiggyBank, title: 'Fundos', desc: 'Cadastre fundos de investimento e acompanhe cotas e rentabilidade.' },
  { icon: Globe2, title: 'Previdência', desc: 'Controle PGBL/VGBL, tabelas e benefícios fiscais do seu plano.' },
  { icon: Bitcoin, title: 'Criptomoedas', desc: 'Integre exchanges e acompanhe suas posições em cripto.' },
  { icon: Globe2, title: 'Internacional', desc: 'Investimentos no exterior com conversão automática para BRL.' },
  { icon: Coins, title: 'Dividendos', desc: 'Calendário de proventos, dividendos e JCP recebidos por ativo.' },
  { icon: CalendarClock, title: 'Proventos', desc: 'Histórico completo de proventos com projeção de fluxo futuro.' },
  { icon: TrendingUp, title: 'Valorização', desc: 'Ganho de capital por ativo, classe e carteira consolidado.' },
  { icon: History, title: 'Histórico', desc: 'Linha do tempo completa de aportes, retiradas e operações.' },
  { icon: Gauge, title: 'Indicadores', desc: 'Sharpe, beta, drawdown, volatilidade e yield calculados sozinhos.' },
  { icon: BarChart3, title: 'Benchmark', desc: 'Compare performance com IBOV, CDI, S&P 500 e índices customizados.' },
  { icon: ArrowDownToLine, title: 'Aportes', desc: 'Planeje e acompanhe aportes recorrentes e mensais.' },
  { icon: ArrowUpFromLine, title: 'Retiradas', desc: 'Registre resgates e saques com controle de liquidez.' },
  { icon: Receipt, title: 'Imposto de Renda', desc: 'Cálculo mensal, anual e darfs gerados automaticamente.' },
  { icon: LineChart, title: 'Rentabilidade', desc: 'Rentabilidade real, nominal e por período em poucos cliques.' },
  { icon: Target, title: 'Metas financeiras', desc: 'Defina metas de patrimônio e acompanhe seu progresso.' },
  { icon: Scale, title: 'Rebalanceamento', desc: 'Sugestões de rebalanceamento com base no seu perfil.' },
  { icon: Bell, title: 'Alertas inteligentes', desc: 'Notificações de preço, dividendos, vencimentos e desvios.' },
  { icon: Brain, title: 'IA para análise', desc: 'Insights, análise de risco e recomendações com inteligência.' },
  { icon: FileText, title: 'Relatórios', desc: 'Exporte relatórios completos em PDF e planilhas.' },
];

export function Features() {
  const { ref, visible } = useReveal<HTMLDivElement>({ threshold: 0.05 });

  return (
    <section id="features" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3.5 py-1.5 text-xs font-medium text-primary"
          >
            Funcionalidades
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-5 font-sora text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl"
          >
            Tudo que um investidor precisa,{' '}
            <span className="gradient-text">nada que não precise</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-5 text-lg text-muted-foreground text-balance"
          >
            Da renda fixa às criptomoedas, dos dividendos ao IR — cada módulo foi pensado para
            investidores exigentes.
          </motion.p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: (i % 8) * 0.05 }}
              className="group rounded-2xl border border-border bg-card/40 p-5 card-hover"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary transition-all group-hover:bg-primary/20 group-hover:shadow-[0_0_20px_-4px_hsl(var(--primary)/0.6)]">
                <f.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-sora text-sm font-semibold">{f.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
