# Controle de Investimentos

Carteira, preço médio, proventos, metas, rebalanceamento e imposto de renda, a partir das operações registradas.
No ar em https://investimentos.sysresearch.com.br

- Next.js 14, Tailwind, Supabase (o da VPS: https://supabase.estevamsouza.com.br). Banco em `banco/investimentos.sql`, com RLS por usuário.
- Cotações em `app/api/cotacoes` (Yahoo Finance e Coinbase) e índices em `app/api/indices` (Banco Central). As duas exigem sessão.
- Cadastro fechado: contas criadas pelo administrador (`scripts/senha-admin.py`).
- Cálculos e regras do imposto em `lib/calculos.ts`. Testes: `npm test` (Node 22.18 ou mais novo).
- O sistema não recomenda investimentos. Day trade, cripto, exterior e desdobramentos ficam fora da conta do imposto.
- Publicar: Vercel CLI, projeto `controle-investimentos`, a partir de cópia limpa (`git archive`), `--skip-domain` e depois `promote`.

## Marca
"C" em anel partido em duas fatias. Tinta #0F2A22, verde #14694E, ouro #D6A84C. Sora no site, Geist no painel.
