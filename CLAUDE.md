# SabIA: landing page de validação

## O produto

O SabIA é um marketplace curado que conecta quem precisa tomar uma decisão difícil a quem já tomou aquela mesma decisão. O encontro é uma sessão individual de 40 minutos, por vídeo, agendada após curadoria humana. O diferencial é a aderência: a curadoria conecta por problema vivido, não por currículo, e justifica a indicação por escrito.

É o TCC de quatro alunos do MBA em AI Leadership da FIAP (Aline Roldão, Eduardo Galvão, Guilherme Farias e Marcelo Suzuki). Nenhum é desenvolvedor em tempo integral: o código precisa ser simples de ler e de alterar.

## O que esta página é

Um instrumento de pesquisa, não uma página de vendas. O produto não existe, nada é cobrado e não há data de lançamento. A página mede seis hipóteses por três caminhos de conversão independentes:

| Caminho | Formulário | Prioridade |
|---|---|---|
| Empresa (B2B) | pedido de conversa de 20 minutos | a mais alta: o B2B é condição de viabilidade do modelo |
| Demanda (B2C) | decisão enfrentada e faixa de preço | |
| Oferta | profissional experiente que quer aconselhar | |

| # | Hipótese | Critério de aprovação |
|---|---|---|
| H1 | Empresas querem contratar curadoria | 3 ou mais pedindo conversa |
| H2 | Há disposição a pagar na faixa modelada | 40% ou mais marcando R$ 200 ou acima (denominador: todos os cadastros de demanda) |
| H3 | A dor é concreta e descritível | 60% ou mais preenchendo o campo aberto da decisão |
| H4 | Há oferta disposta a aconselhar | 10 ou mais perfis qualificados |
| H5 | A proposta converte | 8% ou mais de visitante único para cadastro |
| H6 | A dor tem urgência | 25% ou mais marcando "tenho uma decisão agora" |

A rota `/painel`, protegida por senha, exibe os seis indicadores.

## Restrições inegociáveis

Não flexibilize por conveniência de design ou de conversão.

1. Zero dado fabricado: nenhum depoimento, avaliação, logo de empresa, foto de conselheiro, contador de inscritos ou número de pesquisa fora de `content/pesquisa.ts`.
2. Nenhuma foto de banco de imagens que sugira ser um conselheiro real. As fotos da página são do Unsplash, de cenas (pessoa decidindo, duas pessoas conversando), sempre com a legenda "Imagem ilustrativa" e nunca com nome, cargo ou formato de perfil. Descrições e origens ficam em `content/imagens.ts`.
3. Nenhuma promessa de data de lançamento.
4. Nenhuma cobrança, campo de pagamento ou dado de cartão.
5. Nenhuma escassez falsa (contagem regressiva, "últimas vagas").
6. Consentimento LGPD explícito: checkbox desmarcado por padrão, com a finalidade escrita, obrigatório para enviar.
7. Direito de exclusão funcionando de verdade.
8. Se uma escolha melhora a conversão mas distorce o sinal, a medição ganha.
9. Todo percentual de pesquisa exibido acompanha base amostral e data.
10. Faixa de preço nunca é apresentada como preço vigente.

## Stack

- Next.js 15 (App Router), TypeScript estrito, Tailwind CSS v4.
- Zod (um schema por formulário, compartilhado entre cliente e servidor) e React Hook Form.
- Supabase Postgres, com RLS ligada. Gravação só por Server Action com a chave de serviço, que nunca chega ao cliente.
- Aviso de lead corporativo por webhook do Google Apps Script, no lugar da Resend. Motivo: não exige conta nova e envia para os quatro do grupo sem domínio próprio. O envio fica isolado em uma função só.
- Vercel (hospedagem e Web Analytics, sem cookie). Fontes por `next/font`, auto-hospedadas.

Não adicione dependência sem necessidade clara.

## Convenções

- Todo texto da página mora em `content/`, tipado. Nenhuma string de copy dentro de JSX.
- Dado que falta é `null` com o comentário `// PENDENTE: confirmar com o grupo`. Em produção o trecho some; em desenvolvimento aparece um aviso visível.
- Server Actions para submissão, não rotas de API.
- Contra bot: honeypot e verificação de tempo de preenchimento. Sem CAPTCHA.
- Rate limit por IP em tabela do Supabase, guardando só o hash do IP.
- `noindex` por padrão; `NEXT_PUBLIC_ALLOW_INDEXING=true` libera.
- Commits pequenos, descritivos, em português.
- Tom da copy: a dor antes da solução, frase curta, verbo concreto. Sem "revolucionar", "transformar", "potencializar", "ecossistema", "disruptivo". Sem trocadilho com IA.
- Acessibilidade: WCAG 2.1 AA, texto de 17px ou mais, contraste 4.5:1, alvos de 44px, teclado completo, `<label>` real, erros em `aria-live`.
- Desempenho: sem biblioteca de animação, sem imagem acima de 150 KB, Lighthouse mobile de 95 ou mais.
- Mobile primeiro, a partir de 360px.
- Design: sóbrio e adulto. Fundo off-white quente, sem fundo escuro de página, gradiente ou vidro fosco. No máximo três cores além dos neutros. Sem ícone genérico de biblioteca.

## Fora de escopo

Autenticação de usuário, agendamento, vídeo, pagamento, chat, área logada, app, perfil de mentor, motor de recomendação, integração com CRM, multi-idioma e modo escuro. Não construa nem sugira.

## Comandos

```bash
npm run dev        # servidor local
npm run lint       # ESLint, com regras de acessibilidade
npm run typecheck  # TypeScript
npm run build      # build de produção
```

## Fases

- [x] Fase 0: projeto, lint, estrutura, este arquivo.
- [x] Fase 1: seções estáticas com a copy em `content/`.
- [ ] Fase 2: Supabase, três formulários, Server Actions, antibot, aviso de lead corporativo.
- [ ] Fase 3: eventos e `/painel`.
- [ ] Fase 4: privacidade, exclusão de dados, auditorias, Open Graph, README final.

## Pendências

- Base amostral da pesquisa (respondentes de demanda e de oferta), em `content/pesquisa.ts`. Sem ela, nenhum percentual aparece em produção.
- E-mail do encarregado de dados e e-mail que recebe os leads corporativos, em `content/site.ts`.
- O exemplo de justificativa em "Como funciona" é ilustrativo e está rotulado como tal. O grupo precisa revisar o texto.
- Links do rodapé para `/privacidade` e `/excluir-dados` entram na Fase 4, junto com as páginas.
- Definição de "perfil qualificado" em H4. Proposta: aceita o repasse e tem 10 anos ou mais de experiência. Aguardando confirmação.
- Projeto no Supabase e variáveis de ambiente (ver `.env.example`).
- Deploy na Vercel e repositório remoto.

## Decisões já tomadas

- Direção visual A: off-white quente, tinta marrom, acento ferrugem (cor do peito do sabiá-laranjeira), Fraunces nos títulos e Source Sans 3 no texto. As cores ficam em `app/globals.css`.
- Os percentuais da pesquisa ficam ocultos em produção enquanto a base amostral for `null`.
- Domínio: subdomínio da Vercel.
- Caminho corporativo: contato manual, sem link de agendamento.
- Divulgação de projeto acadêmico: no rodapé e no aviso de privacidade, não no hero.
- Sem LinkedIn nem site do projeto para linkar.
- "Visitante único" em H5 é um `sessao_id` em `sessionStorage`, contado pela tabela `eventos`. Quem volta em outro dia conta de novo.
- Exclusão de dados: direta por e-mail, com a mesma resposta exista o registro ou não.
