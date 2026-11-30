// Todo o texto da página mora aqui (e em faq.ts, pesquisa.ts e site.ts).
// Nunca escreva texto direto no JSX: o grupo altera a copy por este arquivo.
//
// Regras ao editar:
// - Não aumente o volume de texto nem adicione superlativos.
// - Não cite número de pesquisa que não esteja em pesquisa.ts.
// - Trechos entre chaves, como {percentual}, são preenchidos pelo código. Não apague.

export const copy = {
  acessibilidade: {
    pularParaConteudo: "Pular para o conteúdo",
  },

  hero: {
    selo: "Projeto em validação. Nada está à venda.",
    headline: "Antes de decidir, converse com quem já passou por isso.",
    subheadline:
      "40 minutos, por vídeo, com alguém que viveu a mesma decisão que você está tomando agora. Curadoria humana, não uma lista de perfis para você garimpar.",
    ctaPrimario: "Quero conversar com alguém",
    ctaMentor: "Sou profissional experiente e quero aconselhar",
    ctaEmpresa: "Quero levar para minha empresa",
    // Exemplos de decisão exibidos como cartões ao lado da headline.
    // São exemplos, não relatos de pessoas reais.
    decisoesRotulo: "Decisões que muita gente carrega sozinha",
    decisoes: [
      "Aceito a proposta ou fico onde estou?",
      "Saio da sociedade ou insisto mais um ano?",
      "Mudo de área aos 45?",
      "Vendo a empresa que eu construí?",
    ],
  },

  // Números do formato da sessão (não são dados de pesquisa).
  fatos: {
    rotulo: "O formato, em três números",
    itens: [
      {
        numero: "40",
        unidade: "minutos",
        texto: "de conversa individual, por vídeo",
      },
      {
        numero: "2",
        unidade: "pessoas",
        texto: "indicadas no máximo, com justificativa por escrito",
      },
      {
        numero: "1",
        unidade: "decisão",
        texto: "a sua, tratada em sigilo",
      },
    ],
  },

  problema: {
    titulo: "A resposta você já tem. Falta a consequência.",
    abertura:
      "Você pergunta para a IA e recebe uma resposta estruturada em segundos. Prós, contras, frameworks.",
    // Frase em destaque, em letras grandes.
    destaque: "Tudo correto. E nada que te ajude a dormir.",
    paragrafos: [
      "O que falta não é informação. É alguém que já aceitou aquela proposta, já abriu mão daquela sociedade, já mudou de área aos 45, e sabe o que ninguém escreve: o que dói depois, o que parecia grande e não era, o que parecia pequeno e custou caro.",
    ],
    fecho: "Essa pessoa existe. Ela só não está acessível para você.",
    dadosTitulo: "O que ouvimos na nossa pesquisa",
    // Quais dados de pesquisa.ts aparecem neste bloco, na ordem.
    dadosIds: [
      "decisao-dificil",
      "usou-ia",
      "lacuna-vivencia",
      "encontrou-vivencia",
    ],
  },

  // Faixas de destaque entre as seções: uma frase curta, em letras grandes.
  faixas: {
    vivencia: "Ninguém escreve o que dói depois. Quem viveu, conta.",
  },

  ctaFinal: {
    titulo: "Você não precisa decidir sozinho.",
    texto:
      "Conte a decisão que está tirando o seu sono. Nada é cobrado, e o que você escrever fica em sigilo.",
    cta: "Quero conversar com alguém",
  },

  pesquisa: {
    // Acompanha todo percentual exibido. Obrigatório.
    notaBase:
      "Pesquisa própria do grupo, {data}. Base: {n} respondentes. A amostra é pequena e exploratória.",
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
    exemplo: {
      rotulo: "Exemplo ilustrativo de justificativa. Não é um caso real.",
      texto:
        "Indicamos esta pessoa porque ela também recebeu, aos 40 e poucos anos, uma proposta para trocar um cargo de diretoria por sociedade em uma empresa menor. Aceitou, e saiu da sociedade três anos depois. Ela pode contar o que pesou na decisão e o que faria diferente.",
    },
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
      "O que você escreve no formulário de triagem é lido apenas pela curadoria e pelo conselheiro indicado.",
      "Você pode pedir a exclusão dos seus dados a qualquer momento.",
    ],
  },

  quemAconselha: {
    titulo: "Quem aconselha",
    paragrafos: [
      "Todo conselheiro passa por verificação de trajetória antes de entrar. Cada sessão é avaliada pelo usuário, e a avaliação afeta o nível do conselheiro dentro da plataforma. Quem para de entregar aderência perde o selo.",
    ],
    // Só aparece quando a base amostral do lado da oferta estiver em pesquisa.ts.
    paragrafoPesquisa:
      "Hoje, {percentual} dos profissionais experientes que ouvimos já são procurados informalmente por colegas mais novos. O SabIA não está criando essa oferta, está organizando o que já acontece de forma desestruturada.",
  },

  preco: {
    titulo: "Quanto deve custar?",
    paragrafos: [
      "Ainda não definimos. A faixa que estamos estudando é de R$ 249 a R$ 299 por sessão de 40 minutos, com uma faixa mais alta para conselheiros de alta liderança. Queremos ouvir você antes de decidir, e a pergunta está no formulário.",
    ],
  },

  caminhos: {
    titulo: "Três formas de participar",
    subtitulo:
      "Escolha a que descreve você. Nenhum cadastro gera cobrança ou compromisso.",
    // Aviso temporário da Fase 1. Sai quando os formulários entrarem.
    formularioEmBreve: "O formulário entra no ar em breve.",
    demanda: {
      titulo: "Tenho uma decisão para tomar",
      texto:
        "Conte a situação que você está enfrentando e diga quanto uma conversa dessas valeria para você.",
      cta: "Quero conversar com alguém",
    },
    mentor: {
      titulo: "Sou profissional experiente",
      texto:
        "Já vivi decisões difíceis e quero aconselhar quem está passando por algo parecido.",
      cta: "Quero aconselhar",
    },
    empresa: {
      rotulo: "Para empresas",
      titulo: "Quero levar para minha empresa",
      texto:
        "Conselheiros externos para as lideranças da sua empresa, indicados caso a caso. Peça uma conversa de 20 minutos com o grupo.",
      cta: "Pedir uma conversa",
    },
  },

  faq: {
    titulo: "Perguntas frequentes",
  },

  rodape: {
    privacidade:
      "Seus dados são usados apenas nesta pesquisa e para falar com você sobre o projeto. Não são vendidos nem compartilhados.",
    encarregado: "Encarregado de dados:",
  },

  // Avisos que só aparecem em desenvolvimento, nunca em produção.
  dev: {
    pendente: "PENDENTE: confirmar com o grupo",
    baseAmostral:
      "Falta a base amostral em content/pesquisa.ts. Este trecho com percentuais não aparece em produção até ela ser preenchida.",
    emailEncarregado:
      "Falta o e-mail do encarregado de dados em content/site.ts.",
  },
} as const;
