import { somaMeses } from './formato.ts';
export type Classe = 'acao' | 'fii' | 'etf' | 'renda_fixa' | 'fundo' | 'previdencia' | 'cripto' | 'exterior';
export type Ativo = { id: string; codigo: string; nome: string | null; classe: Classe; setor: string | null; preco: number | null; preco_em: string | null; preco_manual: boolean; alvo: number | null; vencimento: string | null };
export type Op = { id: string; ativo_id: string; carteira_id: string | null; tipo: 'compra' | 'venda'; quantidade: number; preco: number; custos: number; data: string; corretora: string | null; criado_em: string };
export type Provento = { id: string; ativo_id: string; tipo: string; valor: number; data: string };
export const CLASSES: [Classe, string][] = [['acao', 'Ações'], ['fii', 'Fundos imobiliários'], ['etf', 'ETFs'], ['renda_fixa', 'Renda fixa'], ['fundo', 'Fundos'], ['previdencia', 'Previdência'], ['cripto', 'Criptomoedas'], ['exterior', 'Exterior']];
export const nomeClasse = (c: string) => CLASSES.find((x) => x[0] === c)?.[1] || c;
/** Só estas classes têm cotação automática; as outras usam o preço que a pessoa informa. */
export const TEM_COTACAO: Classe[] = ['acao', 'fii', 'etf', 'cripto', 'exterior'];
const arred = (v: number) => Math.round((v + Number.EPSILON) * 100) / 100;
export const soma = (v: number[]) => arred(v.reduce((a, b) => a + b, 0));
const ordem = (a: Op, b: Op) => a.data.localeCompare(b.data) || (a.tipo === b.tipo ? a.criado_em.localeCompare(b.criado_em) : a.tipo === 'compra' ? -1 : 1);

export type Venda = { ativo_id: string; data: string; quantidade: number; total: number; lucro: number };
/** Posição pelo preço médio, como pede a Receita: custos entram na compra e saem da venda; vender não muda o preço médio. */
export function posicao(ops: Op[], ate = '9999-12-31') {
  let qtd = 0, custo = 0; const vendas: Venda[] = [], erros: string[] = [];
  for (const o of ops.filter((x) => x.data <= ate).sort(ordem)) {
    const q = Number(o.quantidade), p = Number(o.preco), c = Number(o.custos);
    if (o.tipo === 'compra') { qtd += q; custo += q * p + c; continue; }
    if (q > qtd + 1e-8) { erros.push(o.id); continue; }
    const base = (custo / qtd) * q; vendas.push({ ativo_id: o.ativo_id, data: o.data, quantidade: q, total: arred(q * p), lucro: arred(q * p - c - base) });
    qtd -= q; custo -= base; if (qtd < 1e-8) { qtd = 0; custo = 0; }
  }
  return { qtd: Number(qtd.toFixed(8)), custo: arred(custo), medio: qtd ? custo / qtd : 0, vendas, erros };
}
export function carteira(ativos: Ativo[], ops: Op[], prov: Provento[], filtro?: string) {
  const usa = filtro ? ops.filter((o) => o.carteira_id === filtro) : ops;
  const linhas = ativos.map((a) => { const p = posicao(usa.filter((o) => o.ativo_id === a.id)); const preco = a.preco != null ? Number(a.preco) : p.medio; const valor = arred(p.qtd * preco); return { ...a, ...p, precoAtual: preco, semPreco: a.preco == null, valor, ganho: arred(valor - p.custo), proventos: soma(prov.filter((x) => x.ativo_id === a.id).map((x) => Number(x.valor))), realizado: soma(p.vendas.map((v) => v.lucro)) }; });
  const abertas = linhas.filter((l) => l.qtd > 0).sort((a, b) => b.valor - a.valor), valor = soma(abertas.map((l) => l.valor)), custo = soma(abertas.map((l) => l.custo));
  return { todas: linhas, abertas, valor, custo, ganho: arred(valor - custo), vendas: linhas.flatMap((l) => l.vendas), erros: linhas.flatMap((l) => l.erros) };
}
export type Linha = ReturnType<typeof carteira>['abertas'][number];

/**
 * Apuração mensal de renda variável para pessoa física, só operações comuns (não trata day trade).
 * Ações: 15%, isentas quando as vendas do mês somam até 20 mil. ETFs: 15% sem isenção. Fundos imobiliários: 20% sem isenção.
 * Prejuízo compensa ganhos futuros: ações e ETFs juntos; fundos imobiliários separados. Imposto abaixo de 10 reais passa para o mês seguinte.
 */
export function imposto(vendas: Venda[], classe: (id: string) => Classe | undefined, ate: string) {
  const meses = [...new Set(vendas.map((v) => v.data.slice(0, 7)))].sort(); if (!meses.length) return [];
  const r = []; let prej = 0, prejFii = 0, guardado = 0;
  for (let m = meses[0]; m <= ate.slice(0, 7); m = somaMeses(`${m}-01`, 1).slice(0, 7)) {
    const vs = vendas.filter((v) => v.data.startsWith(m)), de = (c: Classe) => vs.filter((v) => classe(v.ativo_id) === c);
    const totAcoes = soma(de('acao').map((v) => v.total)), gAcoes = soma(de('acao').map((v) => v.lucro)), isento = totAcoes <= 20000 && gAcoes > 0;
    const comum = arred((isento ? 0 : gAcoes) + soma(de('etf').map((v) => v.lucro))), fii = soma(de('fii').map((v) => v.lucro));
    const usa = (g: number, p: number): [number, number] => (g < 0 ? [0, arred(p - g)] : [Math.max(0, arred(g - p)), Math.max(0, arred(p - g))]);
    const [bc, p1] = usa(comum, prej), [bf, p2] = usa(fii, prejFii); prej = p1; prejFii = p2;
    const devido = arred(bc * 0.15 + bf * 0.2), total = arred(devido + guardado), pagar = total >= 10 ? total : 0; const veio = guardado; guardado = pagar ? 0 : total;
    if (vs.length || pagar) r.push({ id: m, mes: m, vendasAcoes: totAcoes, isento: isento ? gAcoes : 0, ganho: arred(comum + fii), base: arred(bc + bf), devido, veio, pagar, guardado, prejuizo: arred(prej + prejFii), vence: somaMeses(`${m}-01`, 1).slice(0, 7) });
  }
  return r;
}
export function proventosPorMes(prov: Provento[], inicio: string, n: number) { return Array.from({ length: n }, (_, i) => { const mes = somaMeses(`${inicio.slice(0, 7)}-01`, i).slice(0, 7); return { mes, valor: soma(prov.filter((p) => p.data.startsWith(mes)).map((p) => Number(p.valor))) }; }); }

/** Quanto falta ou sobra em cada ativo para chegar às porcentagens que a própria pessoa definiu. `aporte` é dinheiro novo; sem vender, ele é dividido entre quem está abaixo. */
export function rebalancear(linhas: { id: string; codigo: string; valor: number; alvo: number | null; precoAtual: number }[], aporte: number, vender: boolean) {
  const alvos = linhas.filter((l) => Number(l.alvo) > 0 || l.valor > 0), total = soma([...alvos.map((l) => l.valor), aporte]);
  const dif = alvos.map((l) => ({ ...l, meta: arred((total * Number(l.alvo || 0)) / 100), dif: arred((total * Number(l.alvo || 0)) / 100 - l.valor) }));
  const falta = dif.reduce((s, d) => s + Math.max(0, d.dif), 0), fator = vender || !falta ? 1 : Math.min(1, aporte / falta);
  return dif.map((d) => ({ ...d, mover: vender ? d.dif : arred(Math.max(0, d.dif) * fator) }));
}
/** Juros compostos com aporte no fim de cada mês. Taxa anual em %. */
export function simular(inicial: number, mensal: number, taxa: number, meses: number) {
  const i = (1 + taxa / 100) ** (1 / 12) - 1; let v = inicial; const p = [{ mes: 0, valor: inicial, posto: inicial }];
  for (let m = 1; m <= meses; m++) { v = v * (1 + i) + mensal; p.push({ mes: m, valor: arred(v), posto: arred(inicial + mensal * m) }); }
  return p;
}
/** Rendimento acumulado a partir de taxas diárias em %, como as do Banco Central. */
export const acumulado = (taxas: number[]) => (taxas.reduce((f, t) => f * (1 + t / 100), 1) - 1) * 100;
