// Fotos da página. Todas são de banco de imagens gratuito (Unsplash) e ilustrativas.
//
// Regras:
// - Nenhuma foto pode aparecer com nome, cargo ou como perfil de conselheiro.
// - Toda foto leva a legenda "Imagem ilustrativa".
// - Para trocar uma foto, substitua o arquivo em public/fotos (até 150 KB)
//   e atualize a descrição e a origem aqui.

export const legendaImagem = "Imagem ilustrativa.";

export const imagens = {
  decisao: {
    descricao:
      "Homem sentado perto de uma janela, com a mão no queixo, olhando pensativo para um notebook.",
    origem: "https://unsplash.com/photos/xj8qrWvuOEs",
  },
  conversaMesa: {
    descricao:
      "Duas mulheres conversando, sentadas a uma mesa redonda perto de uma janela.",
    origem: "https://unsplash.com/photos/eF7HN40WbAQ",
  },
  conversaJanela: {
    descricao:
      "Dois homens conversando a uma mesa, com a luz da janela ao fundo.",
    origem: "https://unsplash.com/photos/W3Jl3jREpDY",
  },
} as const;
