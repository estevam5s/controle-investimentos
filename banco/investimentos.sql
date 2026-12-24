-- Controle de Investimentos: tabelas no Supabase da VPS. Pode rodar de novo sem perder dados.
create table if not exists public.inv_carteiras (id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade, nome text not null, criado_em timestamptz not null default now());
create table if not exists public.inv_ativos (id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade, codigo text not null, nome text, classe text not null check (classe in ('acao','fii','etf','renda_fixa','fundo','previdencia','cripto','exterior')), setor text, preco numeric(20,8), preco_em timestamptz, preco_manual boolean not null default false, alvo numeric(5,2) check (alvo between 0 and 100), vencimento date, criado_em timestamptz not null default now(), unique (user_id, codigo));
create table if not exists public.inv_operacoes (id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade, ativo_id uuid not null references public.inv_ativos on delete cascade, carteira_id uuid references public.inv_carteiras on delete set null, tipo text not null check (tipo in ('compra','venda')), quantidade numeric(24,8) not null check (quantidade > 0), preco numeric(20,8) not null check (preco >= 0), custos numeric(14,2) not null default 0 check (custos >= 0), data date not null, corretora text, criado_em timestamptz not null default now());
create table if not exists public.inv_proventos (id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade, ativo_id uuid not null references public.inv_ativos on delete cascade, tipo text not null check (tipo in ('dividendo','jcp','rendimento','juros','amortizacao')), valor numeric(14,2) not null check (valor > 0), data date not null, criado_em timestamptz not null default now());
create table if not exists public.inv_caixa (id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade, tipo text not null check (tipo in ('aporte','retirada')), valor numeric(14,2) not null check (valor > 0), data date not null, obs text, criado_em timestamptz not null default now());
create table if not exists public.inv_metas (id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade, nome text not null, tipo text not null default 'patrimonio' check (tipo in ('patrimonio','proventos_mes')), valor numeric(14,2) not null check (valor > 0), prazo date, criado_em timestamptz not null default now());
create table if not exists public.inv_acompanhar (id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade, codigo text not null, classe text not null default 'acao', acima numeric(20,8), abaixo numeric(20,8), obs text, criado_em timestamptz not null default now(), unique (user_id, codigo));
create table if not exists public.inv_historico (id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade, data date not null, valor numeric(16,2) not null, investido numeric(16,2) not null, criado_em timestamptz not null default now(), unique (user_id, data));
create index if not exists inv_op_ativo on public.inv_operacoes (user_id, data);
create index if not exists inv_prov on public.inv_proventos (user_id, data);

do $$ declare t text; begin
  foreach t in array array['inv_carteiras','inv_ativos','inv_operacoes','inv_proventos','inv_caixa','inv_metas','inv_acompanhar','inv_historico'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists dono on public.%I', t);
    if t in ('inv_operacoes','inv_proventos') then
      execute format('create policy dono on public.%I for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()) and exists (select 1 from public.inv_ativos a where a.id = ativo_id and a.user_id = (select auth.uid())))', t);
    else
      execute format('create policy dono on public.%I for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()))', t);
    end if;
    execute format('revoke all on public.%I from anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;
notify pgrst, 'reload schema';
