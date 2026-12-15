// Texto do aviso de privacidade (/privacidade).
//
// Regras:
// - Todo o texto da página fica aqui, nunca dentro dos componentes.
// - As tabelas de "quais dados coletamos" são montadas a partir de
//   content/formularios.ts, para listar exatamente os campos que existem.
//   Se um campo entrar ou sair de um formulário, a tabela muda junto.
// - O e-mail de contato vem de content/site.ts (emailEncarregado).
//   Enquanto ele for null, a página mostra o aviso abaixo em "contatoPendente".
//
// RASCUNHO INCOMPLETO: só as seções "a" e "b" estão escritas. As demais
// dependem do restante da especificação do grupo.

export const privacidade = {
  titulo: "Aviso de privacidade",
  intro:
    "Esta página explica quem recebe os dados que você informa nos formulários do SabIA e quais dados são esses.",

  responsaveis: {
    titulo: "Quem é responsável pelos dados",
    texto:
      "Os dados são recebidos e guardados por quatro alunos do MBA em AI Leadership da FIAP, que conduzem este projeto:",
    nomes: ["Aline Roldão", "Eduardo Galvão", "Guilherme Farias", "Marcelo Suzuki"],
    semEmpresa:
      "Não existe empresa constituída. O SabIA é um projeto acadêmico em fase de validação, sem operação comercial: nada é vendido nem cobrado.",
    contato: "Para falar com o grupo sobre os seus dados, escreva para",
    contatoPendente:
      "O e-mail de contato do grupo está sendo definido e será publicado aqui.",
  },

  dados: {
    titulo: "Quais dados coletamos",
    texto:
      "Coletamos apenas o que você escreve nos formulários e alguns dados técnicos da visita. Não pedimos CPF, telefone, endereço nem dados de pagamento.",
    colunas: { campo: "Campo", preenchimento: "Preenchimento" },
    obrigatorio: "Obrigatório",
    opcional: "Opcional",
    consentimento: "Sua concordância com este uso",
    // Título de cada tabela, por formulário.
    formularios: {
      decisao: "Formulário de quem tem uma decisão",
      conselheiro: "Formulário de quem quer aconselhar",
      empresa: "Formulário de empresas",
    },
    automaticos: {
      titulo: "Dados gravados automaticamente com cada cadastro",
      itens: [
        "Data e hora do envio e da sua concordância.",
        "O botão da página que levou você ao formulário.",
        "Um identificador anônimo da visita, criado no seu navegador e apagado quando a aba fecha.",
        "A origem da visita, quando existe: o site de onde você veio e as marcações de campanha do link (UTM).",
      ],
      ip: "Seu endereço IP não é guardado. Para barrar envios automáticos em massa, guardamos por tempo limitado apenas um código embaralhado derivado dele, que não permite recuperar o endereço original.",
    },
  },
} as const;
