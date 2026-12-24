'use client';
import { useDados } from '@/componentes/dados';
import { Grafico } from '@/componentes/graficos';
import { Lista } from '@/componentes/lista';
import { Numero } from '@/componentes/pecas';
import { carteira, proventosPorMes, soma } from '@/lib/calculos';
import { dia, hoje, nomeMes, pct, reais, somaMeses } from '@/lib/formato';
const T: [string, string][] = [['dividendo', 'Dividendo'], ['jcp', 'Juros sobre capital'], ['rendimento', 'Rendimento de fundo'], ['juros', 'Juros de renda fixa'], ['amortizacao', 'Amortização']];
export default function P() {
  const { prov, ativos, ops } = useDados(); const h = hoje(), m = proventosPorMes(prov, somaMeses(`${h.slice(0, 7)}-01`, -23), 24), ano = soma(m.slice(12).map((x) => x.valor)), ant = soma(m.slice(0, 12).map((x) => x.valor)), custo = carteira(ativos, ops, prov).custo;
  return <Lista titulo="Proventos" tabela="inv_proventos" linhas={prov} botao="Registrar provento" vazio="Nenhum provento registrado." inicial={{ data: h, tipo: 'dividendo' }} conferir={(v) => (v.valor <= 0 ? 'O valor precisa ser maior que zero.' : undefined)}
    antes={prov.length > 0 && <><div className="mb-4 grid gap-4 sm:grid-cols-3"><Numero nome="Neste mês" valor={reais(m[23].valor)} /><Numero nome="Últimos 12 meses" valor={reais(ano)} nota={ant ? `${reais(ant)} nos 12 anteriores` : undefined} /><Numero nome="Sobre o que você pagou" valor={custo ? pct((ano / custo) * 100, 2) : '0%'} nota="em 12 meses" /></div><section className="cartao mb-4"><Grafico tipo="barra" titulo="Proventos por mês" altura={220} rotulos={m.map((x) => nomeMes(x.mes))} formato={reais} series={[{ nome: 'Proventos', cor: 'rgb(var(--marca))', valores: m.map((x) => x.valor) }]} /></section></>}
    campos={[{ nome: 'ativo_id', rotulo: 'Ativo', tipo: 'selecao', obrigatorio: true, opcoes: ativos.map((a) => [a.id, a.codigo]) }, { nome: 'tipo', rotulo: 'Tipo', tipo: 'selecao', obrigatorio: true, opcoes: T, ajuda: 'Digite o valor que caiu na conta, já com o desconto do imposto.' }, { nome: 'valor', rotulo: 'Valor recebido', tipo: 'valor', obrigatorio: true, meio: true }, { nome: 'data', rotulo: 'Data', tipo: 'data', obrigatorio: true, meio: true }]}
    colunas={[{ nome: 'Ativo', ver: (p) => ativos.find((a) => a.id === p.ativo_id)?.codigo }, { nome: 'Tipo', ver: (p) => T.find((t) => t[0] === p.tipo)?.[1] }, { nome: 'Data', ver: (p) => <span className="numero">{dia(p.data)}</span> }, { nome: 'Valor', num: true, ver: (p) => reais(Number(p.valor)) }]} />;
}
