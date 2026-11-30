// Todo o texto da página mora em content/. Nunca escreva texto direto no JSX.
//
// Regras ao editar:
// - Pode refinar, não pode inflar. Sem superlativos e sem jargão de startup.
// - Nenhum número é escrito à mão aqui. Trechos entre chaves, como {usouIa},
//   são preenchidos pelo código com o valor de pesquisa.ts ou desk-research.ts.
//   Não apague as chaves.
// - Faixa de preço nunca é apresentada como preço vigente.

export const copy = {
  // Página provisória, até a Fase 1 entrar no ar.
  emConstrucao: {
    selo: "Projeto em validação. Nada está à venda.",
    texto: "Página em construção.",
  },

  hero: {
    selo: "Projeto em validação. Nada está à venda.",
    headline: "Antes de decidir, converse com quem já passou por isso.",
    subheadline:
      "40 minutos, por vídeo, com alguém que viveu a mesma decisão que você está tomando agora. Curadoria humana, não uma lista de perfis para você garimpar.",
    ctaPrimario: "Quero conversar com alguém",
    ctaSecundario: "Ver como funciona", // âncora para o protótipo
    linkMentor: "Sou profissional experiente e quero aconselhar",
    linkEmpresa: "Quero levar para minha empresa",
  },

  // Bloco 1, logo abaixo do hero: a lacuna. Pesquisa própria, base demanda.
  // É o bloco mais importante da página.
  blocoLacuna: {
    itens: [
      {
        dado: "usouIa",
        frase:
          "recorreram à inteligência artificial quando enfrentaram uma decisão difícil.",
      },
      {
        dado: "encontrouVivencia",
        frase: "encontraram alguém que já tinha vivido aquilo.",
      },
    ],
    ligacao: "A distância entre esses dois números é o que a gente faz.",
  },

  problema: {
    titulo: "A resposta você já tem. Falta a consequência.",
    paragrafos: [
      "Você pergunta para a IA e recebe uma resposta estruturada em segundos. Prós, contras, frameworks. Tudo correto e nada que te ajude a dormir.",
      "O que falta não é informação. É alguém que já aceitou aquela proposta, já abriu mão daquela sociedade, já mudou de área aos 45, e sabe o que ninguém escreve: o que dói depois, o que parecia grande e não era, o que parecia pequeno e custou caro.",
      "Essa pessoa existe. Ela só não está acessível para você.",
    ],
  },

  // Bloco 2, na seção do problema: a insatisfação. Base avaliacaoIa.
  blocoInsatisfacao: {
    dado: "iaInsatisfacao",
    frase:
      "de quem recorreu à IA nesses momentos disse que faltou alguém que tivesse vivido aquilo.",
    abertura:
      "{iaFaltouVivencia} disseram que a IA ajudou a organizar a informação mas faltou a vivência, e {iaNaoAjudou} disseram que não ajudou porque queriam falar com uma pessoa.",
  },

  // Bloco 3: declaração grande, não estatística. Evidência G1 do desk research.
  // A ressalva metodológica é obrigatória e vem de desk-research.ts.
  porQuePessoa: {
    titulo: "A IA resolve o factual. O resto não.",
    declaracao:
      "Sete experimentos pré-registrados mostraram que, quando uma comunicação emocional é percebida como escrita por IA, ela é considerada menos autêntica. O efeito praticamente desaparece quando o conteúdo é factual.",
    leitura:
      "A IA resolve o factual. No emocional, saber que tem uma pessoa do outro lado muda o valor do que foi dito.",
    // Contexto de mercado (níveis 4 e 5): sempre em corpo de texto, nunca número grande.
    contexto:
      "Em paralelo, a preferência do consumidor por conteúdo gerado por IA caiu de {g7Antes} para {g7Depois} em três anos, segundo levantamento da agência Billion Dollar Boy, e a WGSN projeta que evidência de humanidade será a próxima vantagem competitiva.",
    fecho:
      "Não estamos contra a IA. Estamos atrás dela: você pergunta para a IA, organiza o problema, e aí conversa com quem já viveu aquilo para decidir.",
  },

  comoFunciona: {
    titulo: "Como funciona",
    passos: [
      {
        titulo: "Você descreve a decisão, não o cargo que procura.",
        texto:
          "Em um formulário curto, você conta a situação. Nada de montar perfil, nada de filtrar lista.",
      },
      {
        titulo: "A curadoria apresenta até duas pessoas, com justificativa.",
        texto:
          "Uma pessoa lê o que você escreveu e indica quem viveu algo equivalente, explicando por escrito por que aquele perfil faz sentido para o seu caso.",
      },
      {
        titulo: "Vocês conversam por 40 minutos, por vídeo.",
        texto:
          "Você paga antes da sessão, o conselheiro recebe depois. Se a conversa não tiver aderência com o que você descreveu, você não paga.",
      },
    ],
  },

  oQueE: {
    titulo: "O que é e o que não é",
    colunaE: "O SabIA é",
    colunaNaoE: "O SabIA não é",
    e: [
      "Uma conversa com quem viveu a mesma situação",
      "Pontual, para uma decisão concreta",
      "Experiência vivida, com nome e trajetória",
      "Curado por uma pessoa, caso a caso",
    ],
    naoE: [
      "Terapia. Não tratamos sofrimento emocional, tratamos uma decisão específica",
      "Coaching. Não há processo de acompanhamento de longo prazo",
      "Consultoria. Não entregamos diagnóstico, relatório nem plano de ação",
      "Um diretório de perfis para você filtrar sozinho",
    ],
  },

  confidencialidade: {
    titulo: "O que você conta na sessão não sai dela.",
    itens: [
      "Todo conselheiro assina um contrato de confidencialidade antes de entrar na base.",
      "A sessão não é gravada por padrão.",
      "O que você escreve na triagem é lido apenas pela curadoria e pelo conselheiro indicado.",
      "Você pode pedir a exclusão dos seus dados a qualquer momento.",
    ],
  },

  quemAconselha: {
    titulo: "Quem aconselha",
    paragrafos: [
      "Todo conselheiro passa por verificação de trajetória antes de entrar. Cada sessão é avaliada pelo usuário, e a avaliação afeta o nível do conselheiro dentro da plataforma. Quem para de entregar aderência perde o selo.",
      "O SabIA não está criando essa oferta, está organizando o que já acontece de forma desestruturada.",
    ],
  },

  // Bloco 5, na seção "quem aconselha": a oferta que já existe. Base oferta.
  // O terceiro item é uma frase, não um percentual. Mantenha assim.
  blocoOferta: {
    itens: [
      {
        dado: "procurado",
        frase:
          "dos profissionais experientes que ouvimos já foram procurados para dar conselho nos últimos 12 meses.",
      },
      {
        dado: "procuradoVariasVezes",
        frase: "disseram que isso acontece várias vezes.",
      },
    ],
    destaqueTexto: "Nenhum",
    destaqueFrase:
      "respondeu que não teria interesse em compartilhar experiência.",
    abertura:
      "{interesseCompartilhar} declararam interesse, {interesseTalvez} responderam \"talvez\", e ninguém respondeu \"não\".",
  },

  preco: {
    titulo: "Quanto deve custar?",
    paragrafos: [
      "Ainda não definimos. A faixa em estudo é de R$ 249 a R$ 299 por sessão de 40 minutos, com uma faixa mais alta para conselheiros de alta liderança. Queremos ouvir você antes de decidir, e a pergunta está no formulário.",
    ],
  },

  // Bloco 4, antes da seção corporativa: o valor da mentoria. Evidência E4 (nível 5):
  // a origem aparece dentro do próprio bloco.
  blocoMentoria: {
    itens: [
      {
        numero: "evitaramErros",
        frase:
          "dos CEOs creditaram a mentores o fato de terem evitado erros custosos.",
      },
      {
        numero: "decisoesLucrativas",
        frase:
          "relataram tomar decisões mais lucrativas com orientação de um mentor.",
      },
    ],
    reforco:
      "Pequenos negócios que receberam mentoria sobreviveram mais de cinco anos em {e1Sobreviveram} dos casos, o dobro da taxa dos não mentorados, segundo levantamento da U.S. Small Business Administration. E um terço dos empreendedores bem-sucedidos contou com mentor, contra {e5Fracassaram} dos que fracassaram.",
  },

  // PENDENTE (Fase 1): o briefing não traz copy para a seção "para empresas",
  // para os três cartões de caminho nem para as respostas do FAQ.
  // Os rascunhos entram na Fase 1, marcados para revisão do grupo.
} as const;
