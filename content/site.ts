// Dados do projeto, contatos e flags.
// Regra: onde faltar um dado real, o valor é null e fica marcado como PENDENTE.
// Nunca preencha com um valor inventado.

export const site = {
  nome: "SabIA",
  descricao:
    "Antes de decidir, converse com quem já passou por isso. Projeto em validação.",

  // Provisório (decisão do Guilherme em 14/12/2026): e-mail pessoal dele,
  // até o grupo criar um endereço próprio do projeto.
  emailEncarregado: "guiilhermefarias@gmail.com" as string | null,

  // Contato manual: o grupo responde por e-mail a cada lead corporativo.
  linkAgendamento: null as string | null,

  // Privacidade (LGPD). Regra: nada aqui é inventado.
  // null = PENDENTE, a decidir pelo grupo. A página /privacidade mostra
  // "em definição" enquanto o valor for null.
  privacidade: {
    // Onde o banco (Supabase) guarda os dados. Conferido no painel do projeto.
    regiaoBanco: "São Paulo, Brasil",
    // Decisão do Guilherme em 14/12/2026. Frase completa, que entra depois
    // de "Guardamos os seus dados". Quando a data da banca for conhecida,
    // vale acrescentar: ", prevista para <mês e ano>".
    retencao: "até 30 dias depois da apresentação final do TCC" as string | null,
    // Prazo, em dias, para responder a pedidos (decisão de 14/12/2026).
    prazoRespostaDias: 15 as number | null,
    // O código embaralhado do IP (antirrobô) é apagado depois deste prazo.
    horasCodigoIp: 24,
    atualizadoEm: "14 de dezembro de 2026",
  },

  vinculoAcademico:
    "Projeto acadêmico em fase de validação, vinculado ao MBA em AI Leadership da FIAP, sem operação comercial.",
} as const;

// Indexação por buscadores fica desligada até o grupo liberar.
export const permiteIndexacao =
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
