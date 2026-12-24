import { createClient } from '@supabase/supabase-js';
/** Só quem está com a sessão aberta usa as rotas do servidor. */
export async function comConta(req: Request) {
  const t = req.headers.get('authorization')?.replace(/^Bearer /, ''); if (!t) return false;
  const { data } = await createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } }).auth.getUser(t);
  return !!data.user;
}
export async function buscar(u: string, revalidate: number) { const r = await fetch(u, { next: { revalidate }, signal: AbortSignal.timeout(7000), headers: { 'user-agent': 'Mozilla/5.0 (compatible; ControleInvestimentos/2.0)', accept: 'application/json' } }); if (!r.ok) throw new Error(String(r.status)); return r.json(); }
export const serie = async (n: number, qtd: number): Promise<{ data: string; valor: number }[]> => (await buscar(`https://api.bcb.gov.br/dados/serie/bcdata.sgs.${n}/dados/ultimos/${qtd}?formato=json`, 3600)).map((x: any) => ({ data: x.data.split('/').reverse().join('-'), valor: Number(x.valor) }));
