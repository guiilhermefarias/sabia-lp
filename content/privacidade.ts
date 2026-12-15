// Texto do aviso de privacidade (/privacidade).
//
// Regras:
// - Todo o texto da página fica aqui, nunca dentro dos componentes.
// - As tabelas de "quais dados coletamos" são montadas a partir das regras
//   de validação reais (lib/esquemas.ts): se um campo entrar ou sair de um
//   formulário, a tabela muda junto.
// - E-mail, prazos e região vêm de content/site.ts. Trechos entre chaves,
//   como {retencao}, são preenchidos com esses valores. Enquanto um valor
//   estiver pendente, a página mostra o texto "pendente" correspondente.
// - Ao mudar qualquer coisa aqui, atualize "atualizadoEm" em content/site.ts.
//
// RASCUNHO: o grupo revisa este texto antes da publicação.

export const privacidade = {
  titulo: "Aviso de privacidade",
  intro:
    "Esta página explica, em linguagem direta, o que fazemos com os dados que você informa nos formulários do SabIA.",
  atualizacao: "Última atualização: {data}.",

  responsaveis: {
    titulo: "Quem é responsável pelos dados",
    texto:
      "Os dados são recebidos e guardados por quatro alunos do MBA em AI Leadership da FIAP, que conduzem este projeto:",
    nomes: ["Aline Roldão", "Eduardo Galvão", "Guilherme Farias", "Marcelo Suzuki"],
    semEmpresa:
      "Não existe empresa constituída. O SabIA é um projeto acadêmico em fase de validação, sem operação comercial: nada é vendido nem cobrado.",
    contato: "Para falar com o grupo sobre os seus dados, escreva para",
    contatoPendente:
      "O e-mail de contato do grupo está em definição. Enquanto isso, use a página de exclusão de dados.",
  },

  dados: {
    titulo: "Quais dados coletamos",
    texto:
      "Coletamos apenas o que você escreve nos formulários e alguns dados técnicos da visita. Não pedimos CPF, telefone, endereço nem dados de pagamento.",
    colunas: { campo: "Campo", preenchimento: "Preenchimento" },
    obrigatorio: "Obrigatório",
    opcional: "Opcional",
    marcar: "Opcional (marcar ou não)",
    consentimento: "Sua concordância com este uso",
    formularios: {
      decisao: "Formulário de quem tem uma decisão",
      conselheiro: "Formulário de quem quer aconselhar",
      empresa: "Formulário de empresas",
      exclusao: "Pedido de exclusão de dados",
    },
    emailExclusao: "E-mail usado no cadastro",
    automaticos: {
      titulo: "Dados gravados automaticamente com cada cadastro",
      itens: [
        "Data e hora do envio e da sua concordância.",
        "O botão da página que levou você ao formulário.",
        "Um identificador anônimo da visita, criado no seu navegador e apagado quando a aba fecha.",
        "A origem da visita, quando existe: o site de onde você veio e as marcações de campanha do link (UTM).",
      ],
      ip: "Seu endereço IP não é guardado. Para barrar envios automáticos em massa, guardamos por até {horas} horas apenas um código embaralhado derivado dele, que não permite recuperar o endereço original.",
      semCookies:
        "A página não usa cookies. O identificador da visita fica só na memória da aba do seu navegador (sessionStorage) e não acompanha você em outros sites.",
    },
  },

  finalidade: {
    titulo: "Para que usamos",
    itens: [
      "Validar se e como o SabIA deve existir.",
      "Falar com você sobre o projeto.",
    ],
    nadaAlem: "Nada além disso.",
    naoFazemos:
      "Não vendemos os seus dados, não compartilhamos com terceiros para fins comerciais e não usamos para publicidade.",
  },

  baseLegal: {
    titulo: "Base legal",
    texto:
      "Tratamos os seus dados com base no seu consentimento, conforme o artigo 7º, inciso I, da Lei 13.709/2018 (LGPD). Você pode revogar esse consentimento a qualquer momento, sem nenhum prejuízo.",
  },

  onde: {
    titulo: "Onde os dados ficam",
    texto: "Duas empresas prestam serviço ao projeto e atuam como operadoras dos dados:",
    operadores: [
      {
        nome: "Supabase",
        texto: "Banco de dados onde os cadastros ficam guardados. Servidores em {regiaoBanco}.",
      },
      {
        nome: "Vercel",
        texto: "Hospeda a página e recebe o envio dos formulários antes de gravá-los no banco.",
      },
    ],
    transferencia:
      "As duas empresas têm sede nos Estados Unidos. Por isso, mesmo com o banco no Brasil, pode haver transferência internacional de dados, à qual você consente ao enviar o formulário (artigo 33, inciso VIII, da LGPD).",
    semEmail:
      "Não usamos serviço de envio de e-mail nem ferramenta de publicidade ou de rastreamento.",
  },

  retencao: {
    titulo: "Por quanto tempo guardamos",
    texto:
      "Guardamos os seus dados {retencao}. Ao final do projeto, todos os cadastros são excluídos.",
    pendente:
      "O prazo de guarda está em definição pelo grupo. Em qualquer caso, todos os cadastros são excluídos ao final do projeto.",
    antes: "Se você pedir a exclusão antes, ela é feita sem esperar esse prazo.",
  },

  direitos: {
    titulo: "Seus direitos",
    texto: "O artigo 18 da LGPD garante a você, a qualquer momento:",
    itens: [
      "Confirmar se tratamos dados seus.",
      "Acessar os dados que temos sobre você.",
      "Corrigir dados incompletos, inexatos ou desatualizados.",
      "Pedir a anonimização ou a exclusão dos seus dados.",
      "Pedir a portabilidade dos seus dados.",
      "Saber com quem os seus dados foram compartilhados.",
      "Revogar o seu consentimento.",
    ],
  },

  comoExercer: {
    titulo: "Como exercer esses direitos",
    excluir: "Para pedir a exclusão, use a página",
    linkExcluir: "Excluir meus dados",
    email: "Para os demais pedidos, escreva para",
    emailPendente:
      "Para os demais pedidos, o e-mail de contato do grupo está em definição e será publicado aqui.",
    prazo: "Respondemos em até {prazo} dias.",
    prazoPendente: "O prazo de resposta está em definição pelo grupo.",
    conferencia:
      "Todo pedido é conferido por uma pessoa do grupo antes de ser atendido.",
  },

  automatizada: {
    titulo: "Decisões automatizadas",
    texto:
      "Não tomamos nenhuma decisão automatizada com os seus dados e não fazemos perfilamento.",
  },

  menores: {
    titulo: "Menores de 18 anos",
    texto:
      "Esta página não se destina a menores de 18 anos. Se você tem menos de 18 anos, não envie os seus dados.",
  },
} as const;
