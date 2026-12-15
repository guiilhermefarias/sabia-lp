// Perguntas, opções e textos dos três formulários.
//
// Regras:
// - O "valor" de cada opção é o que fica gravado no banco e o que o painel
//   usa para calcular as hipóteses. Não mude um valor depois de publicar:
//   mude só o "texto".
// - As faixas de preço e o aceite de repasse sustentam as hipóteses H2 e H4.
// - Campo sem "obrigatorio: true" é opcional.

export type Opcao = { valor: string; texto: string };

export type Campo =
  | { tipo: "texto" | "email" | "area"; nome: string; rotulo: string; ajuda?: string; obrigatorio?: boolean; autocompletar?: string }
  | { tipo: "escolha"; nome: string; rotulo: string; ajuda?: string; opcoes: readonly Opcao[]; obrigatorio?: boolean }
  | { tipo: "varias"; nome: string; rotulo: string; ajuda?: string; opcoes: readonly Opcao[]; obrigatorio?: boolean }
  | { tipo: "caixa"; nome: string; rotulo: string; ajuda?: string };

export type CaminhoId = "decisao" | "conselheiro" | "empresa";

export const categorias = [
  { valor: "carreira", texto: "Carreira" },
  { valor: "negocio_proprio", texto: "Negócio próprio" },
  { valor: "sociedade", texto: "Sociedade" },
  { valor: "transicao_de_area", texto: "Transição de área" },
  { valor: "gestao_de_pessoas", texto: "Gestão de pessoas" },
  { valor: "vida_pessoal", texto: "Vida pessoal com reflexo profissional" },
  { valor: "outra", texto: "Outra" },
] as const;

// H2: "40% ou mais em R$ 200 ou acima". Os três valores que contam como
// "R$ 200 ou acima" são 200_299, 300_499 e acima_500.
export const faixasPreco = [
  { valor: "ate_99", texto: "Até R$ 99" },
  { valor: "100_199", texto: "R$ 100 a R$ 199" },
  { valor: "200_299", texto: "R$ 200 a R$ 299" },
  { valor: "300_499", texto: "R$ 300 a R$ 499" },
  { valor: "acima_500", texto: "Acima de R$ 500" },
  { valor: "nao_pagaria", texto: "Não pagaria" },
] as const;

export const anosExperiencia = [
  { valor: "menos_10", texto: "Menos de 10 anos" },
  { valor: "10_19", texto: "10 a 19 anos" },
  { valor: "20_29", texto: "20 a 29 anos" },
  { valor: "30_mais", texto: "30 anos ou mais" },
] as const;

export const situacoes = [
  { valor: "em_atividade", texto: "Em atividade, em empresa" },
  { valor: "independente", texto: "Consultor ou independente" },
  { valor: "em_transicao", texto: "Em transição de carreira" },
  { valor: "aposentado", texto: "Aposentado" },
] as const;

export const frequenciasProcura = [
  { valor: "varias_vezes", texto: "Sim, várias vezes" },
  { valor: "algumas_vezes", texto: "Sim, algumas vezes" },
  { valor: "raramente", texto: "Raramente" },
  { valor: "nao", texto: "Não" },
] as const;

// H4: perfil qualificado = aceita o repasse ("sim") e tem 10 anos ou mais.
export const aceitesRepasse = [
  { valor: "sim", texto: "Sim, aceitaria" },
  { valor: "depende", texto: "Depende do valor da sessão" },
  { valor: "nao", texto: "Não" },
] as const;

export const portes = [
  { valor: "ate_50", texto: "Até 50 pessoas" },
  { valor: "51_200", texto: "51 a 200" },
  { valor: "201_1000", texto: "201 a 1.000" },
  { valor: "mais_1000", texto: "Mais de 1.000" },
] as const;

export const numerosLiderancas = [
  { valor: "ate_10", texto: "Até 10" },
  { valor: "11_50", texto: "11 a 50" },
  { valor: "51_200", texto: "51 a 200" },
  { valor: "mais_200", texto: "Mais de 200" },
] as const;

// De qual botão a pessoa veio. Vai para a coluna origem_cta.
export const origens = [
  "hero",
  "nav",
  "preco",
  "para-empresas",
  "caminhos",
  "prototipo",
  "direto",
] as const;

export const formularios = {
  comum: {
    // A redação é uma só; está em três partes para "uso dos meus dados"
    // virar link para o aviso de privacidade.
    consentimento: {
      antes: "Concordo com o ",
      link: "uso dos meus dados",
      depois:
        " apenas nesta pesquisa e para falar comigo sobre o projeto. Sei que posso pedir a exclusão a qualquer momento.",
      novaAba: "(abre o aviso de privacidade em nova aba)",
    },
    opcional: "opcional",
    enviando: "Enviando…",
    voltar: "Voltar para a página",
    semCobranca: "O cadastro não gera cobrança nem compromisso.",
    // Campo-armadilha contra robôs: fica escondido de pessoas.
    armadilha: "Não preencha este campo",
    erros: {
      obrigatorio: "Preencha este campo.",
      escolha: "Escolha uma opção.",
      aoMenosUma: "Marque pelo menos uma opção.",
      email: "Confira o e-mail: parece incompleto.",
      curto: "Escreva pelo menos 2 letras.",
      longo: "Texto longo demais.",
      consentimento: "Precisamos da sua concordância para guardar o cadastro.",
      resumo: "Faltou alguma coisa. Confira os campos marcados.",
      envio: "Não conseguimos enviar agora. Tente de novo em alguns minutos.",
      excesso: "Muitos envios em pouco tempo. Tente de novo mais tarde.",
      indisponivel: "O cadastro está temporariamente indisponível.",
    },
  },

  decisao: {
    titulo: "Conte a decisão que você tem pela frente.",
    intro:
      "Leva dois minutos. Suas respostas nos ajudam a decidir se e como o SabIA vai existir.",
    enviar: "Entrar na lista",
    campos: [
      { tipo: "texto", nome: "nome", rotulo: "Seu nome", obrigatorio: true, autocompletar: "name" },
      { tipo: "email", nome: "email", rotulo: "Seu e-mail", obrigatorio: true, autocompletar: "email" },
      {
        tipo: "area",
        nome: "decisao",
        rotulo: "Qual decisão você está enfrentando?",
        ajuda: "Conte com as suas palavras. Só a curadoria lê.",
      },
      { tipo: "escolha", nome: "categoria", rotulo: "Em qual tema ela se encaixa?", opcoes: categorias },
      { tipo: "caixa", nome: "decisaoAgora", rotulo: "Tenho essa decisão para tomar agora" },
      {
        tipo: "escolha",
        nome: "faixaPreco",
        rotulo: "Quanto valeria, para você, uma conversa de 40 minutos com quem já viveu essa decisão?",
        opcoes: faixasPreco,
        obrigatorio: true,
      },
    ],
    obrigado: {
      titulo: "Recebemos o seu cadastro.",
      texto:
        "Você está na lista. Se o SabIA for adiante, você será uma das primeiras pessoas avisadas. Nada foi cobrado.",
    },
  },

  conselheiro: {
    titulo: "Sua experiência pode poupar alguém.",
    intro:
      "Queremos entender quem toparia aconselhar, e em que condições. Leva dois minutos.",
    enviar: "Quero aconselhar",
    campos: [
      { tipo: "texto", nome: "nome", rotulo: "Seu nome", obrigatorio: true, autocompletar: "name" },
      { tipo: "email", nome: "email", rotulo: "Seu e-mail", obrigatorio: true, autocompletar: "email" },
      { tipo: "escolha", nome: "anosExperiencia", rotulo: "Quantos anos de experiência profissional você tem?", opcoes: anosExperiencia, obrigatorio: true },
      {
        tipo: "varias",
        nome: "areasVivencia",
        rotulo: "Em que tipos de decisão você tem vivência?",
        ajuda: "Marque quantas quiser.",
        opcoes: categorias,
        obrigatorio: true,
      },
      { tipo: "escolha", nome: "situacaoAtual", rotulo: "Qual a sua situação hoje?", opcoes: situacoes, obrigatorio: true },
      { tipo: "escolha", nome: "jaProcurado", rotulo: "Pessoas mais novas já te procuram para pedir conselho?", opcoes: frequenciasProcura, obrigatorio: true },
      {
        tipo: "escolha",
        nome: "aceitaRepasse",
        rotulo: "Você aconselharia recebendo de {repasseMin} a {repasseMax} do valor de cada sessão?",
        ajuda: "A sessão de 40 minutos custa de {precoMin} a {precoMax}.",
        opcoes: aceitesRepasse,
        obrigatorio: true,
      },
    ],
    obrigado: {
      titulo: "Recebemos o seu cadastro.",
      texto:
        "Obrigado por se dispor a compartilhar o que viveu. Se o SabIA for adiante, entramos em contato para conversar sobre os próximos passos.",
    },
  },

  empresa: {
    titulo: "Um conselheiro de fora para quem lidera aí dentro.",
    intro:
      "Conte um pouco sobre a sua empresa. Se quiser, alguém do grupo responde por e-mail para marcar uma conversa de 20 minutos.",
    enviar: "Enviar",
    campos: [
      { tipo: "texto", nome: "nome", rotulo: "Seu nome", obrigatorio: true, autocompletar: "name" },
      { tipo: "email", nome: "email", rotulo: "E-mail corporativo", obrigatorio: true, autocompletar: "email" },
      { tipo: "texto", nome: "empresa", rotulo: "Empresa", obrigatorio: true, autocompletar: "organization" },
      { tipo: "texto", nome: "cargo", rotulo: "Seu cargo", obrigatorio: true, autocompletar: "organization-title" },
      { tipo: "escolha", nome: "porte", rotulo: "Tamanho da empresa", opcoes: portes, obrigatorio: true },
      { tipo: "escolha", nome: "numLiderancas", rotulo: "Quantas pessoas em posição de liderança?", opcoes: numerosLiderancas, obrigatorio: true },
      {
        tipo: "area",
        nome: "desafio",
        rotulo: "Qual o maior desafio das suas lideranças hoje?",
      },
      { tipo: "caixa", nome: "querConversa", rotulo: "Quero uma conversa de 20 minutos com o grupo" },
    ],
    obrigado: {
      titulo: "Recebemos o seu contato.",
      texto:
        "Se você pediu a conversa de 20 minutos, alguém do grupo responde por e-mail nos próximos dias. Ainda não temos produto nem preço corporativo: queremos ouvir a sua empresa primeiro.",
    },
  },
} as const;
