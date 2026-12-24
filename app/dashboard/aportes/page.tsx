'use client';
import { useDados } from '@/componentes/dados';
import { Lista } from '@/componentes/lista';
import { Numero, Selo } from '@/componentes/pecas';
import { soma } from '@/lib/calculos';
import { dia, hoje, reais } from '@/lib/formato';
export default function P() {
  const { caixa } = useDados(); const h = hoje(), s = (f: (c: any) => boolean) => soma(caixa.filter(f).map((c) => (c.tipo === 'aporte' ? 1 : -1) * Number(c.valor)));
  return <Lista titulo="Aportes e retiradas" sub="O dinheiro que você pôs ou tirou das corretoras. Não muda a carteira: serve para ver o seu ritmo." tabela="inv_caixa" linhas={caixa} botao="Registrar" vazio="Nenhum aporte registrado." inicial={{ tipo: 'aporte', data: h }} conferir={(v) => (v.valor <= 0 ? 'O valor precisa ser maior que zero.' : undefined)}
    antes={<div className="mb-4 grid gap-4 sm:grid-cols-3"><Numero nome="Neste mês" valor={reais(s((c) => c.data.startsWith(h.slice(0, 7))))} /><Numero nome="Neste ano" valor={reais(s((c) => c.data.startsWith(h.slice(0, 4))))} /><Numero nome="Desde o começo" valor={reais(s(() => true))} /></div>}
    campos={[{ nome: 'tipo', rotulo: 'Tipo', tipo: 'selecao', obrigatorio: true, opcoes: [['aporte', 'Aporte'], ['retirada', 'Retirada']] }, { nome: 'valor', rotulo: 'Valor', tipo: 'valor', obrigatorio: true, meio: true }, { nome: 'data', rotulo: 'Data', tipo: 'data', obrigatorio: true, meio: true }, { nome: 'obs', rotulo: 'Observação' }]}
    colunas={[{ nome: 'Data', ver: (c) => <span className="numero">{dia(c.data)}</span> }, { nome: 'Tipo', ver: (c) => <Selo tom={c.tipo === 'aporte' ? 'bom' : 'neutro'}>{c.tipo === 'aporte' ? 'Aporte' : 'Retirada'}</Selo> }, { nome: 'Observação', ver: (c) => c.obs || '' }, { nome: 'Valor', num: true, ver: (c) => reais(Number(c.valor)) }]} />;
}
