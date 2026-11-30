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
  lideranca: {
    arquivo: "/img/lideranca.jpg",
    descricao:
      "Homem grisalho de óculos, sozinho no escritório, recostado na cadeira com as mãos atrás da cabeça, olhando para cima.",
    origem: "https://unsplash.com/photos/fn6S0sYwJc8",
    autor: "@silverkblack, no Unsplash",
    licenca: licencaUnsplash,
  },
} as const satisfies Record<string, Imagem>;
