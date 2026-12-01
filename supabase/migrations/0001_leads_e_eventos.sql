-- SabIA: tabelas da validação.
-- Como rodar: painel do Supabase > SQL Editor > New query > colar tudo > Run.
-- Pode rodar mais de uma vez sem estragar nada (usa "if not exists").
--
-- Segurança: todas as tabelas têm RLS ligada e nenhuma política. Assim,
-- ninguém lê nem grava pela chave pública. Só o servidor da página, que usa
-- a chave "service_role", consegue gravar e ler.

create extension if not exists pgcrypto;

-- Quem tem uma decisão pela frente.
create table if not exists public.leads_demanda (
  id uuid primary key default gen_random_uuid(),
  criado_em timestamptz not null default now(),
  nome text not null,
  email text not null,
  decisao text,                      -- campo aberto, opcional (H3)
  decisao_agora boolean not null default false,  -- H6
  faixa_preco text not null,         -- H2
  categoria text,
  origem_cta text not null,          -- de qual botão a pessoa veio (H8)
  consentimento boolean not null,
  consentimento_em timestamptz not null,
  sessao_id text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  referrer text
);

-- Quem quer aconselhar.
create table if not exists public.leads_mentor (
  id uuid primary key default gen_random_uuid(),
  criado_em timestamptz not null default now(),
  nome text not null,
  email text not null,
  anos_experiencia text not null,
  areas_vivencia text[] not null default '{}',
  situacao_atual text not null,
  ja_procurado text not null,
  aceita_repasse text not null,      -- H4
  origem_cta text not null,
  consentimento boolean not null,
  consentimento_em timestamptz not null,
  sessao_id text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  referrer text
);

-- Empresas.
create table if not exists public.leads_empresa (
  id uuid primary key default gen_random_uuid(),
  criado_em timestamptz not null default now(),
  nome text not null,
  email text not null,
  empresa text not null,
  cargo text not null,
  porte text not null,
  num_liderancas text not null,
  desafio text,
  quer_conversa boolean not null default false,  -- H1
  origem_cta text not null,
  consentimento boolean not null,
  consentimento_em timestamptz not null,
  sessao_id text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  referrer text
);

-- Eventos de navegação (usada a partir da Fase 4). Sem dado pessoal.
create table if not exists public.eventos (
  id bigint generated always as identity primary key,
  criado_em timestamptz not null default now(),
  nome text not null,
  sessao_id text,
  dados jsonb not null default '{}'::jsonb,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  referrer text
);
create index if not exists eventos_nome_idx on public.eventos (nome, criado_em);
create index if not exists eventos_sessao_idx on public.eventos (sessao_id);

-- Controle de excesso de envios. Guarda só o IP embaralhado, nunca o IP.
create table if not exists public.limites_envio (
  id bigint generated always as identity primary key,
  criado_em timestamptz not null default now(),
  ip_hash text not null
);
create index if not exists limites_envio_idx on public.limites_envio (ip_hash, criado_em);

alter table public.leads_demanda enable row level security;
alter table public.leads_mentor enable row level security;
alter table public.leads_empresa enable row level security;
alter table public.eventos enable row level security;
alter table public.limites_envio enable row level security;
