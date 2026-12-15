// Todo o texto da página mora em content/. Nunca escreva texto direto no JSX.
//
// Regras ao editar:
// - Pode refinar, não pode inflar. Sem superlativos e sem jargão de startup.
// - Nenhum número é escrito à mão aqui. Trechos entre chaves, como {usouIa},
//   são preenchidos pelo código com o valor de pesquisa.ts ou desk-research.ts.
//   Não apague as chaves.
// - Faixa de preço nunca é apresentada como preço vigente.

export const copy = {
  hero: {
    headline: "Antes de decidir, converse com quem já passou por isso.",
    subheadline:
      "40 minutos, por vídeo, com alguém que viveu a mesma decisão que você está tomando agora. Curadoria humana, não uma lista de perfis para você garimpar.",
    // Três garantias curtas abaixo dos botões. O ícone é o nome em Icone.tsx.
    garantias: [
      { icone: "verificado", texto: "Conselheiros com trajetória verificada" },
      { icone: "contrato", texto: "Confidencial, por contrato" },
      { icone: "certo", texto: "Sem aderência, você não paga" },
    ],
    // Cartão sobre a foto do hero, com o símbolo do sabiá.
    curadoria: {
      titulo: "Curadoria humana",
      texto: "Uma pessoa lê o seu caso e indica quem viveu algo equivalente.",
    },
    ctaPrimario: "Quero conversar com alguém",
    ctaSecundario: "Ver como funciona", // âncora para o protótipo
    linkMentor: "Sou profissional experiente e quero aconselhar",
    linkEmpresa: "Quero levar para minha empresa",
  },

  // Barra de navegação do topo.
  nav: {
    rotulo: "Navegação principal",
    comoFunciona: "Como funciona",
    empresas: "Para empresas",
    perguntas: "Perguntas",
    cta: "Quero conversar",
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
    abertura:
      "Você pergunta para a IA e recebe uma resposta estruturada em segundos. Tudo correto e nada que te ajude a dormir.",
    cartoesTitulo: "Quem já viveu sabe o que ninguém escreve:",
    cartoes: [
      "O que dói depois.",
      "O que parecia grande e não era.",
      "O que parecia pequeno e custou caro.",
    ],
    fecho: "Essa pessoa existe. Ela só não está acessível para você.",
  },

  // Bloco 2, na seção do problema: a insatisfação. Base avaliacaoIa.
  blocoInsatisfacao: {
    dado: "iaInsatisfacao",
    frase:
      "de quem recorreu à IA nesses momentos disse que faltou alguém que tivesse vivido aquilo.",
    // Legenda do gráfico de barra. A ordem é a ordem das fatias.
    legenda: [
      { dado: "iaFaltouVivencia", rotulo: "A IA organizou, mas faltou a vivência" },
      { dado: "iaNaoAjudou", rotulo: "Não ajudou: queria falar com uma pessoa" },
      { dado: "iaBastou", rotulo: "A IA bastou" },
    ],
    graficoDescricao: "Como avaliaram a ajuda da IA:",
  },

  // Bloco 3: declaração grande, não estatística. Evidência G1 do desk research.
  // A ressalva metodológica é obrigatória e vem de desk-research.ts.
  porQuePessoa: {
    titulo: "A IA resolve o factual. O resto não.",
    seloEstudo: "Estudo revisado por pares",
    declaracao:
      "Sete experimentos pré-registrados mostraram que, quando uma comunicação emocional é percebida como escrita por IA, ela é considerada menos autêntica. O efeito praticamente desaparece quando o conteúdo é factual.",
    comparativo: [
      {
        rotulo: "Factual",
        titulo: "A IA resolve",
        texto: "Prós, contras, cenários, números.",
      },
      {
        rotulo: "Emocional",
        titulo: "Precisa de uma pessoa",
        texto:
          "Saber que tem alguém do outro lado muda o valor do que foi dito.",
      },
    ],
    // Contexto de mercado (níveis 4 e 5): sempre em corpo de texto, nunca número grande.
    contexto:
      "Em paralelo, a preferência do consumidor por conteúdo gerado por IA caiu de {g7Antes} para {g7Depois} em três anos, segundo levantamento da agência Billion Dollar Boy, e a WGSN projeta que evidência de humanidade será a próxima vantagem competitiva.",
    fecho:
      "Não estamos contra a IA. Estamos atrás dela: você pergunta para a IA, organiza o problema, e aí conversa com quem já viveu aquilo para decidir.",
  },

  comoFunciona: {
    titulo: "Como funciona",
    dica: "Arraste para o lado",
    regiao: "Os três passos, em cartões",
    anterior: "Passo anterior",
    proximo: "Próximo passo",
    rotuloPasso: "Passo",
    contador: "{atual} de {total}",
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
      {
        titulo: "Contrato assinado",
        texto:
          "Todo conselheiro assina um contrato de confidencialidade antes de entrar na base.",
      },
      {
        titulo: "Sem gravação",
        texto: "A sessão não é gravada por padrão.",
      },
      {
        titulo: "Só lê quem precisa",
        texto:
          "O que você escreve na triagem é lido apenas pela curadoria e pelo conselheiro indicado.",
      },
      {
        titulo: "Você apaga quando quiser",
        texto: "Você pode pedir a exclusão dos seus dados a qualquer momento.",
      },
    ],
  },

  quemAconselha: {
    titulo: "Quem aconselha",
    cartoes: [
      {
        titulo: "Trajetória verificada",
        texto: "Todo conselheiro passa por verificação antes de entrar.",
      },
      {
        titulo: "Avaliado a cada sessão",
        texto:
          "A avaliação do usuário afeta o nível do conselheiro dentro da plataforma.",
      },
      {
        titulo: "Aderência ou perde o selo",
        texto: "Quem para de entregar aderência perde o selo.",
      },
    ],
    fecho:
      "O SabIA não está criando essa oferta, está organizando o que já acontece de forma desestruturada.",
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

  // Os valores vêm de content/planos.ts. {precoMin} e {precoMax} são
  // preenchidos pelo código. Nada é cobrado no cadastro.
  preco: {
    titulo: "Quanto custa",
    intro: "Você paga por sessão, só quando precisa.",
    planos: [
      {
        id: "sessao",
        nome: "Sessão",
        preco: "{precoMin} a {precoMax}",
        unidade: "por sessão de 40 minutos",
        descricao: "Uma conversa com quem já viveu a sua decisão.",
        itens: [
          "Até duas indicações da curadoria, com justificativa",
          "40 minutos por vídeo",
          "Sem aderência, você não paga",
        ],
        cta: "Quero conversar com alguém",
        destino: "/participar/decisao?origem=preco",
        etiqueta: "Para começar",
      },
      {
        id: "alta-lideranca",
        nome: "Alta liderança",
        preco: "Acima de {precoMax}",
        unidade: "por sessão de 40 minutos",
        descricao: "Conselheiros que ocuparam posições de alta liderança.",
        itens: [
          "Mesma curadoria, caso a caso",
          "40 minutos por vídeo",
          "Sem aderência, você não paga",
        ],
        cta: "Quero conversar com alguém",
        destino: "/participar/decisao?origem=preco",
        etiqueta: null,
      },
      {
        id: "empresas",
        nome: "Para empresas",
        preco: "Sob consulta",
        unidade: "para as lideranças da sua empresa",
        descricao: "Conselheiros de fora, indicados caso a caso.",
        itens: [
          "Conversas individuais e sigilosas",
          "Indicação com justificativa por escrito",
          "Começa com uma conversa de 20 minutos",
        ],
        cta: "Pedir uma conversa",
        destino: "/participar/empresa?origem=preco",
        etiqueta: null,
      },
    ],
    garantia: {
      // RASCUNHO: a regra da garantia ainda precisa ser fechada pelo grupo.
      // A garantia é de aderência (o conselheiro viveu algo equivalente ao
      // que foi descrito), não de resultado. Quem avalia é a curadoria.
      titulo: "Sem aderência, você não paga.",
      texto:
        "Aderência quer dizer que o conselheiro viveu, de fato, uma situação equivalente à que você descreveu. Se não foi o caso, você avisa, a curadoria compara com a justificativa da indicação e devolve o valor. Você paga antes da sessão e o conselheiro só recebe depois.",
    },
    nota: "Valores previstos para o lançamento. O cadastro não gera cobrança.",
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

  // ---------------------------------------------------------------------
  // RASCUNHOS PARA REVISÃO DO GRUPO
  // O briefing não traz copy para os trechos abaixo. Foram escritos na
  // Fase 1 e precisam de aprovação. As respostas do FAQ estão em faq.ts.
  // ---------------------------------------------------------------------

  blocoMentoriaTitulo: "Quem decide com um mentor erra menos.",

  paraEmpresas: {
    rotulo: "Para empresas",
    titulo: "Um conselheiro de fora para quem lidera aí dentro.",
    texto:
      "Quem lidera costuma decidir sozinho. O SabIA indica, caso a caso, uma pessoa de fora que já viveu a mesma situação.",
    pontos: [
      "Conversa individual, sigilosa e pontual",
      "Indicação caso a caso, com justificativa por escrito",
      "Sem produto nem preço fechados: queremos ouvir sua empresa",
    ],
    cta: "Pedir uma conversa de 20 minutos",
  },

  caminhos: {
    titulo: "A decisão é sua. Você só não precisa tomá-la sozinho.",
    subtitulo:
      "Escolha por onde começar. Nenhum cadastro gera cobrança ou compromisso.",
    demanda: {
      titulo: "Tenho uma decisão que não me deixa dormir",
      cta: "Quero conversar com alguém",
      texto:
        "Conte a situação e diga quanto valeria conversar com quem já passou por ela.",
    },
    mentor: {
      titulo: "O que eu vivi pode poupar alguém",
      cta: "Quero aconselhar",
      texto:
        "Sua experiência chega a quem está passando agora pelo que você já passou. Você diz em que condições.",
    },
    empresa: {
      rotulo: "Para empresas",
      titulo: "Quem lidera na minha empresa decide sozinho",
      cta: "Pedir uma conversa",
      texto:
        "Leve às suas lideranças alguém de fora que já viveu a mesma situação. Começa com uma conversa de 20 minutos.",
    },
  },

  faqTitulo: "Perguntas frequentes",

  rodape: {
    aviso: "Projeto em validação. Nada está à venda.",
    navegacao: "Navegação do rodapé",
    links: [
      { texto: "Como funciona", destino: "/#como-funciona" },
      { texto: "Quanto custa", destino: "/#preco" },
      { texto: "Para empresas", destino: "/#para-empresas" },
      { texto: "Perguntas frequentes", destino: "/#faq" },
      { texto: "Privacidade", destino: "/privacidade" },
      { texto: "Excluir meus dados", destino: "/excluir-dados?origem=rodape" },
    ],
    privacidade:
      "Seus dados são usados apenas nesta pesquisa e para falar com você sobre o projeto. Não são vendidos nem compartilhados.",
    encarregado: "Encarregado de dados:",
  },

  // Texto dos créditos de fonte. Usado pelo componente FonteDado.
  fontes: {
    pesquisa:
      "Pesquisa própria do grupo, {base}, {data}. Amostra pequena e exploratória.",
    desk: "Fonte: {fonte}.",
    natureza: {
      4: "Previsão de consultoria de tendências.",
      5: "Dado de compilação de mercado, não revisado por pares.",
    },
    ressalva: "Ressalva:",
  },

  acessibilidade: {
    pularParaConteudo: "Pular para o conteúdo",
  },

  // Avisos que só aparecem em desenvolvimento, nunca em produção.
  dev: {
    pendente: "PENDENTE: confirmar com o grupo",
    emailEncarregado:
      "Falta o e-mail do encarregado de dados em content/site.ts.",
  },
} as const;
