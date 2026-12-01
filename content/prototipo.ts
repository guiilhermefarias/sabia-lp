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
  // Seção no alto da página que mostra os seis perfis de exemplo.
  // O título não pode dizer "nossos conselheiros": eles são fictícios.
  vitrine: {
    titulo: "Quem você pode encontrar aqui.",
    intro:
      "Gente que já tomou a decisão que você está tomando. Estes são perfis de exemplo, para mostrar o tipo de trajetória que a curadoria procura.",
    cta: "Ver uma indicação na prática",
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
          cenario: "sociedade",
          palavras: ["socio", " socia ", "sociedade", "minoritari", "cotas", "participacao societaria"],
        },
        {
          nome: "Transição de área",
          cenario: "transicao",
          palavras: ["mudar de area", "transicao", "outra area", "nova area", "mudar de profissao", "recomecar"],
        },
        {
          nome: "Negócio próprio",
          cenario: "negocio",
          palavras: ["abrir", "empreender", "meu negocio", "negocio proprio", "franquia", "minha empresa", "cnpj", "loja"],
        },
        {
          nome: "Gestão de pessoas",
          cenario: "gestao",
          palavras: ["equipe", "meu time", "demitir", "liderar", "lideranca", "gestor", "subordinad", "conflito"],
        },
        {
          nome: "Vida pessoal com reflexo profissional",
          cenario: "pessoal",
          palavras: ["familia", "filho", "filha", "casamento", "divorcio", "marido", "esposa", "mudar de cidade", "mudar de pais", "saude"],
        },
        {
          nome: "Carreira",
          cenario: "carreira",
          palavras: ["proposta", "emprego", "promocao", "demissao", "cargo", "salario", "carreira", "multinacional"],
        },
        // Tema não reconhecido: a demonstração mostra o cenário de sociedade
        // e avisa a pessoa (ver indicacoes.avisoExemplo).
        { nome: "Outra", cenario: "sociedade", palavras: [] },
      ],
      rotuloUrgencia: "Quando você precisa decidir?",
      urgencias: ["Em até duas semanas", "Em até um mês", "Sem prazo definido"],
      avancar: "Enviar para a curadoria",
    },
    curadoria: {
      titulo: "Uma pessoa está lendo o seu caso.",
      ajuda: "Não é um algoritmo de busca. É alguém da curadoria.",
      // A segunda etapa vem do cenário (campo "procurando").
      etapaLendo: "Lendo sua descrição",
      etapasFinais: [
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
      avisoExemplo:
        "Não reconhecemos o tema da sua decisão. Para a demonstração, mostramos um exemplo de sociedade.",
    },
    agendar: {
      titulo: "Escolha um horário com {nome}",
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
      rotuloNotas: "Suas anotações (só você vê)",
      notasExemplo: "",
      avancar: "Encerrar a sessão",
    },
    depois: {
      titulo: "A conversa teve aderência com o que você descreveu?",
      ajuda:
        "Aderência é o conselheiro ter vivido algo equivalente ao que você descreveu. Não perguntamos se a decisão ficou resolvida.",
      opcoes: [
        { id: "sim", texto: "Sim", retorno: "Obrigado. A avaliação conta para o nível do conselheiro." },
        { id: "parte", texto: "Em parte", retorno: "Obrigado. A curadoria vai ler a sua avaliação." },
        {
          id: "nao",
          texto: "Não",
          retorno:
            "Registrado. A curadoria compara a conversa com a justificativa da indicação e, sem aderência, devolve o valor.",
        },
      ],
      resumoTitulo: "Resumo da sua conversa",
      salvar: "Salvar resumo",
      salvo: "Resumo salvo",
      novaSessao: "Marcar outra conversa",
      ctaTitulo: "Tem uma decisão assim pela frente?",
      cta: "Quero conversar com alguém",
    },
  },

  // -------------------------------------------------------------------
  // A base de conselheiros da demonstração. Todos são fictícios.
  // Cada um aparece em dois cenários, com a mesma trajetória.
  // -------------------------------------------------------------------
  conselheiros: {
    helena: {
      retrato: "retratoHelena",
      nome: "Helena M.",
      trajetoria:
        "Duas décadas em multinacional de bens de consumo. Saiu como diretora para ser sócia minoritária de uma empresa de 40 pessoas.",
    },
    roberto: {
      retrato: "retratoRoberto",
      nome: "Roberto A.",
      trajetoria:
        "Executivo financeiro por quinze anos. Entrou como sócio minoritário em uma empresa familiar e saiu três anos depois.",
    },
    claudia: {
      retrato: "retratoClaudia",
      nome: "Cláudia R.",
      trajetoria:
        "Engenheira por catorze anos. Mudou para a área de pessoas aos 41 e chegou a diretora.",
    },
    marcos: {
      retrato: "retratoMarcos",
      nome: "Marcos T.",
      trajetoria:
        "Doze anos como gerente comercial. Saiu para abrir uma rede de três lojas e fechou uma delas.",
    },
    sonia: {
      retrato: "retratoSonia",
      nome: "Sônia P.",
      trajetoria:
        "Executiva de operações. Recusou uma expatriação e, anos depois, mudou de cidade com os filhos para assumir uma diretoria.",
    },
    antonio: {
      retrato: "retratoAntonio",
      nome: "Antônio L.",
      trajetoria:
        "Vinte e cinco anos na indústria, de supervisor a diretor de operações. Conduziu o fechamento de uma fábrica e depois mudou de área.",
    },
  },

  // -------------------------------------------------------------------
  // Um cenário por categoria. O protótipo mostra o cenário da categoria
  // identificada na primeira tela. Para cada um:
  // - procurando: a segunda etapa da curadoria;
  // - indicacoes: dois conselheiros e o "Por que indicamos" de cada um;
  // - roteiro: três perguntas para abrir a sessão;
  // - resumo: três pontos do resumo final.
  // -------------------------------------------------------------------
  cenarios: {
    sociedade: {
      procurando:
        "Procurando quem viveu a transição de executivo para sócio minoritário",
      indicacoes: [
        {
          conselheiro: "helena",
          porQue:
            "Você escreveu que ganharia menos nos dois primeiros anos e assumiria risco. Helena fez essa mesma conta e pode contar o que pesou de verdade depois que o salário caiu. Ela também negociou o acordo de sócios com prazo curto, como o seu.",
        },
        {
          conselheiro: "roberto",
          porQue:
            "Indicamos de propósito alguém para quem não deu certo. Roberto aceitou uma proposta parecida com a sua e hoje sabe o que deveria ter perguntado antes de assinar. Com pouco tempo para responder, as perguntas dele podem valer mais que um conselho.",
        },
      ],
      roteiro: [
        "O que você faria diferente se voltasse ao dia da decisão?",
        "O que pesou mais depois: o dinheiro, o risco ou a relação com os sócios?",
        "O que eu deveria perguntar antes de responder?",
      ],
      resumo: [
        "Pedir o acordo de sócios por escrito antes de responder.",
        "Simular dois anos com a renda menor, mês a mês.",
        "Perguntar como um sócio minoritário sai, e por quanto.",
      ],
    },
    carreira: {
      procurando:
        "Procurando quem já aceitou, e quem já recusou, uma proposta de carreira",
      indicacoes: [
        {
          conselheiro: "marcos",
          porQue:
            "Marcos passou doze anos na mesma empresa antes de sair. Ele pode contar o que pesou na hora de trocar o certo pelo incerto, e o que só ficou claro um ano depois.",
        },
        {
          conselheiro: "sonia",
          porQue:
            "Sônia já disse não a uma proposta que parecia irrecusável, e depois disse sim a outra. Indicamos porque ela conhece os dois lados dessa escolha.",
        },
      ],
      roteiro: [
        "O que você sabe hoje que não sabia no dia em que respondeu?",
        "O que pesou mais depois: o dinheiro, o cargo ou as pessoas?",
        "Que pergunta eu deveria fazer antes de responder?",
      ],
      resumo: [
        "Listar o que eu perco se ficar, não só o que ganho se for.",
        "Conversar com alguém que já saiu dessa empresa.",
        "Pedir a proposta por escrito, com prazo para responder.",
      ],
    },
    negocio: {
      procurando: "Procurando quem já largou o emprego para abrir um negócio",
      indicacoes: [
        {
          conselheiro: "marcos",
          porQue:
            "Marcos abriu três lojas depois de anos como gerente, e fechou uma. Ele pode contar quanto tempo o dinheiro durou de verdade e o que faria diferente no primeiro ano.",
        },
        {
          conselheiro: "roberto",
          porQue:
            "Roberto viu um negócio por dentro, como sócio, e saiu. Indicamos porque ele sabe quais números olhar antes de colocar dinheiro e nome em uma empresa.",
        },
      ],
      roteiro: [
        "Quanto tempo levou até o negócio pagar as suas contas?",
        "O que você subestimou no primeiro ano?",
        "Qual foi o sinal de que era hora de insistir, ou de parar?",
      ],
      resumo: [
        "Calcular quantos meses consigo viver sem retirada.",
        "Testar a ideia em tamanho pequeno antes de pedir demissão.",
        "Definir de antemão o ponto em que eu paro.",
      ],
    },
    transicao: {
      procurando: "Procurando quem mudou de área com a carreira já avançada",
      indicacoes: [
        {
          conselheiro: "claudia",
          porQue:
            "Cláudia trocou a engenharia pela área de pessoas aos 41. Ela pode contar como foi voltar a ser iniciante e quanto tempo levou para ser levada a sério.",
        },
        {
          conselheiro: "antonio",
          porQue:
            "Antônio saiu da indústria depois de 25 anos. Indicamos porque ele fez a mudança mais tarde que a maioria e sabe o que da experiência antiga continua valendo.",
        },
      ],
      roteiro: [
        "Como foi voltar a ser iniciante?",
        "O que da carreira anterior você aproveitou, e o que precisou largar?",
        "Quanto tempo levou até a renda voltar ao que era?",
      ],
      resumo: [
        "Conversar com três pessoas que já trabalham na área nova.",
        "Fazer um projeto pequeno na área antes de sair.",
        "Planejar um ano com renda menor.",
      ],
    },
    gestao: {
      procurando:
        "Procurando quem já conduziu uma decisão difícil sobre pessoas",
      indicacoes: [
        {
          conselheiro: "claudia",
          porQue:
            "Cláudia chegou a diretora de pessoas e já esteve dos dois lados de uma conversa difícil. Ela pode dizer o que funciona, e o que só piora, quando a decisão envolve alguém próximo.",
        },
        {
          conselheiro: "antonio",
          porQue:
            "Antônio conduziu o fechamento de uma fábrica. Indicamos porque ele sabe o que se carrega depois de uma decisão dessas, e como tomá-la com respeito.",
        },
      ],
      roteiro: [
        "Como você conduziu a conversa mais difícil que já teve com alguém da equipe?",
        "O que você faria diferente hoje?",
        "Como ficou a equipe depois?",
      ],
      resumo: [
        "Separar o que é desempenho do que é relação pessoal.",
        "Preparar a conversa por escrito antes de marcar.",
        "Pensar no que dizer à equipe no dia seguinte.",
      ],
    },
    pessoal: {
      procurando:
        "Procurando quem já tomou uma decisão de trabalho que mexia com a família",
      indicacoes: [
        {
          conselheiro: "sonia",
          porQue:
            "Sônia recusou uma mudança de país por causa da família e, anos depois, mudou de cidade com os filhos. Ela pode contar como cada escolha pesou em casa.",
        },
        {
          conselheiro: "helena",
          porQue:
            "Helena trocou um salário alto por uma sociedade com renda menor, com a família contando com ela. Indicamos porque ela sabe como ter essa conversa em casa antes de decidir.",
        },
      ],
      roteiro: [
        "Como você levou essa conversa para dentro de casa?",
        "O que a sua família sentiu que você não esperava?",
        "Do que você se arrepende, e do que não?",
      ],
      resumo: [
        "Conversar em casa antes de responder, não depois.",
        "Listar o que muda na rotina de cada pessoa.",
        "Combinar um prazo para reavaliar a decisão.",
      ],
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
