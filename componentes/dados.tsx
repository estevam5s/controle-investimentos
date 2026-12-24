'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Carregando, Falha } from '@/componentes/pecas';
import { useSessao } from '@/componentes/sessao';
import { TEM_COTACAO, carteira, type Ativo, type Op, type Provento } from '@/lib/calculos';
import { hoje } from '@/lib/formato';
import { emPortugues, lerTudo, sb } from '@/lib/sb';

type Tudo = { ativos: Ativo[]; ops: Op[]; prov: Provento[]; caixa: { id: string; tipo: string; valor: number; data: string; obs: string | null }[]; metas: { id: string; nome: string; tipo: string; valor: number; prazo: string | null }[]; acomp: { id: string; codigo: string; classe: string; acima: number | null; abaixo: number | null; obs: string | null }[]; carteiras: { id: string; nome: string }[]; hist: { id: string; data: string; valor: number; investido: number }[] };
type Cot = Record<string, { preco: number; variacao: number | null; em: string }>;
type Api = Tudo & { cot: Cot; atualizando: boolean; faltou: string[]; atualizar: () => Promise<void>; gravar: (t: string, v: any, id?: string) => Promise<any>; apagar: (t: string, id: string) => Promise<void> };
const Ctx = createContext<Api>(null as any);
export const useDados = () => useContext(Ctx);
export async function chamar(rota: string, corpo?: any) { const { data } = await sb.auth.getSession(); const r = await fetch(rota, { method: corpo ? 'POST' : 'GET', headers: { authorization: `Bearer ${data.session?.access_token}`, 'content-type': 'application/json' }, body: corpo && JSON.stringify(corpo) }); if (!r.ok) throw new Error(String(r.status)); return r.json(); }

export function Dados({ children }: { children: ReactNode }) {
  const { usuario } = useSessao(); const [t, setT] = useState<Tudo | null>(null); const [erro, setErro] = useState(''); const [cot, setCot] = useState<Cot>({}); const [atualizando, setAt] = useState(false); const [faltou, setFaltou] = useState<string[]>([]); const buscou = useRef('');
  const ler = useCallback(async () => { try { const [ativos, ops, prov, caixa, metas, acomp, carteiras, hist] = await Promise.all([lerTudo('inv_ativos', {}, 'codigo'), lerTudo('inv_operacoes', {}, 'data', true), lerTudo('inv_proventos', {}, 'data', true), lerTudo('inv_caixa', {}, 'data', true), lerTudo('inv_metas'), lerTudo('inv_acompanhar', {}, 'codigo'), lerTudo('inv_carteiras', {}, 'nome'), lerTudo('inv_historico', {}, 'data')]); const n = { ativos, ops, prov, caixa, metas, acomp, carteiras, hist } as any as Tudo; setT(n); setErro(''); return n; } catch (x: any) { setErro(x.message); return null; } }, []);
  // guarda o valor da carteira uma vez por dia: é daí que sai o gráfico de evolução
  const guardar = useCallback(async (n: Tudo) => { const c = carteira(n.ativos, n.ops, n.prov), d = hoje(); if (!c.abertas.length && !n.hist.length) return; const ja = n.hist.find((x) => x.data === d); if (ja && Number(ja.valor) === c.valor && Number(ja.investido) === c.custo) return; const { data } = await sb.from('inv_historico').upsert({ data: d, valor: c.valor, investido: c.custo }, { onConflict: 'user_id,data' }).select(); if (data?.[0]) setT((a) => a && { ...a, hist: [...a.hist.filter((x) => x.data !== d), data[0]] }); }, []);
  const buscar = useCallback(async (n: Tudo) => {
    const itens = [...n.ativos.filter((a) => TEM_COTACAO.includes(a.classe) && !a.preco_manual), ...n.acomp].map((a) => ({ codigo: a.codigo, classe: a.classe })); let novo = n;
    if (itens.length) { setAt(true); try { const { cotacoes } = await chamar('/api/cotacoes', { itens }); setCot(cotacoes); setFaltou(itens.filter((i) => !cotacoes[i.codigo]).map((i) => i.codigo)); const muda = n.ativos.filter((a) => cotacoes[a.codigo] && TEM_COTACAO.includes(a.classe) && !a.preco_manual); await Promise.all(muda.map((a) => sb.from('inv_ativos').update({ preco: cotacoes[a.codigo].preco, preco_em: cotacoes[a.codigo].em }).eq('id', a.id))); novo = { ...n, ativos: n.ativos.map((a) => (muda.includes(a) ? { ...a, preco: cotacoes[a.codigo].preco, preco_em: cotacoes[a.codigo].em } : a)) }; setT(novo); } catch { setFaltou(itens.map((i) => i.codigo)); } setAt(false); }
    await guardar(novo);
  }, [guardar]);
  useEffect(() => { if (usuario && buscou.current !== usuario.id) { buscou.current = usuario.id; ler().then((n) => n && buscar(n)); } }, [usuario, ler, buscar]);
  const api = useMemo(() => ({
    atualizar: async () => { const n = await ler(); if (n) await buscar(n); },
    gravar: async (tab: string, v: any, id?: string) => { const { data, error } = id ? await sb.from(tab).update(v).eq('id', id).select().maybeSingle() : await sb.from(tab).insert(v).select().single(); if (error) throw new Error(emPortugues(error)); const n = await ler(); if (n) { if (['inv_ativos', 'inv_acompanhar'].includes(tab) && !id) await buscar(n); else if (['inv_operacoes', 'inv_ativos'].includes(tab)) await guardar(n); } return data; },
    apagar: async (tab: string, id: string) => { const { error } = await sb.from(tab).delete().eq('id', id); if (error) return setErro(emPortugues(error)); const n = await ler(); if (n && ['inv_operacoes', 'inv_ativos'].includes(tab)) await guardar(n); },
  }), [ler, buscar, guardar]);
  if (erro) return <Falha texto={erro} tentar={() => { setErro(''); ler(); }} />;
  if (!t) return <Carregando />;
  return <Ctx.Provider value={{ ...t, cot, atualizando, faltou, ...api }}>{children}</Ctx.Provider>;
}
