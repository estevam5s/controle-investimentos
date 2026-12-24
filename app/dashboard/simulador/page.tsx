'use client';
import { useState } from 'react';
import { Grafico } from '@/componentes/graficos';
import { Numero, Titulo } from '@/componentes/pecas';
import { simular } from '@/lib/calculos';
import { lerValor, reais } from '@/lib/formato';
export default function P() {
  const [v, setV] = useState({ inicial: '10.000,00', mensal: '500,00', taxa: '10', anos: '10' }); const n = (k: keyof typeof v, max: number) => Math.min(max, Math.max(0, lerValor(v[k]) || 0));
  const meses = Math.max(1, Math.round(n('anos', 50) * 12)), s = simular(n('inicial', 1e9), n('mensal', 1e8), n('taxa', 200), meses), f = s.at(-1)!, passo = Math.max(1, Math.ceil(s.length / 60)), pts = s.filter((_, i) => i % passo === 0 || i === s.length - 1);
  return <><Titulo sub="Uma conta de juros compostos com a taxa que você escolher. É uma hipótese, não uma previsão, e não desconta imposto nem inflação.">Simulador</Titulo>
    <div className="cartao mb-4 grid grid-cols-2 gap-4 lg:grid-cols-4">{([['inicial', 'Começa com'], ['mensal', 'Põe por mês'], ['taxa', 'Taxa ao ano, em %'], ['anos', 'Por quantos anos']] as const).map(([k, r]) => <label key={k} className="text-[13px] text-apagado">{r}<input inputMode="decimal" value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} className="campo numero mt-1.5" /></label>)}</div>
    <div className="mb-4 grid gap-4 sm:grid-cols-3"><Numero nome="No fim" valor={reais(f.valor)} /><Numero nome="Você terá posto" valor={reais(f.posto)} /><Numero nome="Juros" valor={reais(f.valor - f.posto)} tom="bom" /></div>
    <section className="cartao"><Grafico titulo="Simulação" altura={300} rotulos={pts.map((p) => (p.mes < 12 ? `${p.mes} m` : `${(p.mes / 12).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} a`))} formato={reais} series={[{ nome: 'Com juros', cor: 'rgb(var(--marca))', valores: pts.map((p) => p.valor) }, { nome: 'Só o que pôs', cor: 'rgb(var(--segunda))', valores: pts.map((p) => p.posto), tracejada: true }]} /></section></>;
}
