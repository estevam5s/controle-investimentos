import { NextResponse } from 'next/server';
import { acumulado } from '@/lib/calculos';
import { comConta, serie } from '@/lib/protege';
export const preferredRegion = 'gru1'; export const maxDuration = 20;
export async function GET(req: Request) {
  if (!(await comConta(req))) return NextResponse.json({ erro: 'Entre na sua conta.' }, { status: 401 });
  const s = async <T,>(f: () => Promise<T>) => { try { return await f(); } catch { return null; } };
  const [selic, ipca, cdi, dolar] = await Promise.all([s(async () => (await serie(432, 1))[0].valor), s(async () => (await serie(13522, 1))[0].valor), s(async () => { const mes = new Date().toISOString().slice(0, 7); return acumulado((await serie(4391, 13)).filter((x) => !x.data.startsWith(mes)).slice(-12).map((x) => x.valor)); }), s(async () => (await serie(1, 1))[0].valor)]);
  return NextResponse.json({ selic, ipca, cdi, dolar });
}
