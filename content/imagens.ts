// Fotos da página: origem, autor e licença de cada arquivo.
// Essa rastreabilidade é exigência do projeto acadêmico.
//
// Regras (ver CLAUDE.md, seção "Imagens"):
// - Foto em papel editorial e contextual. Nunca com nome, cargo ou depoimento.
// - Arquivo em public/img, com até 150 KB. Nada de hotlink.
// - Ao trocar uma foto, atualize descrição, origem e autor aqui.

export type Imagem = {
  arquivo: string;
  descricao: string; // texto alternativo, lido por leitores de tela
  origem: string;
  autor: string;
  licenca: string;
};

const licencaUnsplash = "Unsplash License (uso comercial gratuito)";

export const imagens = {
  hero: {
    arquivo: "/img/hero-decisao.jpg",
    descricao:
      "Mulher madura de óculos e lenço na cabeça, com o queixo apoiado nas mãos, olhando pensativa para fora do quadro.",
    origem: "https://unsplash.com/photos/7sP4jEOWyQw",
    autor: "@sour_moha, no Unsplash",
    licenca: licencaUnsplash,
  },
  conversaVideo: {
    arquivo: "/img/conversa-video.jpg",
    descricao:
      "Pessoa de costas gesticulando diante de um notebook, em chamada de vídeo com um homem que sorri na tela.",
    origem: "https://unsplash.com/photos/HJmxky8Fvmo",
    autor: "@dylanferreira, no Unsplash",
    licenca: licencaUnsplash,
  },
  passoDescrever: {
    arquivo: "/img/passo-descrever.jpg",
    descricao:
      "Mulher de óculos e cabelo escuro escrevendo em um notebook, sentada à mesa de casa.",
    origem: "https://unsplash.com/photos/VzDWL6A2uYw",
    autor: "@bb009x, no Unsplash",
    licenca: licencaUnsplash,
  },
  passoCuradoria: {
    arquivo: "/img/passo-curadoria.jpg",
    descricao:
      "Homem grisalho de óculos e barba lendo a tela do computador enquanto faz anotações em um caderno.",
    origem: "https://unsplash.com/photos/Z6ogoeso9BI",
    autor: "@silverkblack, no Unsplash",
    licenca: licencaUnsplash,
  },
  estudo: {
    arquivo: "/img/estudo-leitura.jpg",
    descricao:
      "Vista de cima de uma pessoa estudando em uma mesa de madeira, com livros abertos, folhas de anotações e uma xícara de café.",
    origem: "https://unsplash.com/photos/QiLPQeQSXD0",
    autor: "@jacobbentzinger, no Unsplash",
    licenca: licencaUnsplash,
  },
  // Retratos do protótipo. Sempre com o selo "Exemplo ilustrativo" por cima
  // e com nome marcado como fictício. Nunca use fora do protótipo.
  retratoHelena: {
    arquivo: "/img/retrato-helena.jpg",
    descricao:
      "Retrato de uma mulher loira de óculos e camisa branca, com expressão serena, em um ambiente de trabalho.",
    origem: "https://unsplash.com/photos/1x3Ismyns-w",
    autor: "@silverkblack, no Unsplash",
    licenca: licencaUnsplash,
  },
  retratoRoberto: {
    arquivo: "/img/retrato-roberto.jpg",
    descricao:
      "Retrato de um homem de barba curta e camisa verde-azulada, apoiado no encosto de uma cadeira, em um escritório.",
    origem: "https://unsplash.com/photos/DHZYMn5RJX4",
    autor: "@al_marzan, no Unsplash",
    licenca: licencaUnsplash,
  },
  retratoClaudia: {
    arquivo: "/img/retrato-claudia.jpg",
    descricao:
      "Retrato de uma mulher de cabelo longo e escuro, com blusa coral e colar, em pé em um escritório amplo.",
    origem: "https://unsplash.com/photos/QgYvORVDdd8",
    autor: "@linkedinsalesnavigator, no Unsplash",
    licenca: licencaUnsplash,
  },
  retratoMarcos: {
    arquivo: "/img/retrato-marcos.jpg",
    descricao:
      "Retrato de um homem de óculos e barba, com blazer escuro, diante de uma parede de tijolos.",
    origem: "https://unsplash.com/photos/JrMnc50l0eQ",
    autor: "@silverkblack, no Unsplash",
    licenca: licencaUnsplash,
  },
  retratoSonia: {
    arquivo: "/img/retrato-sonia.jpg",
    descricao:
      "Retrato de uma mulher de cabelo cacheado curto e óculos vermelhos, com vestido vinho, diante de uma janela.",
    origem: "https://unsplash.com/photos/GzFoNSMzkwg",
    autor: "@canweallgo, no Unsplash",
    licenca: licencaUnsplash,
  },
  retratoAntonio: {
    arquivo: "/img/retrato-antonio.jpg",
    descricao:
      "Retrato de um homem de cabelo grisalho, com camisa bege e cardigã escuro, de braços cruzados em um escritório.",
    origem: "https://unsplash.com/photos/K-ZKP-YLbIM",
    autor: "@silverkblack, no Unsplash",
    licenca: licencaUnsplash,
  },
  lideranca: {
    arquivo: "/img/lideranca.jpg",
    descricao:
      "Homem grisalho de óculos, sozinho no escritório, recostado na cadeira com as mãos atrás da cabeça, olhando para cima.",
    origem: "https://unsplash.com/photos/fn6S0sYwJc8",
    autor: "@silverkblack, no Unsplash",
    licenca: licencaUnsplash,
  },
} as const satisfies Record<string, Imagem>;
