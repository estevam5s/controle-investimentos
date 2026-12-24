/** "C" de Controle: um anel partido em duas fatias, como a divisão de uma carteira. */
export function Simbolo({ className = 'h-7 w-7', cor = 'currentColor' }: { className?: string; cor?: string }) {
  return <svg viewBox="0 0 64 64" className={className} fill="none" strokeWidth="13" aria-hidden><path d="M49.7 14.3A25 25 0 1 0 32 57" stroke={cor} /><path d="M39 56a25 25 0 0 0 13.500-9.200" stroke="#D6A84C" /></svg>;
}
export function Marca({ claro, escuro }: { claro?: boolean; escuro?: boolean }) {
  return <span className={`inline-flex items-center gap-2.5 whitespace-nowrap font-site text-[16px] font-semibold leading-[1.1] tracking-tight ${escuro ? 'text-white' : claro ? 'text-[#0F2A22]' : 'text-texto'}`}><span className={escuro ? 'text-white' : claro ? 'text-[#14694E]' : 'text-marca'}><Simbolo /></span><span>Controle de<br />Investimentos</span></span>;
}
