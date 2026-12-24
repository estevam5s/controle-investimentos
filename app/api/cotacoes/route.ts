import { NextResponse } from 'next/server';
import { buscar, comConta, serie } from '@/lib/protege';
export const preferredRegion = 'gru1'; export const maxDuration = 20;
const SO_BR = ['acao', 'fii', 'etf'];
export async function POST(req: Request) {
  if (!(await comConta(req))) return NextResponse.json({ erro: 'Entre na sua conta.' }, { status: 401 });
  const c = await req.json().catch(() => null); const itens: { codigo: string; classe: string }[] = Array.isArray(c?.itens) ? c.itens.slice(0, 80).filter((i: any) => typeof i?.codigo === 'string' && /^[A-Z0-9.\-]{2,12}$/.test(i.codigo)) : [];
  let dolar: Promise<number> | null = null; const usd = () => (dolar ||= serie(1, 1).then((s) => s[0].valor));
  const r: Record<string, { preco: number; variacao: number | null; em: string }> = {};
  await Promise.all(itens.map(async ({ codigo, classe }) => {
    try {
      if (classe === 'cripto') { const d = await buscar(`https://api.coinbase.com/v2/prices/${codigo}-BRL/spot`, 300); const p = Number(d?.data?.amount); if (p > 0) r[codigo] = { preco: p, variacao: null, em: new Date().toISOString() }; return; }
      if (classe !== 'exterior' && !SO_BR.includes(classe)) return;
      const m = (await buscar(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(classe === 'exterior' ? codigo : `${codigo}.SA`)}?range=1d&interval=1d`, 300))?.chart?.result?.[0]?.meta;
      const p = Number(m?.regularMarketPrice); if (!(p > 0)) return; const k = m.currency === 'BRL' ? 1 : m.currency === 'USD' ? await usd() : 0; if (!k) return;
      const a = Number(m.chartPreviousClose); r[codigo] = { preco: p * k, variacao: a > 0 ? (p / a - 1) * 100 : null, em: new Date((m.regularMarketTime || Date.now() / 1000) * 1000).toISOString() };
    } catch { /* sem cotação agora: a tela mantém o último preço e avisa */ }
  }));
  return NextResponse.json({ cotacoes: r });
}
