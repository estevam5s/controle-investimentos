import { ArrowDownUp, Banknote, Bell, Calculator, Coins, LayoutDashboard, Percent, PiggyBank, Scale, Settings, Target, type LucideIcon } from 'lucide-react';
export const PRODUTO = 'Controle de Investimentos', INICIO = '/dashboard', SITE = 'https://investimentos.sysresearch.com.br', EMAIL = 'contato@estevamsouza.com.br';
export const TITULO = 'Controle de Investimentos: carteira, proventos e imposto';
export const DESCRICAO = 'Registre as suas operações e acompanhe a carteira inteira: preço médio, cotação, proventos, metas e a conta do imposto de renda por mês.';
export const FRASE_LOGIN = 'Todas as corretoras, uma carteira só.';
export const MENU: { nome: string; itens: [string, string, LucideIcon][] }[] = [
  { nome: 'Carteira', itens: [['/dashboard', 'Visão geral', LayoutDashboard], ['/dashboard/ativos', 'Ativos', Coins], ['/dashboard/operacoes', 'Compras e vendas', ArrowDownUp], ['/dashboard/proventos', 'Proventos', Banknote], ['/dashboard/aportes', 'Aportes e retiradas', PiggyBank]] },
  { nome: 'Planejamento', itens: [['/dashboard/metas', 'Metas', Target], ['/dashboard/rebalancear', 'Rebalancear', Scale], ['/dashboard/simulador', 'Simulador', Calculator], ['/dashboard/acompanhar', 'Acompanhar', Bell]] },
  { nome: 'Obrigações', itens: [['/dashboard/imposto', 'Imposto de renda', Percent], ['/dashboard/conta', 'Minha conta', Settings]] },
];
