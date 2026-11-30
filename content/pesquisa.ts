// Pesquisa primária do grupo (Entregável Parcial 01).
// Dois questionários online, 72 respostas no total, mais duas entrevistas
// em profundidade gravadas e transcritas (2h16min).
//
// Regras:
// - Todo percentual exibido acompanha base amostral e data, de forma visível.
// - Nenhum número de pesquisa é escrito à mão em outro arquivo: ele vem daqui.
// - Não acrescente dado sem confirmação do grupo.

export const campoPesquisa = {
  periodo: "12 a 23 de agosto de 2026",
  data: "agosto de 2026",
  totalRespostas: 72,
} as const;

export const bases = {
  demanda: {
    n: 24,
    descricao: "24 respondentes",
  },
  avaliacaoIa: {
    n: 19,
    descricao: "19 respondentes que avaliaram a experiência com IA",
  },
  oferta: {
    n: 48,
    descricao: "48 respondentes",
  },
} as const;

export type BaseId = keyof typeof bases;

export type DadoPesquisa = {
  valor: number; // percentual
  descricao: string;
  base: BaseId;
};

export const pesquisa = {
  // Lado da demanda, base 24, questão de múltipla resposta.
  decisaoDificil: {
    valor: 95.8,
    descricao: "Enfrentaram uma decisão difícil nos últimos 12 meses",
    base: "demanda",
  },
  usouIa: {
    valor: 66.7,
    descricao: "Recorreram à inteligência artificial",
    base: "demanda",
  },
  familiaAmigos: {
    valor: 50.0,
    descricao: "Conversaram com família ou amigos",
    base: "demanda",
  },
  buscadoresRedes: {
    valor: 37.5,
    descricao: "Pesquisaram em buscadores e redes sociais",
    base: "demanda",
  },
  encontrouVivencia: {
    valor: 33.3,
    descricao: "Encontraram alguém que já tinha vivido aquilo",
    base: "demanda",
  },
  terapeutaProfissional: {
    valor: 20.8,
    descricao: "Procuraram terapeuta ou profissional",
    base: "demanda",
  },
  resolveuSozinho: {
    valor: 16.7,
    descricao: "Não fizeram nada, resolveram sozinhos",
    base: "demanda",
  },
  pagouOrientacao: {
    valor: 58.3,
    descricao: "Pagaram por alguma orientação nos últimos 2 anos",
    base: "demanda",
  },
  pagouMentoria: {
    valor: 16.7,
    descricao: "Pagaram especificamente por consultoria ou mentoria",
    base: "demanda",
  },

  // Avaliação da ajuda recebida da IA, base 19.
  iaFaltouVivencia: {
    valor: 63.2,
    descricao:
      "Ajudou a organizar informação, mas faltou alguém que tivesse vivido aquilo",
    base: "avaliacaoIa",
  },
  iaBastou: {
    valor: 26.3,
    descricao: "Ajudou a organizar informação e opções, e isso bastou",
    base: "avaliacaoIa",
  },
  iaNaoAjudou: {
    valor: 10.5,
    descricao: "Não ajudou, eu queria falar com uma pessoa",
    base: "avaliacaoIa",
  },
  // Soma de iaFaltouVivencia e iaNaoAjudou.
  iaInsatisfacao: {
    valor: 73.7,
    descricao: "Soma das duas categorias de insatisfação com a IA",
    base: "avaliacaoIa",
  },

  // Lado da oferta, base 48.
  procurado: {
    valor: 87.5,
    descricao:
      "Foram procurados ao menos uma vez nos últimos 12 meses para dar conselho",
    base: "oferta",
  },
  procuradoVariasVezes: {
    valor: 52.1,
    descricao: "Relataram que isso acontece várias vezes",
    base: "oferta",
  },
  interesseCompartilhar: {
    valor: 81.2,
    descricao:
      "Declararam interesse em compartilhar experiência com pessoas mais jovens",
    base: "oferta",
  },
  interesseTalvez: {
    valor: 18.8,
    descricao: "Responderam \"talvez\"",
    base: "oferta",
  },
  interesseNao: {
    valor: 0,
    descricao: "Responderam \"não\"",
    base: "oferta",
  },
} as const satisfies Record<string, DadoPesquisa>;

export type DadoPesquisaId = keyof typeof pesquisa;
