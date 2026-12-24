'use client';
import { useDados } from '@/componentes/dados';
import { Lista } from '@/componentes/lista';
import { carteira, proventosPorMes, soma } from '@/lib/calculos';
import { dia, hoje, pct, reais, somaMeses } from '@/lib/formato';
export default function P() {
  const { metas, ativos, ops, prov } = useDados(); const h = hoje(), valor = carteira(ativos, ops, prov).valor, renda = soma(proventosPorMes(prov, somaMeses(`${h.slice(0, 7)}-01`, -12), 12).map((m) => m.valor)) / 12;
  const tem = (t: string) => (t === 'patrimonio' ? valor : renda);
  const ritmo = (m: any) => { if (tem(m.tipo) >= Number(m.valor)) return 'Meta alcançada'; if (!m.prazo) return 'Sem prazo'; const n = Math.max(0, (Number(m.prazo.slice(0, 4)) - Number(h.slice(0, 4))) * 12 + Number(m.prazo.slice(5, 7)) - Number(h.slice(5, 7))); return n < 1 ? `Prazo: ${dia(m.prazo)}` : m.tipo === 'patrimonio' ? `${reais((Number(m.valor) - valor) / n)} por mês até ${dia(m.prazo)}, sem contar rendimento` : `Até ${dia(m.prazo)}`; };
  return <Lista titulo="Metas" tabela="inv_metas" linhas={metas} botao="Nova meta" vazio="Nenhuma meta. Defina um valor de carteira ou uma renda mensal em proventos." inicial={{ tipo: 'patrimonio' }} conferir={(v) => (v.valor <= 0 ? 'O valor precisa ser maior que zero.' : undefined)}
    campos={[{ nome: 'nome', rotulo: 'Nome', obrigatorio: true }, { nome: 'tipo', rotulo: 'O que medir', tipo: 'selecao', obrigatorio: true, opcoes: [['patrimonio', 'Valor da carteira'], ['proventos_mes', 'Proventos por mês (média de 12 meses)']] }, { nome: 'valor', rotulo: 'Quanto', tipo: 'valor', obrigatorio: true, meio: true }, { nome: 'prazo', rotulo: 'Até quando', tipo: 'data', meio: true }]}
    colunas={[{ nome: 'Meta', ver: (m) => <>{m.nome}<span className="block text-xs font-normal text-apagado">{ritmo(m)}</span></> }, { nome: 'Progresso', ver: (m) => { const p = (tem(m.tipo) / Number(m.valor)) * 100; return <span className="flex min-w-[170px] items-center gap-3"><span className="h-2 flex-1 overflow-hidden rounded-full bg-suave"><span className="block h-full bg-marca" style={{ width: `${Math.min(100, p)}%` }} /></span><span className="numero text-xs">{pct(p, 0)}</span></span>; } }, { nome: 'Hoje', num: true, ver: (m) => reais(tem(m.tipo)) }, { nome: 'Meta de', num: true, ver: (m) => reais(Number(m.valor)) }]} />;
}
