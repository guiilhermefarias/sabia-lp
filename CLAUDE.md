# SabIA: landing page de validação e protótipo (briefing v2)

Este arquivo resume o briefing v2 do grupo. Ele substitui a versão 1, cujo design, copy e imagens foram descartados (ficam só no histórico do git).

## O produto

O SabIA é um marketplace curado que conecta quem precisa tomar uma decisão difícil a quem já tomou aquela mesma decisão. O encontro é uma sessão individual de 40 minutos, por vídeo, agendada após curadoria humana.

- Tese: a IA organiza informação, mas não carrega consequência vivida.
- Diferencial: aderência. A curadoria conecta por problema vivido, não por currículo, e justifica a indicação por escrito.
- Modelo: B2C por comissão (take rate de 20% a 27%, sessão de R$ 249 a R$ 299, tier Super Líder de R$ 599 a R$ 699) e B2B por fee mensal de curadoria. O B2B responde por 58,7% da receita do Ano 3 e é condição de viabilidade: o caminho corporativo é a prioridade da página.

É o TCC de quatro alunos do MBA em AI Leadership da FIAP: Aline Roldão, Eduardo Galvão, Guilherme Farias e Marcelo Suzuki. Nenhum é desenvolvedor em tempo integral, e três deles só revisam pelo navegador. O código precisa ser simples de ler e de alterar.

## Duas finalidades, ambas obrigatórias

1. **Validar demanda.** A página não vende nada e não promete data. Mede, nesta prioridade: interesse de empresas, preço sinalizado, tipos de decisão, e aceite de profissionais experientes com repasse de 73% a 80%.
2. **Ser o protótipo do Entregável 04 do MBA.** O protótipo navegável de nove telas é item avaliado, não enfeite. A rota `/aprendizados` apresenta os aprendizados da validação.

## Hipóteses

| # | Hipótese | Medição | Critério |
|---|---|---|---|
| H1 | Empresas querem contratar curadoria | Formulário B2B com pedido de conversa de 20 minutos | 3 ou mais pedindo conversa |
| H2 | Há disposição a pagar na faixa modelada | Faixa de preço no formulário de demanda | 40% ou mais em R$ 200 ou acima |
| H3 | A dor é concreta e descritível | Campo aberto da decisão | 60% ou mais preenchendo |
| H4 | Há oferta nas condições do modelo | Formulário de conselheiro com aceite de repasse | 10 ou mais perfis qualificados |
| H5 | A proposta converte | Visitante único para cadastro | 8% ou mais |
| H6 | A dor tem urgência | Checkbox "tenho uma decisão agora" | 25% ou mais dos cadastros de demanda |
| H7 | O conceito é compreendido | Conclusão do protótipo | 35% ou mais de quem inicia chega à última tela |
| H8 | O protótipo converte melhor que o texto | Cadastro vindo do CTA pós-protótipo contra os demais | Taxa do CTA pós-protótipo acima da média |

`/painel` (protegido por senha) calcula H1 a H8 com absolutos e percentuais e exporta CSV. Ele alimenta `/aprendizados`.

## Restrições inegociáveis

1. Zero dado fabricado: nenhum depoimento, avaliação, logo de cliente, contador de inscritos ou percentual fora de `content/pesquisa.ts` e `content/desk-research.ts`.
2. Nenhuma pessoa real retratada como conselheiro da plataforma (ver "Imagens").
3. Nenhuma promessa de data de lançamento.
4. Nenhuma cobrança ou campo de pagamento.
5. Nenhuma escassez falsa.
6. Consentimento LGPD explícito: checkbox desmarcado, finalidade declarada, obrigatório para enviar.
7. Direito de exclusão funcionando de verdade.
8. Se uma escolha melhora a conversão mas distorce o sinal de pesquisa, a medição ganha.

## Dados: o que pode ir ao ar

Só duas origens são permitidas. Se faltar um dado, pergunte ao grupo: não busque na internet e não estime.

- **Pesquisa própria** (`content/pesquisa.ts`): campo de 12 a 23 de agosto de 2026, bases de 24 (demanda), 19 (quem avaliou a IA) e 48 (oferta). Bases confirmadas pelo grupo. Todo percentual exibido mostra base e data de forma visível.
- **Desk research do grupo** (`content/desk-research.ts`): cada evidência tem nível de 1 a 5. Níveis 4 e 5 nunca aparecem como número grande isolado: entram com a origem no próprio bloco ou dentro de frase no corpo do texto.
- O dado G1 (Kirk e Givi, 2025) é o mais importante. Aparece com destaque e sempre com a ressalva metodológica.
- O dado C7 (IBGE) não vai para a página: é requisito de produto. A interface precisa ser radicalmente simples.

Nenhum número é escrito à mão em seção ou em `content/copy.ts`: a copy usa trechos entre chaves, preenchidos pelo código, e o crédito vem acoplado por `<FonteDado />`.

## Os cinco blocos de big numbers

Não se repetem e não misturam dado próprio com dado de terceiro. A copy está em `content/copy.ts`.

| Bloco | Onde | Conteúdo | Crédito |
|---|---|---|---|
| 1, a lacuna | Logo abaixo do hero | 66,7% e 33,3% em contraste, com frase de ligação. O mais importante da página | Pesquisa própria, 24 respondentes |
| 2, a insatisfação | Seção do problema | 73,7%, com a abertura (63,2% e 10,5%) em corpo normal | Pesquisa própria, 19 respondentes |
| 3, a evidência | "Por que uma pessoa, e não a IA" | Declaração grande em formato de citação, não estatística. Ressalva obrigatória. Contexto de mercado em corpo de texto | Kirk e Givi, 2025 |
| 4, o valor da mentoria | Antes da seção corporativa | 84% e 69%, com a origem dentro do bloco. Reforço e ressalva em corpo de texto | HBR 2015, via Mentorink (nível 5) |
| 5, a oferta | "Quem aconselha" | 87,5%, 52,1% e a frase "Nenhum respondeu que não teria interesse" | Pesquisa própria, 48 respondentes |

Como desenhar: número em 72px ou mais no desktop e 48px ou mais no mobile; frase explicativa abaixo, nunca dentro do número; crédito legível (13px ou mais, contraste 4.5:1); sem pizza, barra ou contador animado; no máximo três números por bloco. Componentes `<BigNumber />` e `<FonteDado />`.

## Ordem da página

Hero, bloco 1, o problema (com bloco 2), por que uma pessoa e não a IA (bloco 3), como funciona, protótipo, o que é e o que não é, confidencialidade, quem aconselha (bloco 5), preço, bloco 4, para empresas, três caminhos (corporativo em destaque), FAQ, rodapé.

O rodapé traz aviso de privacidade, e-mail do encarregado, link para `/aprendizados` e a divulgação de projeto acadêmico (que fica só no rodapé e no aviso de privacidade).

## Imagens

Fotografia humana em papel editorial e contextual é permitida. Identidade fabricada é proibida.

- Permitido: pessoa real ilustrando o contexto de uma decisão; duas pessoas em conversa, sem legenda de identidade; retrato dentro do protótipo com selo visível de exemplo ilustrativo.
- Proibido: nome, cargo ou depoimento inventados sobre uma foto; retrato no protótipo sem o selo; clichês corporativos (aperto de mão, equipe aplaudindo, terno apontando para gráfico).
- Seleção: fenótipo e contexto brasileiros, diversidade racial real, maioria entre 40 e 65 anos, expressão de escuta e concentração, luz natural, enquadramento próximo, sem sorriso largo para a câmera.
- Onde: hero (retrato único, 45 a 60 anos, olhar pensativo fora da câmera); problema (opcional, uma só, discreta); como funciona (duas pessoas em conversa por vídeo); protótipo (retratos com selo); seção corporativa (pessoa sozinha em ambiente de trabalho). Rodapé e demais seções sem imagem. Total de cinco a sete na página, mais os retratos do protótipo.
- Técnica: Unsplash ou Pexels; arquivos em `public/img/`, sem hotlink; origem, autor e licença em `content/imagens.ts`; `next/image` com `sizes`; até 150 KB cada; hero com `priority`, demais com carregamento adiado; `alt` descritivo; um filtro CSS leve para unificar temperatura e contraste.

## O protótipo navegável

Componente `<Prototipo />`, entre "como funciona" e "o que é e o que não é". Simulação clicável dentro de um mockup de dispositivo, com avançar, voltar, reiniciar e indicador de progresso. Sem autoplay.

- Alternador no topo: "Pelo lado de quem decide" (padrão) e "Pelo lado de quem aconselha".
- Selo permanente: "Demonstração. Perfis e conteúdos são exemplos ilustrativos."

Jornada de quem decide, seis telas:

1. **Descrever a decisão.** Textarea já preenchida com exemplo editável ("Recebi uma proposta para sair de uma multinacional onde estou há 11 anos e virar sócio minoritário de uma empresa de 30 pessoas. Ganho menos nos primeiros dois anos e assumo risco. Tenho duas semanas para responder."), mais categoria e urgência.
2. **A curadoria trabalhando.** Passos em linguagem humana (lendo sua descrição; procurando quem viveu transição de executivo para sócio minoritário; verificando disponibilidade nos próximos dias; preparando a justificativa). De 3 a 4 segundos, com opção de pular. Sem barra de progresso genérica.
3. **As duas indicações.** O coração do protótipo. Dois cartões com retrato, nome fictício marcado como tal, uma linha de trajetória e, com o maior destaque, o bloco "Por que indicamos": duas a três frases ligando a trajetória ao que foi escrito na tela 1. Precisa parecer escrito por uma pessoa.
4. **Agendar.** Grade simples de horários, preço com rótulo "valor em estudo", botão de confirmar.
5. **A sessão.** Mock de sala de vídeo com cronômetro de 40 minutos, aviso de confidencialidade sempre visível, anotações privadas e roteiro de abertura com três perguntas.
6. **Depois.** Avaliação de aderência (não de satisfação), resumo que pode ser salvo e opção de nova sessão.

Depois da tela 6 vem o CTA para o formulário de demanda: é o ponto de maior intenção da página.

Jornada de quem aconselha, três telas:

- **M1, convite recebido.** Contexto do caso sem identificar o mentorado e a justificativa da escolha. Mostra que não é trabalho de prospecção.
- **M2, aceitar ou recusar.** Agenda e repasse de 73% a 80% à mostra.
- **M3, depois da sessão.** Avaliação recebida, nível e selo, repasse creditado.

Requisitos: client component com `useReducer` como máquina de estados (`components/prototipo/machine.ts`); sem biblioteca de animação ou de passo a passo; setas para navegar e Escape para sair; respeita `prefers-reduced-motion`; funciona em 360px (no mobile o mockup vira tela cheia do componente); conteúdo em `content/prototipo.ts`; nenhuma chamada de rede; carregamento adiado, sem bloquear o LCP.

Eventos: `prototipo_inicio { perspectiva }`, `prototipo_passo { perspectiva, passo }`, `prototipo_abandono { perspectiva, ultimo_passo }`, `prototipo_conclusao { perspectiva }`, `prototipo_troca_lado { de, para }`, `prototipo_cta_click`.

## Formulários e dados

Três caminhos independentes, com um schema Zod por formulário.

- **Demanda** (até oito campos visíveis; nome, e-mail, faixa de preço e consentimento obrigatórios): decisão enfrentada (campo aberto, opcional, o mais valioso da página), "tenho essa decisão agora", faixa de preço (até R$ 99, R$ 100 a 199, R$ 200 a 299, R$ 300 a 499, acima de R$ 500, não pagaria) e categoria (carreira, negócio próprio, sociedade, transição de área, gestão de pessoas, vida pessoal com reflexo profissional, outra).
- **Oferta:** anos de experiência, áreas de vivência, situação atual, "pessoas mais novas já te procuram?" e aceite de repasse de 73% a 80% (fica na página mesmo reduzindo conversão).
- **Empresa** (tratamento mais sóbrio): nome, e-mail corporativo, empresa, cargo, porte, número de lideranças, desafio (aberto) e "quer uma conversa de 20 minutos?", que decide H1 e dispara o aviso ao grupo.

Tabelas: `leads_demanda`, `leads_mentor`, `leads_empresa` e `eventos`. Todas as de leads têm `origem_cta` (inclui `prototipo`), consentimento com data, UTMs e referrer. RLS ligada; gravação só por Server Action com a chave de serviço no servidor.

Eventos da página: `page_view`, `section_view { secao }`, `cta_click { origem, caminho }`, `form_start`, `form_field_blur`, `form_error`, `form_submit`, `form_success`, `scroll_depth { 25|50|75|100 }`, `faq_open { pergunta }`. Todos com `sessao_id` e UTMs.

## A rota `/aprendizados`

Pública desde o início, linkada no rodapé. Quatro blocos: o que testamos (as oito hipóteses e critérios, estático); o que os dados disseram (números reais do banco em tempo de requisição, com data da última atualização, volume de tráfego e status aprovada, reprovada ou sem dados suficientes); o que mudamos por causa disso (editável em `content/`); o que ainda não sabemos (editável; precisa dizer que a landing page não valida frequência de recompra). Legível projetada, imprimível em PDF, sem login. Mostra só agregados, nunca dado pessoal.

## Stack

- Next.js 15 (App Router), TypeScript estrito, Tailwind CSS v4.
- Zod e React Hook Form.
- Supabase Postgres.
- Aviso de lead corporativo por webhook do Google Apps Script, no lugar da Resend que o briefing cita. Decisão do grupo: não exige conta nova e envia para os quatro sem domínio próprio. O envio fica isolado em uma função.
- Vercel Web Analytics (sem cookie) e Vercel conectada ao GitHub, com preview por pull request.
- `next/font` e `next/image`.

Não adicione dependência sem necessidade clara, e justifique qualquer adição.

## Convenções

- Todo texto em `content/`, tipado. Nenhuma string de copy dentro de JSX.
- Dado que falta é `null` com `// PENDENTE: confirmar com o grupo`. Em produção o trecho some; em desenvolvimento aparece um aviso visível.
- Server Actions para submissão, não rotas de API.
- Antibot: honeypot e tempo de preenchimento. Sem CAPTCHA.
- Rate limit por IP na Server Action, guardando só o hash do IP.
- `noindex` por padrão; `NEXT_PUBLIC_ALLOW_INDEXING=true` libera.
- Commits pequenos, descritivos, em português.
- Tom: a dor antes da solução, frase curta, verbo concreto, honestidade sobre o estágio, objeção respondida no corpo da página, exemplo concreto em vez de adjetivo. Sem "revolucionar", "transformar", "potencializar", "ecossistema", "disruptivo". Sem trocadilho com IA.
- Acessibilidade: WCAG 2.1 AA, texto de 17px ou mais, contraste 4.5:1, alvos de 44px, teclado completo (incluindo o protótipo), `<label>` real, erros em `aria-live`, foco visível.
- Desempenho: LCP abaixo de 2,0s em 4G simulado, sem biblioteca de animação, Lighthouse mobile de 95 ou mais (o CI falha abaixo de 90).
- Mobile primeiro, a partir de 360px.
- Design: adulto, confiável, com cara de produto de tecnologia real (decisão do Guilherme em 30/11/2026, no lugar do "sóbrio de escritório" do briefing). Fundo off-white quente, cartões brancos arredondados, sem fundo escuro de página, gradiente ou vidro fosco. Pouco texto: prefira cartões curtos, fotos e o carrossel lateral a parágrafos. No máximo três cores além dos neutros. Ícones próprios em `components/ui/Icone.tsx`, sem biblioteca. Marca: o sabiá, em símbolo simples e discreto.

## GitHub

- Repositório privado: `git@github.com:guiilhermefarias/sabia-lp.git`.
- `main` protegida: pull request e CI verde obrigatórios. Branches `feat/`, `fix/` e `copy/` (esta para mudanças só de texto).
- CI em pull request: tipos, lint com `jsx-a11y`, build e Lighthouse CI mobile.
- Templates de issue: `ajuste-de-copy` e `bug`.
- Nada de `.env` no repositório. Se uma chave aparecer no histórico, rotacione e avise o grupo.

## Fora de escopo

Autenticação de usuário, agendamento real, vídeo real, pagamento, chat, área logada, app nativo, perfil público de mentor, motor de recomendação, integração com CRM, multi-idioma e modo escuro. Não construa nem sugira.

## Comandos

```bash
npm run dev        # servidor local
npm run typecheck  # TypeScript
npm run lint       # ESLint, com regras de acessibilidade
npm run build      # build de produção
```

## Fases

- [x] Fase 0: repositório, Vercel conectada, CI, estrutura, este arquivo. Falta só ligar a proteção da `main` nas configurações do GitHub.
- [x] Fase 1: seções estáticas, big numbers com crédito, imagens registradas.
- [x] Fase 2: protótipo navegável de nove telas.
- [ ] Fase 3: Supabase, três formulários, Server Actions, antibot, aviso de lead corporativo.
- [ ] Fase 4: eventos e `/painel` com H1 a H8 e CSV.
- [ ] Fase 5: `/aprendizados`, privacidade, exclusão de dados, auditorias, Open Graph, README final.

## Decisões já tomadas

- LGPD (14/12/2026): `/privacidade` (texto em `content/privacidade.ts`; tabelas de campos geradas a partir dos esquemas Zod) e `/excluir-dados` (texto em `content/exclusao.ts`; grava em `pedidos_exclusao`, migração `0002`). O pedido nunca apaga nada sozinho: uma pessoa do grupo confere e exclui à mão, e marca `atendido`. A arquitetura não mudou: formulário grava no banco, sem serviço de e-mail. Constantes em `site.privacidade` (`content/site.ts`); `null` = pendente do grupo (e-mail de contato, prazo de guarda, prazo de resposta). Não inventar esses valores. Antirrobô compartilhado em `lib/antirrobo.ts`; o código embaralhado do IP é apagado após 24 h. Sem banner de cookies: a página não usa cookies, só `sessionStorage` para o identificador anônimo da visita.
- Formulários (Fase 3, código pronto em 30/11/2026; falta ligar o banco): rotas `/participar/[caminho]` e `/obrigado/[caminho]` (decisao, conselheiro, empresa). Perguntas em `content/formularios.ts`, regras Zod em `lib/esquemas.ts` (usadas no navegador e no servidor), gravação em `app/participar/acoes.ts` (Server Action), componente genérico em `components/formulario/Formulario.tsx`. Não usamos react-hook-form: o formulário é simples e o Zod já cobre a validação. Antibot: campo-armadilha `site`, tempo mínimo de 3 s e limite de 5 envios por hora por IP embaralhado. O aviso de empresa não leva nome nem e-mail. Cada botão da página passa `?origem=` (hero, nav, preco, para-empresas, caminhos, prototipo). Não mesclar na `main` antes de as variáveis do Supabase estarem na Vercel.
- Preço (decisão do Guilherme em 30/11/2026, no lugar da regra do briefing de nunca mostrar a faixa como preço): a seção "Quanto custa" mostra planos e valores de forma objetiva, como produto real, para medir se o preço é aceito. Valores em `content/planos.ts`; só entram os confirmados pelo grupo (sessão de R$ 249 a R$ 299). Alta liderança aparece como "Acima de" o teto e empresas como "Sob consulta", porque não há valor definido. Nada é cobrado, a nota "O cadastro não gera cobrança" e o selo do hero ficam. Não escreva alegações de uso que não existem ("mais vendido", "mais procurado").
- Layout no desktop: não deixar título sozinho com metade da tela vazia. Use `aoLado` do `Secao` (cartão ou gráfico ao lado do título) ou `centralizado`. Carrossel mostra um slide largo por vez (foto de um lado, texto do outro), com contador.
- Fontes de pesquisa em destaque: o estudo G1 aparece em painel próprio com selo "Estudo revisado por pares"; `FonteDado` leva ícone. As ressalvas continuam obrigatórias.
- Selo "Projeto em validação. Nada está à venda." saiu do hero por decisão do Guilherme (30/11/2026) e foi para o rodapé (`copy.rodape.aviso`). O vínculo acadêmico continua no rodapé e a nota "O cadastro não gera cobrança" continua na seção de preço. Não remover esses três.
- Marca: o sabiá (`components/ui/Simbolo.tsx`, variante "claro" sobre o verde) aparece com destaque na barra do topo e se repete ao longo da página: cartão sobre a foto do hero, bloco 1, "O SabIA é", "Três formas de participar", rodapé e favicon (`app/icon.svg`).
- Confiança: três garantias no hero e cartão de garantia abaixo dos planos ("Sem aderência, você não paga"). Só entram garantias que estão no briefing.
- Protótipo (Fase 2): `components/prototipo/` (máquina em `machine.ts`, moldura em `Prototipo.tsx`, telas em `TelasDecide.tsx` e `TelasAconselha.tsx`), conteúdo em `content/prototipo.ts`. Na tela de agendar o valor aparece como na seção de preço, sem o rótulo "valor em estudo" do briefing (mesma decisão do Guilherme). Os eventos são anunciados por `lib/eventos.ts` como `sabia:evento` no navegador; a gravação entra na Fase 4. Nível e selo do conselheiro na tela M3 são ilustrativos: o grupo ainda não definiu os níveis.
- Cenários do protótipo: a primeira tela reconhece a categoria por palavras-chave (`components/prototipo/categoria.ts`) e as telas seguintes mostram o cenário daquela categoria (`prototipo.cenarios`): etapa da curadoria, duas indicações, roteiro e resumo. São seis conselheiros fictícios (`prototipo.conselheiros`), cada um em dois cenários. Tema não reconhecido cai no cenário de sociedade, com aviso. Tudo sem rede e sem IA. Ideia para o futuro (Guilherme, 30/11/2026): gerar as indicações com IA de verdade; hoje está fora por custo, pela regra de não haver chamada de rede no protótipo e por criar perfis sem revisão do grupo.
- Vitrine de conselheiros (`components/sections/VitrineConselheiros.tsx`, logo abaixo do bloco 1): mostra os seis perfis fictícios do protótipo. Só é aceitável porque cada cartão leva o selo "Exemplo ilustrativo" e "(nome fictício)", e o texto diz que são perfis de exemplo. Nunca chamar de "nossos conselheiros" nem tirar os selos. Se o grupo conseguir autorização de conselheiros reais, trocar pelos reais.
- Prazo: o Entregável 04 (protótipo, aprendizados da validação e pitch deck) vence em 18/12/2026. O pitch deck é feito à parte. Prioridade é funcionar, não perfeição.
- Garantia (rascunho, 30/11/2026, a partir de uma dúvida do Marcelo): é de aderência, não de resultado. Aderência = o conselheiro viveu situação equivalente à descrita. O cliente avisa, a curadoria compara com a justificativa escrita da indicação e decide. Ainda sem definição do grupo: prazo para pedir, quem absorve o reembolso (SabIA ou conselheiro) e limite para abuso. Não escrever prazos nem percentuais na página antes disso.
- Direção visual atual: off-white neutro, verde-petróleo como cor principal e âmbar como acento, Plus Jakarta Sans em tudo (títulos em extrabold), cantos arredondados (`rounded-3xl` nos cartões e fotos, `rounded-full` nos botões), barra de navegação fixa no topo e "Como funciona" em carrossel com rolagem lateral (`components/ui/Carrossel.tsx`, só CSS scroll-snap). Cores em `app/globals.css`. O âmbar não tem contraste para texto sobre fundo claro: use só em detalhes e, como texto, apenas sobre o verde-petróleo.
- O verde-petróleo aparece como fundo só no caminho corporativo (seção "para empresas" e cartão), como destaque próprio. O resto da página é claro.
- Domínio: subdomínio da Vercel.
- Caminho corporativo: contato manual, sem link de agendamento.
- Fotografia de banco de imagens aprovada, nos termos da seção "Imagens".
- Divulgação de projeto acadêmico: rodapé e aviso de privacidade.
- `/aprendizados` pública desde o início.
- São cinco blocos de big numbers (o briefing anuncia quatro e descreve cinco).
- A seção "para empresas" é precedida pelo bloco 4.
- O texto do 87,5% segue a redação da pesquisa ("procurados para dar conselho nos últimos 12 meses"), não "por colegas mais novos".
- "Visitante único" em H5 é um `sessao_id` em `sessionStorage`, contado pela tabela `eventos`.
- Exclusão de dados: direta por e-mail, com a mesma resposta exista o registro ou não.

## Pendências

- Liberar os previews da Vercel para o grupo: desligar "Vercel Authentication" em Settings > Deployment Protection (configuração da conta do Guilherme).
- Links do rodapé para `/privacidade`, `/excluir-dados` e `/aprendizados` entram na Fase 5, junto com as páginas.
- O CTA "Ver como funciona" do hero aponta para `#como-funciona` até o protótipo existir (Fase 2).
- E-mail do encarregado de dados e e-mail que recebe os leads corporativos (`content/site.ts`).
- Usuários do GitHub de Aline, Eduardo e Marcelo, para adicionar como colaboradores.
- Definição de "perfil qualificado" em H4. Proposta: aceita o repasse e tem 10 anos ou mais de experiência.
- Os números "57% e 52%" citados no briefing para a seção corporativa não estão nas fontes permitidas e não são usados. Confirmar com o grupo se existe um dado por trás.
- Copy que o briefing não traz e precisa de revisão do grupo: seção "para empresas", três cartões de caminho e respostas do FAQ.
- Projeto no Supabase e variáveis de ambiente (ver `.env.example`).
