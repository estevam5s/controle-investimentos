// === Controle de Investimentos — Mock Data ===

export const kpis = {
  patrimonio: { value: 'R$ 1.842.930,00', delta: '+12,4%', up: true, sub: 'vs. mês anterior' },
  investido: { value: 'R$ 1.600.000,00', delta: '+R$ 50k', up: true, sub: 'total aplicado' },
  lucroAcumulado: { value: '+R$ 242.930,00', delta: '+18,7%', up: true, sub: 'ganho de capital' },
  lucroDia: { value: '+R$ 8.420,00', delta: '+0,46%', up: true, sub: 'hoje' },
  rentAcumulada: { value: '+18,7%', delta: 'CDI +9,8%', up: true, sub: 'acumulada' },
  rentMensal: { value: '+1,4%', delta: 'vs CDI +0,8%', up: true, sub: 'no mês' },
  rentAnual: { value: '+18,7%', delta: 'vs IBOV +9,2%', up: true, sub: '12 meses' },
  dividendosMes: { value: 'R$ 4.218,00', delta: '+3,1%', up: true, sub: 'próximos 30 dias' },
  dividendosAno: { value: 'R$ 12.640,00', delta: '+18%', up: true, sub: '2025' },
  jurosRecebidos: { value: 'R$ 3.842,00', delta: '+0,9%', up: true, sub: 'renda fixa' },
  rendimentosTotais: { value: 'R$ 28.180,00', delta: '+22%', up: true, sub: 'proventos + juros' },
  caixa: { value: 'R$ 100.000,00', delta: '—', up: true, sub: 'disponível' },
  aportesMes: { value: 'R$ 8.500,00', delta: '+R$ 500', up: true, sub: 'aportes no mês' },
  retiradasMes: { value: 'R$ 1.200,00', delta: '-R$ 200', up: false, sub: 'retiradas no mês' },
  aportesProgramados: { value: 'R$ 8.500,00', sub: 'próximo: 20/02' },
  irPrevisto: { value: 'R$ 3.842,00', delta: '2 DARFs', up: false, sub: 'IR a pagar' },
  custosTaxas: { value: 'R$ 1.240,00', delta: '+R$ 80', up: false, sub: 'no mês' },
  sharpe: { value: '1,42', delta: '+0,12', up: true, sub: 'índice de Sharpe' },
  volatilidade: { value: '14,2%', delta: '-1,1pp', up: true, sub: 'anualizada' },
  drawdown: { value: '-8,4%', delta: 'recuperado', up: true, sub: 'drawdown máximo' },
  scoreDiversificacao: { value: '82/100', delta: '+4', up: true, sub: 'diversificação' },
  scoreRisco: { value: 'Moderado', delta: '6/10', up: true, sub: 'perfil de risco' },
  metaAnual: { value: '78%', delta: 'R$ 2,3M', up: true, sub: 'meta de R$ 2,3M' },
  exposicaoInternacional: { value: '12%', delta: '+2pp', up: true, sub: 'alvo 15%' },
};

export const patrimonioSeries = [
  { m: 'Jan', v: 1240 },
  { m: 'Fev', v: 1280 },
  { m: 'Mar', v: 1310 },
  { m: 'Abr', v: 1380 },
  { m: 'Mai', v: 1420 },
  { m: 'Jun', v: 1490 },
  { m: 'Jul', v: 1560 },
  { m: 'Ago', v: 1620 },
  { m: 'Set', v: 1680 },
  { m: 'Out', v: 1720 },
  { m: 'Nov', v: 1780 },
  { m: 'Dez', v: 1842 },
];

export const aportesSeries = [
  { m: 'Jan', v: 6 },
  { m: 'Fev', v: 8 },
  { m: 'Mar', v: 7 },
  { m: 'Abr', v: 9 },
  { m: 'Mai', v: 8 },
  { m: 'Jun', v: 10 },
  { m: 'Jul', v: 9 },
  { m: 'Ago', v: 11 },
  { m: 'Set', v: 10 },
  { m: 'Out', v: 12 },
  { m: 'Nov', v: 11 },
  { m: 'Dez', v: 13 },
];

export const dividendosSeries = [
  { m: 'Jan', v: 2.1 },
  { m: 'Fev', v: 2.4 },
  { m: 'Mar', v: 2.2 },
  { m: 'Abr', v: 2.8 },
  { m: 'Mai', v: 3.0 },
  { m: 'Jun', v: 3.4 },
  { m: 'Jul', v: 3.2 },
  { m: 'Ago', v: 3.8 },
  { m: 'Set', v: 3.6 },
  { m: 'Out', v: 4.0 },
  { m: 'Nov', v: 4.2 },
  { m: 'Dez', v: 4.6 },
];

export const rentabilidadeSeries = [
  { m: 'Jan', me: 1.2, ibov: 0.8, cdi: 0.7 },
  { m: 'Fev', me: 1.6, ibov: 0.9, cdi: 0.7 },
  { m: 'Mar', me: 1.4, ibov: 1.0, cdi: 0.8 },
  { m: 'Abr', me: 1.8, ibov: 1.1, cdi: 0.8 },
  { m: 'Mai', me: 1.5, ibov: 0.9, cdi: 0.8 },
  { m: 'Jun', me: 2.0, ibov: 1.2, cdi: 0.9 },
  { m: 'Jul', me: 1.7, ibov: 1.0, cdi: 0.9 },
  { m: 'Ago', me: 2.2, ibov: 1.3, cdi: 1.0 },
  { m: 'Set', me: 1.9, ibov: 1.1, cdi: 1.0 },
  { m: 'Out', me: 2.4, ibov: 1.4, cdi: 1.0 },
  { m: 'Nov', me: 2.6, ibov: 1.5, cdi: 1.0 },
  { m: 'Dez', me: 2.8, ibov: 1.6, cdi: 1.0 },
];

export const benchmarkSeries = [
  { m: 'Jan', me: 4, ibov: 2, cdi: 1, sp500: 3 },
  { m: 'Fev', me: 6, ibov: 3, cdi: 1, sp500: 4 },
  { m: 'Mar', me: 5, ibov: 4, cdi: 1, sp500: 3 },
  { m: 'Abr', me: 8, ibov: 5, cdi: 1, sp500: 6 },
  { m: 'Mai', me: 7, ibov: 4, cdi: 1, sp500: 5 },
  { m: 'Jun', me: 10, ibov: 6, cdi: 1, sp500: 7 },
  { m: 'Jul', me: 9, ibov: 5, cdi: 1, sp500: 6 },
  { m: 'Ago', me: 12, ibov: 7, cdi: 1, sp500: 9 },
  { m: 'Set', me: 11, ibov: 6, cdi: 1, sp500: 8 },
  { m: 'Out', me: 14, ibov: 8, cdi: 1, sp500: 10 },
  { m: 'Nov', me: 16, ibov: 9, cdi: 1, sp500: 12 },
  { m: 'Dez', me: 18, ibov: 9, cdi: 1, sp500: 14 },
];

export const allocation = [
  { label: 'Ações', pct: 38, color: 'bg-primary', hex: 'hsl(152 62% 45%)' },
  { label: 'Renda Fixa', pct: 24, color: 'bg-accent', hex: 'hsl(42 80% 60%)' },
  { label: 'FIIs', pct: 18, color: 'bg-secondary', hex: 'hsl(190 45% 40%)' },
  { label: 'Internacional', pct: 12, color: 'bg-chart-4', hex: 'hsl(262 60% 65%)' },
  { label: 'Cripto', pct: 8, color: 'bg-chart-5', hex: 'hsl(0 70% 60%)' },
];

export const allocationBySector = [
  { label: 'Financeiro', pct: 22, color: 'bg-primary' },
  { label: 'Energia', pct: 18, color: 'bg-accent' },
  { label: 'Imobiliário', pct: 18, color: 'bg-secondary' },
  { label: 'Consumo', pct: 14, color: 'bg-chart-4' },
  { label: 'Tecnologia', pct: 12, color: 'bg-chart-5' },
  { label: 'Outros', pct: 16, color: 'bg-muted-foreground' },
];

export const allocationByCountry = [
  { label: 'Brasil', pct: 88, color: 'bg-primary' },
  { label: 'EUA', pct: 9, color: 'bg-accent' },
  { label: 'Europa', pct: 2, color: 'bg-secondary' },
  { label: 'Outros', pct: 1, color: 'bg-chart-4' },
];

export const allocationByBroker = [
  { label: 'XP Investimentos', pct: 42, color: 'bg-primary' },
  { label: 'Itaú Corretora', pct: 24, color: 'bg-accent' },
  { label: 'Nubank', pct: 18, color: 'bg-secondary' },
  { label: 'Clear', pct: 10, color: 'bg-chart-4' },
  { label: 'Banco Inter', pct: 6, color: 'bg-chart-5' },
];

export const allocationByCurrency = [
  { label: 'BRL', pct: 88, color: 'bg-primary' },
  { label: 'USD', pct: 10, color: 'bg-accent' },
  { label: 'EUR', pct: 2, color: 'bg-secondary' },
];

export const assets = [
  { t: 'PETR4', c: 'Ações', q: 1200, pm: 'R$ 28,40', v: 'R$ 38,90', tot: 'R$ 46.680', ret: '+36,9%', up: true, heat: 0.9, setor: 'Energia', peso: '2,5%' },
  { t: 'ITSA4', c: 'Ações', q: 2000, pm: 'R$ 12,10', v: 'R$ 13,20', tot: 'R$ 26.400', ret: '+9,1%', up: true, heat: 0.5, setor: 'Financeiro', peso: '1,4%' },
  { t: 'HGLG11', c: 'FIIs', q: 300, pm: 'R$ 160,00', v: 'R$ 168,20', tot: 'R$ 50.460', ret: '+5,1%', up: true, heat: 0.6, setor: 'Imobiliário', peso: '2,7%' },
  { t: 'MXRF11', c: 'FIIs', q: 5000, pm: 'R$ 10,10', v: 'R$ 10,40', tot: 'R$ 52.000', ret: '+3,0%', up: true, heat: 0.4, setor: 'Imobiliário', peso: '2,8%' },
  { t: 'BOVA11', c: 'ETFs', q: 200, pm: 'R$ 120,00', v: 'R$ 128,50', tot: 'R$ 25.700', ret: '+7,1%', up: true, heat: 0.7, setor: 'Diversificado', peso: '1,4%' },
  { t: 'IVVB11', c: 'Internacional', q: 150, pm: 'R$ 280,00', v: 'R$ 312,40', tot: 'R$ 46.860', ret: '+11,6%', up: true, heat: 0.8, setor: 'Internacional', peso: '2,5%' },
  { t: 'BTC', c: 'Cripto', q: 0.8, pm: 'R$ 320.000', v: 'R$ 380.000', tot: 'R$ 304.000', ret: '+18,8%', up: true, heat: 0.95, setor: 'Cripto', peso: '16,5%' },
  { t: 'ETH', c: 'Cripto', q: 12, pm: 'R$ 18.000', v: 'R$ 19.500', tot: 'R$ 234.000', ret: '+8,3%', up: true, heat: 0.7, setor: 'Cripto', peso: '12,7%' },
  { t: 'CDB Banco XP', c: 'Renda Fixa', q: 1, pm: 'R$ 50.000', v: 'R$ 54.200', tot: 'R$ 54.200', ret: '+8,4%', up: true, heat: 0.5, setor: 'Renda Fixa', peso: '2,9%' },
  { t: 'Tesouro IPCA+ 2035', c: 'Renda Fixa', q: 1, pm: 'R$ 40.000', v: 'R$ 44.100', tot: 'R$ 44.100', ret: '+10,2%', up: true, heat: 0.6, setor: 'Renda Fixa', peso: '2,4%' },
  { t: 'VALE3', c: 'Ações', q: 800, pm: 'R$ 60,00', v: 'R$ 58,90', tot: 'R$ 47.120', ret: '-1,8%', up: false, heat: 0.2, setor: 'Mineração', peso: '2,6%' },
  { t: 'MGLU3', c: 'Ações', q: 1000, pm: 'R$ 22,00', v: 'R$ 18,50', tot: 'R$ 18.500', ret: '-15,9%', up: false, heat: 0.1, setor: 'Varejo', peso: '1,0%' },
];

export const topGainers = [...assets].filter((a) => a.up).sort((a, b) => parseFloat(b.ret) - parseFloat(a.ret)).slice(0, 5);
export const topLosers = [...assets].filter((a) => !a.up).sort((a, b) => parseFloat(a.ret) - parseFloat(b.ret)).slice(0, 5);

export const dividends = [
  { t: 'HGLG11', d: 'R$ 1.612,00', date: '10/02', type: 'Dividendo' },
  { t: 'MXRF11', d: 'R$ 520,00', date: '12/02', type: 'Dividendo' },
  { t: 'PETR4', d: 'R$ 1.080,00', date: '15/02', type: 'JCP' },
  { t: 'ITSA4', d: 'R$ 240,00', date: '20/02', type: 'Dividendo' },
  { t: 'BOVA11', d: 'R$ 385,00', date: '25/02', type: 'Dividendo' },
  { t: 'VALE3', d: 'R$ 381,00', date: '28/02', type: 'Dividendo' },
];

export const goals = [
  { name: 'Reserva de emergência', target: 'R$ 100.000', current: 'R$ 100.000', pct: 100, color: 'bg-success', eta: 'Concluída' },
  { name: 'Aposentadoria', target: 'R$ 5.000.000', current: 'R$ 1.200.000', pct: 24, color: 'bg-primary', eta: '~18 anos' },
  { name: 'Casa própria', target: 'R$ 800.000', current: 'R$ 320.000', pct: 40, color: 'bg-accent', eta: '~6 anos' },
  { name: 'Viagem internacional', target: 'R$ 40.000', current: 'R$ 28.000', pct: 70, color: 'bg-secondary', eta: '~10 meses' },
];

export const alerts = [
  { t: 'Concentração em PETR4', d: '28% da carteira — acima do limite de 20%', level: 'warning' },
  { t: 'Dividendo recebido', d: 'HGLG11 pagou R$ 1.612,00', level: 'success' },
  { t: 'Vencimento próximo', d: 'CDB Banco XP vence em 45 dias', level: 'info' },
  { t: 'Meta atingida', d: 'Reserva de emergência completa!', level: 'success' },
  { t: 'Cripto em alta', d: 'BTC superou R$ 380.000 (+18,8%)', level: 'success' },
  { t: 'Drawdown recuperado', d: 'Carteira recuperou -8,4% de drawdown', level: 'info' },
];

export const news = [
  { t: 'Petrobras anuncia dividendos extraordinários', d: 'PETR4 · há 2h', tag: 'PETR4', level: 'info' },
  { t: 'Bitcoin rompe barreira de R$ 380 mil', d: 'Cripto · há 4h', tag: 'BTC', level: 'success' },
  { t: 'Copom mantém Selic em 10,75%', d: 'Macroeconomia · há 6h', tag: 'SELIC', level: 'info' },
  { t: 'Vale reporta queda na produção de ferro', d: 'VALE3 · há 8h', tag: 'VALE3', level: 'warning' },
  { t: 'IFIX fecha em alta pelo 3º dia seguido', d: 'FIIs · há 12h', tag: 'FIIs', level: 'success' },
];

export const calendarEvents = [
  { d: '10/02', t: 'Dividendo HGLG11', type: 'dividendo' },
  { d: '12/02', t: 'Dividendo MXRF11', type: 'dividendo' },
  { d: '15/02', t: 'COPOM — decisão Selic', type: 'macro' },
  { d: '20/02', t: 'Aporte programado', type: 'aporte' },
  { d: '25/02', t: 'Vencimento CDB XP', type: 'vencimento' },
  { d: '28/02', t: 'Vencimento DARF', type: 'ir' },
];

export const economicCalendar = [
  { d: '15/02', t: 'Decisão Copom — Selic', exp: '10,75%', impact: 'high' },
  { d: '22/02', t: 'IPCA janeiro', exp: '0,42%', impact: 'high' },
  { d: '28/02', t: 'PIB 4º tri', exp: '+0,3%', impact: 'medium' },
  { d: '05/03', t: 'NFP EUA', exp: '+180k', impact: 'high' },
  { d: '10/03', t: 'FOMC Meeting', exp: '—', impact: 'high' },
];

export const corporateEvents = [
  { t: 'PETR4', e: 'Dividendo extraordinário', d: '15/02' },
  { t: 'VALE3', e: 'Resultados 4T24', d: '20/02' },
  { t: 'ITSA4', e: 'AGL ordinária', d: '22/02' },
  { t: 'HGLG11', e: 'Rendimento mensal', d: '10/02' },
];

export const fixedIncomeMaturities = [
  { t: 'CDB Banco XP', d: '25/02/2025', v: 'R$ 54.200', days: 45 },
  { t: 'Tesouro IPCA+ 2035', d: '15/05/2035', v: 'R$ 44.100', days: 3700 },
  { t: 'LCI Banco Inter', d: '10/08/2025', v: 'R$ 30.000', days: 180 },
  { t: 'LCA Nubank', d: '22/12/2025', v: 'R$ 25.000', days: 310 },
];

export const marketIndicators = {
  selic: { value: '10,75%', delta: '0pp', up: null },
  cdi: { value: '10,65%', delta: '+0,01%', up: true },
  ipca: { value: '0,42%', delta: '+0,12%', up: true },
  cambioUSD: { value: 'R$ 5,08', delta: '-0,4%', up: false },
  cambioEUR: { value: 'R$ 5,52', delta: '+0,2%', up: true },
  ibovespa: { value: '128.450', delta: '+0,8%', up: true },
  sp500: { value: '5.820', delta: '+1,1%', up: true },
  nasdaq: { value: '18.940', delta: '+1,4%', up: true },
  dowjones: { value: '42.180', delta: '+0,6%', up: true },
  btc: { value: 'R$ 380.000', delta: '+18,8%', up: true },
  eth: { value: 'R$ 19.500', delta: '+8,3%', up: true },
};

export const marketSentiment = { value: 'Otmista', pct: 72, color: 'bg-success' };

export const performanceByPeriod = [
  { p: '1D', v: '+0,46%', up: true },
  { p: '7D', v: '+2,1%', up: true },
  { p: '30D', v: '+4,8%', up: true },
  { p: '6M', v: '+12,4%', up: true },
  { p: '1A', v: '+18,7%', up: true },
  { p: '5A', v: '+82,4%', up: true },
];

export const rentabilidadeLiquida = { bruta: '+18,7%', liquida: '+15,2%', ir: '3,5%', taxas: '1,2%' };

export const watchlist = [
  { t: 'PETR4', v: 'R$ 38,90', d: '+2,1%', up: true },
  { t: 'VALE3', v: 'R$ 58,90', d: '-0,8%', up: false },
  { t: 'MGLU3', v: 'R$ 18,50', d: '-1,2%', up: false },
  { t: 'BTC', v: 'R$ 380.000', d: '+5,4%', up: true },
  { t: 'ETH', v: 'R$ 19.500', d: '+3,1%', up: true },
  { t: 'HGLG11', v: 'R$ 168,20', d: '+0,9%', up: true },
];

export const favorites = [
  { t: 'PETR4', v: 'R$ 38,90', d: '+2,1%', up: true },
  { t: 'HGLG11', v: 'R$ 168,20', d: '+0,9%', up: true },
  { t: 'BTC', v: 'R$ 380.000', d: '+5,4%', up: true },
];

export const carteiraIdeal = [
  { l: 'Ações', atual: 38, alvo: 30 },
  { l: 'Renda Fixa', atual: 24, alvo: 30 },
  { l: 'FIIs', atual: 18, alvo: 20 },
  { l: 'Internacional', atual: 12, alvo: 15 },
  { l: 'Cripto', atual: 8, alvo: 5 },
];

export const rebalanceamentoSugestoes = [
  { a: 'PETR4', acao: 'Reduzir', motivo: 'Concentração acima do limite', qtd: '200 ações' },
  { a: 'Tesouro IPCA+', acao: 'Aumentar', motivo: 'Abaixo do alvo de renda fixa', qtd: 'R$ 30.000' },
  { a: 'BTC', acao: 'Reduzir', motivo: 'Exposição em cripto alta', qtd: '0,05 BTC' },
  { a: 'IVVB11', acao: 'Aumentar', motivo: 'Exposição internacional baixa', qtd: '20 cotas' },
];

export const iaInsights = [
  { t: 'Concentração em PETR4', d: '28% da carteira — acima do limite de 20% recomendado para o seu perfil moderado.', level: 'warning' },
  { t: 'Exposição em cripto', d: '8% em cripto é superior ao alvo de 5% para perfil moderado. Considere reduzir.', level: 'warning' },
  { t: 'Caixa parado', d: 'R$ 42.000 em caixa poderiam ser realocados em renda fixa para melhorar a rentabilidade.', level: 'info' },
  { t: 'Diversificação', d: 'Score de 82/100. Boa diversificação, mas com viés para energia e financeiro.', level: 'success' },
];

export const iaRecomendacoes = [
  { t: 'Rebalancear carteira', d: 'Reduzir PETR4 e BTC, aumentar renda fixa e internacional.', prio: 'Alta' },
  { t: 'Reinvestir dividendos', d: 'R$ 4.218 disponíveis para reinvestimento em FIIs.', prio: 'Média' },
  { t: 'Aporte programado', d: 'Mantenha aportes mensais de R$ 8.500 para atingir meta em 18 anos.', prio: 'Baixa' },
];

export const projecaoPatrimonio = [
  { year: '2025', v: 1842 },
  { year: '2026', v: 2180 },
  { year: '2027', v: 2580 },
  { year: '2028', v: 3050 },
  { year: '2029', v: 3600 },
  { year: '2030', v: 4250 },
];

export const cenariosRentabilidade = [
  { c: 'Conservador', v: '+8% a.a.', final: 'R$ 2,5M', color: 'bg-secondary' },
  { c: 'Moderado', v: '+12% a.a.', final: 'R$ 3,2M', color: 'bg-primary' },
  { c: 'Otimista', v: '+18% a.a.', final: 'R$ 4,5M', color: 'bg-success' },
];

export const carteirasModelo = [
  { n: 'Conservadora', ret: '+9,8% a.a.', risco: 'Baixo', color: 'bg-secondary' },
  { n: 'Moderada', ret: '+14,2% a.a.', risco: 'Médio', color: 'bg-primary' },
  { n: 'Agressiva', ret: '+22,4% a.a.', risco: 'Alto', color: 'bg-chart-5' },
  { n: 'Dividendos', ret: '+12,1% a.a.', risco: 'Médio', color: 'bg-accent' },
];

export const comparadorAtivos = [
  { t: 'PETR4', ret1a: '+36,9%', sharpe: '1,8', vol: '32%', drawdown: '-18%' },
  { t: 'VALE3', ret1a: '-1,8%', sharpe: '0,4', vol: '28%', drawdown: '-22%' },
  { t: 'HGLG11', ret1a: '+5,1%', sharpe: '1,2', vol: '14%', drawdown: '-8%' },
  { t: 'BOVA11', ret1a: '+7,1%', sharpe: '0,9', vol: '20%', drawdown: '-15%' },
];

export const simuladorCenarios = [
  { aporte: 'R$ 1.000/mês', tempo: '20 anos', final: 'R$ 980.000', renda: 'R$ 6.500/mês' },
  { aporte: 'R$ 2.500/mês', tempo: '20 anos', final: 'R$ 2,4M', renda: 'R$ 16.000/mês' },
  { aporte: 'R$ 5.000/mês', tempo: '20 anos', final: 'R$ 4,8M', renda: 'R$ 32.000/mês' },
];

export const irData = [
  { month: 'Jan', swing: 0, daytrade: 0, darf: '—' },
  { month: 'Fev', swing: 1280, daytrade: 0, darf: 'R$ 256,00' },
  { month: 'Mar', swing: 0, daytrade: 0, darf: '—' },
  { month: 'Abr', swing: 2100, daytrade: 480, darf: 'R$ 516,00' },
  { month: 'Mai', swing: 0, daytrade: 0, darf: '—' },
  { month: 'Jun', swing: 3400, daytrade: 1200, darf: 'R$ 920,00' },
];

export const transactions = [
  { t: 'Aporte PETR4', d: 'Compra de 100 ações', v: '-R$ 3.890,00', date: '15/02/2025', type: 'compra' },
  { t: 'Dividendo HGLG11', d: 'Provento recebido', v: '+R$ 1.612,00', date: '10/02/2025', type: 'dividendo' },
  { t: 'Aporte CDB XP', d: 'Aplicação renda fixa', v: '-R$ 10.000,00', date: '08/02/2025', type: 'aporte' },
  { t: 'Venda MGLU3', d: 'Venda de 500 ações', v: '+R$ 9.250,00', date: '05/02/2025', type: 'venda' },
  { t: 'Aporte BTC', d: 'Compra de 0,05 BTC', v: '-R$ 19.000,00', date: '03/02/2025', type: 'compra' },
  { t: 'Resgate Tesouro', d: 'Resgate parcial', v: '+R$ 5.000,00', date: '01/02/2025', type: 'resgate' },
];

export const accountActivity = [
  { t: 'Login realizado', d: 'São Paulo, BR · Chrome', date: 'há 2h' },
  { t: 'Senha alterada', d: 'Conta segura', date: 'há 3 dias' },
  { t: '2FA ativado', d: 'Autenticação em 2 fatores', date: 'há 1 semana' },
  { t: 'Plano atualizado', d: 'Premium · R$ 89/mês', date: 'há 2 semanas' },
];

export const syncStatus = [
  { broker: 'XP Investimentos', status: 'Sincronizado', last: 'há 5 min', ok: true },
  { broker: 'Itaú Corretora', status: 'Sincronizado', last: 'há 12 min', ok: true },
  { broker: 'Nubank', status: 'Sincronizado', last: 'há 1h', ok: true },
  { broker: 'Clear', status: 'Erro de conexão', last: 'há 2 dias', ok: false },
  { broker: 'Banco Inter', status: 'Sincronizado', last: 'há 20 min', ok: true },
];

export const peerComparison = [
  { perfil: 'Moderado (você)', ret: '+18,7%', diversification: '82/100', color: 'bg-primary' },
  { perfil: 'Moderado (média)', ret: '+12,4%', diversification: '68/100', color: 'bg-secondary' },
  { perfil: 'Moderado (top 10%)', ret: '+24,1%', diversification: '88/100', color: 'bg-accent' },
];
