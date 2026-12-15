-- SabIA: pedidos de exclusão de dados (LGPD, artigo 18).
-- Como rodar: painel do Supabase > SQL Editor > New query > colar tudo > Run.
-- Pode rodar mais de uma vez sem estragar nada (usa "if not exists").
--
-- O pedido só fica registrado aqui. A exclusão em si é feita por uma pessoa
-- do grupo, depois de conferir: apagar direto a partir do e-mail digitado
-- deixaria qualquer um apagar o cadastro de outra pessoa.
--
-- Segurança: RLS ligada e nenhuma política. Ninguém lê nem grava pela chave
-- pública; só o servidor da página (Server Action, chave "service_role").

create extension if not exists pgcrypto;

create table if not exists public.pedidos_exclusao (
  id uuid primary key default gen_random_uuid(),
  criado_em timestamptz not null default now(),
  email text not null,
  origem text not null,              -- de onde a pessoa chegou: privacidade, rodape ou direto
  atendido boolean not null default false,
  atendido_em timestamptz
);
create index if not exists pedidos_exclusao_pendentes_idx
  on public.pedidos_exclusao (atendido, criado_em);

alter table public.pedidos_exclusao enable row level security;
