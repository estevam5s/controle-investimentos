'use client';
import { Plus } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { useDados } from '@/componentes/dados';
import { Apagar, Formulario, Janela, Tabela, Titulo, type Campo, type Coluna } from '@/componentes/pecas';
/** Tela simples de cadastro: lista, criar, editar e excluir. */
export function Lista<T extends { id: string }>({ titulo, sub, tabela, linhas, colunas, campos, inicial, vazio, botao, antes, conferir }: { titulo: string; sub?: string; tabela: string; linhas: T[]; colunas: Coluna<T>[]; campos: Campo[]; inicial?: any; vazio: string; botao: string; antes?: ReactNode; conferir?: (v: any) => string | void }) {
  const { gravar, apagar } = useDados(); const [form, setForm] = useState<T | 'novo' | null>(null);
  return <><Titulo sub={sub} acao={<button className="bt bt-1" onClick={() => setForm('novo')}><Plus className="h-4 w-4" />{botao}</button>}>{titulo}</Titulo>{antes}<Tabela linhas={linhas} vazio={vazio} colunas={colunas} acoes={(l) => <><button className="bt bt-3" onClick={() => setForm(l)}>Editar</button><Apagar fazer={() => apagar(tabela, l.id)} /></>} />
    {form && <Janela titulo={form === 'novo' ? botao : 'Editar'} fechar={() => setForm(null)}><Formulario campos={campos} inicial={form === 'novo' ? inicial : form} enviar={async (v) => { const e = conferir?.(v); if (e) return e; await gravar(tabela, v, form === 'novo' ? undefined : form.id); setForm(null); }} /></Janela>}</>;
}
