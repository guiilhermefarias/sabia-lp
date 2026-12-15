# SabIA: landing page de validação e protótipo

Página de pesquisa do SabIA, TCC do MBA em AI Leadership da FIAP. Ela não vende nada: mede o interesse de pessoas, de profissionais experientes e de empresas, e traz o protótipo navegável do Entregável 04.

Este guia foi escrito para quem não é desenvolvedor.

## Como ver a página

- **Versão publicada:** https://sabia-lp-lac.vercel.app
- **Versão em revisão:** cada pull request no GitHub recebe um comentário da Vercel com um link de preview. Abra o link no computador ou no celular. Não é preciso instalar nada.

## Como alterar um texto pelo GitHub

Todo o texto da página fica na pasta `content/`.

| Arquivo | O que tem |
|---|---|
| `content/copy.ts` | o texto das seções |
| `content/pesquisa.ts` | números da nossa pesquisa, com base amostral e data |
| `content/desk-research.ts` | dados de terceiros, com fonte e nível de confiabilidade |
| `content/site.ts` | nome, e-mails de contato e links |
| `content/formularios.ts` | perguntas, opções e mensagens dos três formulários |

Passo a passo:

1. No GitHub, abra o arquivo e clique no lápis (Edit).
2. Altere só o texto entre aspas. Não apague trechos entre chaves, como `{usouIa}`: eles são preenchidos com o número certo.
3. Clique em "Commit changes", escolha "Create a new branch" e dê um nome começando por `copy/`.
4. Abra o pull request. Em alguns minutos a Vercel comenta com o link de preview.
5. Confira o preview e peça a aprovação de alguém do grupo.

Se preferir só pedir a mudança, abra uma issue com o modelo "Ajuste de copy".

Duas regras que não têm exceção:

- Nenhum número entra na página sem estar em `content/pesquisa.ts` ou `content/desk-research.ts`.
- Onde houver `null` com o comentário `PENDENTE`, falta um dado real. Troque pelo valor confirmado, nunca por uma estimativa.

## Formulários e banco de dados

Os três formulários ficam em `/participar/decisao`, `/participar/conselheiro` e `/participar/empresa`. As respostas vão para o Supabase.

Para ligar o banco (uma vez só):

1. No Supabase, abra **SQL Editor**, cole o conteúdo de `supabase/migrations/0001_leads_e_eventos.sql` e clique em **Run**. Isso cria as tabelas.
2. No Supabase, em **Project Settings > API**, copie a **Project URL** e a chave **service_role**.
3. Na Vercel, em **Settings > Environment Variables**, crie `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` e `RATE_LIMIT_SALT` (qualquer texto longo e aleatório). Marque Production e Preview.
4. Faça um novo deploy.

A chave `service_role` dá acesso total ao banco. Ela nunca vai para o GitHub, para o chat ou para um arquivo que não seja `.env.local` (no computador) e as variáveis da Vercel.

Sem essas variáveis, os formulários abrem, mas o envio responde "cadastro temporariamente indisponível".

## Privacidade e pedidos de exclusão

- O aviso de privacidade fica em `/privacidade` e o texto em `content/privacidade.ts`.
- E-mail de contato, prazo de guarda e prazo de resposta ficam em `content/site.ts`. Enquanto estiverem `null`, a página mostra "em definição".
- Pedidos feitos em `/excluir-dados` caem na tabela `pedidos_exclusao` do Supabase (criada por `supabase/migrations/0002_pedidos_exclusao.sql`).

Como atender um pedido:

1. No Supabase, abra **Table Editor > pedidos_exclusao** e veja as linhas com `atendido` = false.
2. Procure o e-mail nas tabelas `leads_demanda`, `leads_mentor` e `leads_empresa` e apague as linhas encontradas.
3. Volte ao pedido, marque `atendido` = true e preencha `atendido_em`.
4. Responda à pessoa por e-mail confirmando, dentro do prazo publicado.

## Como ler o painel e exportar os dados

A rota `/painel` chega na Fase 4. Esta seção será escrita junto com ela.

## Como rodar no computador (opcional)

É preciso ter o Node 20 ou mais novo.

```bash
npm install
```

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

Abra http://localhost:3000.

## Quem procurar

- Código, deploy e banco de dados: Guilherme.
- Regras do projeto, decisões e pendências: arquivo `CLAUDE.md`.
