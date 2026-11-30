# SabIA: landing page de validação

Página de pesquisa do SabIA, TCC do MBA em AI Leadership da FIAP. Ela não vende nada: mede o interesse de pessoas, de profissionais experientes e de empresas.

## Como rodar

Você precisa do Node 20 ou mais novo.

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

## Como alterar o texto da página

Todo o texto fica na pasta `content/`. Não é preciso mexer em mais nada.

| Arquivo | O que tem |
|---|---|
| `content/copy.ts` | o texto de todas as seções |
| `content/faq.ts` | perguntas frequentes |
| `content/pesquisa.ts` | números da pesquisa, base amostral e data |
| `content/site.ts` | nome, e-mails de contato e links |

Altere o texto entre aspas, salve e confira no navegador. Onde houver `null` com o comentário `PENDENTE`, falta um dado real: troque pelo valor confirmado, nunca por uma estimativa.

## Como ler o painel

A rota `/painel` chega na Fase 3. Esta seção será escrita junto com ela.

## Antes de enviar uma alteração

```bash
npm run lint
```

```bash
npm run build
```

As regras do projeto e as pendências estão em `CLAUDE.md`.
