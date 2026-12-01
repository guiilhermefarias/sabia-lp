// Perguntas frequentes.
// RASCUNHO PARA REVISÃO DO GRUPO: o briefing lista as perguntas, não as respostas.
// {precoMin} e {precoMax} são preenchidos com os valores de content/planos.ts.
// O id é usado na medição (evento faq_open): não mude depois de publicar.

export type ItemFaq = {
  id: string;
  pergunta: string;
  resposta: string;
};

export const faq: ItemFaq[] = [
  {
    id: "quando-lanca",
    pergunta: "Quando lança?",
    resposta:
      "Não temos data. Estamos medindo se existe interesse suficiente antes de construir o produto. Quem deixar o contato será avisado se o projeto for adiante.",
  },
  {
    id: "quanto-custa",
    pergunta: "Quanto vai custar?",
    resposta:
      "De {precoMin} a {precoMax} por sessão de 40 minutos. Nada é cobrado no cadastro, e o formulário pergunta quanto essa conversa valeria para você.",
  },
  {
    // RASCUNHO: a regra da garantia ainda precisa ser fechada pelo grupo.
    id: "e-se-nao-ajudar",
    pergunta: "E se a conversa não ajudar?",
    resposta:
      "A garantia é de aderência, não de resultado. Nenhuma conversa de 40 minutos promete resolver uma decisão. O que garantimos é que o conselheiro viveu uma situação equivalente à que você descreveu. Se isso não aconteceu, você avisa, a curadoria compara a conversa com a justificativa da indicação e devolve o valor.",
  },
  {
    id: "quem-sao-conselheiros",
    pergunta: "Quem são os conselheiros?",
    resposta:
      "Profissionais experientes que viveram decisões parecidas com a sua. Ainda não há uma base formada: estamos ouvindo os primeiros interessados, e todos passarão por verificação de trajetória antes de entrar.",
  },
  {
    id: "e-terapia",
    pergunta: "Isto é terapia?",
    resposta:
      "Não. A conversa trata de uma decisão específica, com alguém que já viveu uma situação parecida. Não tratamos sofrimento emocional. Se é esse o seu caso, procure um profissional de saúde.",
  },
  {
    id: "meus-dados",
    pergunta: "O que acontece com meus dados?",
    resposta:
      "Usamos apenas nesta pesquisa e para falar com você sobre o projeto. Não vendemos nem compartilhamos com terceiros.",
  },
  {
    id: "sair-da-lista",
    pergunta: "Posso sair da lista?",
    resposta: "Sim, a qualquer momento. Basta pedir, e apagamos seus registros.",
  },
  {
    id: "e-uma-empresa",
    pergunta: "Isso é uma empresa?",
    resposta:
      "Não. É um projeto acadêmico do MBA em AI Leadership da FIAP, em fase de validação, sem operação comercial.",
  },
];
