// Todo o conteúdo do protótipo navegável (Entregável 04).
//
// Regras:
// - Tudo aqui é exemplo ilustrativo. Os nomes dos conselheiros são fictícios
//   e aparecem marcados como tal. Nunca tire essa marcação nem o selo.
// - {precoMin}, {precoMax}, {repasseMin} e {repasseMax} vêm de content/planos.ts.
// - O texto "Por que indicamos" precisa parecer escrito por uma pessoa e
//   sempre se ligar ao que o usuário descreveu na primeira tela.

export const prototipo = {
  secao: {
    titulo: "Veja como seria, tela por tela.",
    intro:
      "Uma demonstração clicável da conversa, do pedido ao depois. Nada do que você digitar aqui é enviado.",
  },
  selo: "Demonstração. Perfis e conteúdos são exemplos ilustrativos.",
  seloRetrato: "Exemplo ilustrativo",
  nomeFicticio: "nome fictício",
  regiao: "Protótipo navegável do SabIA",
  rotuloLados: "Perspectiva",
  lados: {
    decide: "Pelo lado de quem decide",
    aconselha: "Pelo lado de quem aconselha",
  },
  controles: {
    voltar: "Voltar",
    reiniciar: "Recomeçar",
    progresso: "Tela {atual} de {total}",
    teclado: "Você também pode navegar pelas setas do teclado.",
    passos: "Telas da demonstração",
  },

  decide: {
    // Nome curto de cada tela, usado na lista ao lado do aparelho.
    passos: [
      "Descrever a decisão",
      "A curadoria trabalhando",
      "As duas indicações",
      "Agendar",
      "A sessão",
      "Depois",
    ],
    descrever: {
      titulo: "Qual decisão você precisa tomar?",
      ajuda: "Conte a situação, não o cargo de quem você procura.",
      rotuloTexto: "Sua decisão",
      exemplo:
        "Recebi uma proposta para sair de uma multinacional onde estou há 11 anos e virar sócio minoritário de uma empresa de 30 pessoas. Ganho menos nos primeiros dois anos e assumo risco. Tenho duas semanas para responder.",
      // A categoria é reconhecida pelo texto: conta quantas palavras-chave
      // de cada uma aparecem. Em empate, vale a que vem primeiro na lista.
      // Escreva as palavras em minúsculas e sem acento.
      rotuloCategoria: "Categoria identificada",
      trocarCategoria: "Trocar",
      rotuloTrocar: "Escolha a categoria",
      categoriaPadrao: "Outra",
      categorias: [
        {
          nome: "Sociedade",
          palavras: ["socio", " socia ", "sociedade", "minoritari", "cotas", "participacao societaria"],
        },
        {
          nome: "Transição de área",
          palavras: ["mudar de area", "transicao", "outra area", "nova area", "mudar de profissao", "recomecar"],
        },
        {
          nome: "Negócio próprio",
          palavras: ["abrir", "empreender", "meu negocio", "negocio proprio", "franquia", "minha empresa", "cnpj", "loja"],
        },
        {
          nome: "Gestão de pessoas",
          palavras: ["equipe", "meu time", "demitir", "liderar", "lideranca", "gestor", "subordinad", "conflito"],
        },
        {
          nome: "Vida pessoal com reflexo profissional",
          palavras: ["familia", "filho", "filha", "casamento", "divorcio", "marido", "esposa", "mudar de cidade", "mudar de pais", "saude"],
        },
        {
          nome: "Carreira",
          palavras: ["proposta", "emprego", "promocao", "demissao", "cargo", "salario", "carreira", "multinacional"],
        },
        { nome: "Outra", palavras: [] },
      ],
      rotuloUrgencia: "Quando você precisa decidir?",
      urgencias: ["Em até duas semanas", "Em até um mês", "Sem prazo definido"],
      avancar: "Enviar para a curadoria",
    },
    curadoria: {
      titulo: "Uma pessoa está lendo o seu caso.",
      ajuda: "Não é um algoritmo de busca. É alguém da curadoria.",
      etapas: [
        "Lendo sua descrição",
        "Procurando quem viveu a transição de executivo para sócio minoritário",
        "Verificando disponibilidade nos próximos dias",
        "Preparando a justificativa de cada indicação",
      ],
      pronto: "Suas indicações estão prontas.",
      avancar: "Ver as indicações",
      pular: "Pular",
    },
    indicacoes: {
      titulo: "Duas pessoas que viveram algo equivalente.",
      ajuda: "A curadoria explica, por escrito, por que cada uma.",
      porQue: "Por que indicamos",
      escolher: "Conversar com {nome}",
      conselheiros: [
        {
          id: "conselheira",
          retrato: "retratoConselheira",
          nome: "Helena M.",
          trajetoria:
            "Duas décadas em multinacional de bens de consumo. Saiu como diretora para ser sócia minoritária de uma empresa de 40 pessoas.",
          porQue:
            "Você escreveu que ganharia menos nos dois primeiros anos e assumiria risco. Helena fez essa mesma conta e pode contar o que pesou de verdade depois que o salário caiu. Ela também negociou o acordo de sócios com prazo curto, como o seu.",
        },
        {
          id: "conselheiro",
          retrato: "retratoConselheiro",
          nome: "Roberto A.",
          trajetoria:
            "Executivo financeiro por quinze anos. Entrou como sócio minoritário em uma empresa familiar e saiu três anos depois.",
          porQue:
            "Indicamos de propósito alguém para quem não deu certo. Roberto aceitou uma proposta parecida com a sua e hoje sabe o que deveria ter perguntado antes de assinar. Com duas semanas para responder, as perguntas dele podem valer mais que um conselho.",
        },
      ],
    },
    agendar: {
      titulo: "Escolha um horário com {nome}.",
      ajuda: "Sessão de 40 minutos, por vídeo.",
      dias: [
        { dia: "Terça", horarios: ["9h00", "14h30", "19h00"] },
        { dia: "Quarta", horarios: ["8h00", "12h00", "18h30"] },
        { dia: "Quinta", horarios: ["10h00", "16h00", "20h00"] },
      ],
      rotuloValor: "Valor da sessão",
      valor: "{precoMin} a {precoMax}",
      garantia:
        "Você paga antes da sessão e o conselheiro recebe depois. Sem aderência, você não paga.",
      avancar: "Confirmar horário",
    },
    sessao: {
      titulo: "Sua conversa com {nome}",
      cronometro: "40:00",
      rotuloCronometro: "Tempo de sessão",
      voce: "Você",
      confidencial: "Conversa confidencial. Esta sessão não é gravada.",
      roteiroTitulo: "Para abrir a conversa",
      roteiro: [
        "O que você faria diferente se voltasse ao dia da decisão?",
        "O que pesou mais depois: o dinheiro, o risco ou a relação com os sócios?",
        "O que eu deveria perguntar antes de responder?",
      ],
      rotuloNotas: "Suas anotações (só você vê)",
      notasExemplo: "",
      avancar: "Encerrar a sessão",
    },
    depois: {
      titulo: "A conversa teve aderência com o que você descreveu?",
      ajuda: "Perguntamos aderência, não satisfação. É isso que mantém o selo do conselheiro.",
      opcoes: [
        { id: "sim", texto: "Sim", retorno: "Obrigado. A avaliação conta para o nível do conselheiro." },
        { id: "parte", texto: "Em parte", retorno: "Obrigado. A curadoria vai ler a sua avaliação." },
        { id: "nao", texto: "Não", retorno: "Sem aderência, você não paga por esta sessão." },
      ],
      resumoTitulo: "Resumo da sua conversa",
      resumo: [
        "Pedir o acordo de sócios por escrito antes de responder.",
        "Simular dois anos com a renda menor, mês a mês.",
        "Perguntar como um sócio minoritário sai, e por quanto.",
      ],
      salvar: "Salvar resumo",
      salvo: "Resumo salvo",
      novaSessao: "Marcar outra conversa",
      ctaTitulo: "Tem uma decisão assim pela frente?",
      cta: "Quero conversar com alguém",
    },
  },

  aconselha: {
    passos: ["Convite recebido", "Aceitar ou recusar", "Depois da sessão"],
    convite: {
      titulo: "A curadoria pensou em você para um caso.",
      ajuda: "Você não precisou procurar ninguém. O caso veio até você.",
      casoTitulo: "O caso, sem identificar a pessoa",
      caso:
        "Executivo há 11 anos em uma multinacional avalia virar sócio minoritário de uma empresa de 30 pessoas. Ganharia menos nos dois primeiros anos. Tem duas semanas para responder.",
      porQueTitulo: "Por que você",
      porQue:
        "Você fez essa mesma transição e negociou um acordo de sócios com prazo curto. É a experiência que essa pessoa precisa ouvir antes de responder.",
      avancar: "Ver horários e repasse",
    },
    aceitar: {
      titulo: "Aceita esta conversa?",
      ajuda: "Uma sessão de 40 minutos, por vídeo.",
      rotuloHorarios: "Horários pedidos pela pessoa",
      horarios: ["Terça, 19h00", "Quarta, 12h00", "Quinta, 16h00"],
      repasseTitulo: "Seu repasse",
      repasse: "De {repasseMin} a {repasseMax} do valor da sessão, creditado depois da conversa.",
      aceitar: "Aceitar o convite",
      recusar: "Recusar",
      recusado: "Convite recusado. A curadoria indica outra pessoa para o caso.",
    },
    depois: {
      titulo: "A pessoa confirmou a aderência.",
      ajuda: "É essa avaliação, e não uma nota de simpatia, que conta para você.",
      itens: [
        { titulo: "Avaliação recebida", texto: "A conversa teve aderência com o caso descrito." },
        { titulo: "Nível e selo", texto: "Seu selo de conselheiro verificado foi mantido." },
        { titulo: "Repasse creditado", texto: "De {repasseMin} a {repasseMax} do valor da sessão." },
      ],
      ctaTitulo: "Já foi procurado para dar conselho?",
      cta: "Quero aconselhar",
    },
  },
} as const;
