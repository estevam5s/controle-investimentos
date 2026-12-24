'use client';
import { useDados } from '@/componentes/dados';
import { Lista } from '@/componentes/lista';
import { Selo } from '@/componentes/pecas';
import { CLASSES, TEM_COTACAO } from '@/lib/calculos';
import { pct, reais } from '@/lib/formato';
export default function P() {
  const { acomp, cot, atualizando } = useDados();
  const estado = (a: any) => { const p = cot[a.codigo]?.preco; if (!p) return <span className="text-apagado">{atualizando ? 'Buscando' : 'Sem cotação'}</span>; if (a.acima && p >= Number(a.acima)) return <Selo tom="bom">Passou de {reais(Number(a.acima))}</Selo>; if (a.abaixo && p <= Number(a.abaixo)) return <Selo tom="meio">Caiu até {reais(Number(a.abaixo))}</Selo>; return <span className="text-apagado">{[a.abaixo && `abaixo de ${reais(Number(a.abaixo))}`, a.acima && `acima de ${reais(Number(a.acima))}`].filter(Boolean).join(' ou ') || 'Sem limite'}</span>; };
  return <Lista titulo="Acompanhar" sub="Ativos que você ainda não tem ou quer vigiar. O aviso aparece aqui e na visão geral quando você entra." tabela="inv_acompanhar" linhas={acomp} botao="Adicionar" vazio="Nada para acompanhar." inicial={{ classe: 'acao' }} conferir={(v) => { v.codigo = v.codigo.toUpperCase().trim(); if (!/^[A-Z0-9.\-]{2,12}$/.test(v.codigo)) return 'Confira o código, como PETR4.'; }}
    campos={[{ nome: 'codigo', rotulo: 'Código', obrigatorio: true, meio: true }, { nome: 'classe', rotulo: 'Classe', tipo: 'selecao', obrigatorio: true, meio: true, opcoes: CLASSES.filter(([c]) => TEM_COTACAO.includes(c)) }, { nome: 'abaixo', rotulo: 'Avisar se cair até', tipo: 'valor', meio: true }, { nome: 'acima', rotulo: 'Avisar se passar de', tipo: 'valor', meio: true }, { nome: 'obs', rotulo: 'Observação', tipo: 'area' }]}
    colunas={[{ nome: 'Ativo', ver: (a) => <>{a.codigo}{a.obs && <span className="block text-xs font-normal text-apagado">{a.obs}</span>}</> }, { nome: 'Preço', num: true, ver: (a) => (cot[a.codigo] ? reais(cot[a.codigo].preco) : '') }, { nome: 'No dia', num: true, ver: (a) => { const v = cot[a.codigo]?.variacao; return v == null ? '' : <span className={v < 0 ? 'text-ruim' : 'text-bom'}>{pct(v, 2)}</span>; } }, { nome: 'Aviso', ver: estado }]} />;
}
