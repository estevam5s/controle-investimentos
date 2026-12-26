import { createClient } from '@supabase/supabase-js';
// Teto por sessão em cada instância: 40 consultas por minuto bastam para o uso normal.
const uso = new Map<string, { n: number; ate: number }>();
function passou(t: string) { const agora = Date.now(); const u = uso.get(t); if (!u || u.ate < agora) { if (uso.size > 5000) uso.clear(); uso.set(t, { n: 1, ate: agora + 60_000 }); return false; } return ++u.n > 40; }
/** Só quem está com a sessão aberta usa as rotas do servidor. */
export async function comConta(req: Request) {
  const t = req.headers.get('authorization')?.replace(/^Bearer /, ''); if (!t || passou(t)) return false;
  const { data } = await createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } }).auth.getUser(t);
  return !!data.user;
}
export async function buscar(u: string, revalidate: number) { const r = await fetch(u, { next: { revalidate }, signal: AbortSignal.timeout(7000), headers: { 'user-agent': 'Mozilla/5.0 (compatible; ControleInvestimentos/2.0)', accept: 'application/json' } }); if (!r.ok) throw new Error(String(r.status)); return r.json(); }
export const serie = async (n: number, qtd: number): Promise<{ data: string; valor: number }[]> => (await buscar(`https://api.bcb.gov.br/dados/serie/bcdata.sgs.${n}/dados/ultimos/${qtd}?formato=json`, 3600)).map((x: any) => ({ data: x.data.split('/').reverse().join('-'), valor: Number(x.valor) }));
