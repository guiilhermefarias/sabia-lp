// Dados do projeto, contatos e flags.
// Regra: onde faltar um dado real, o valor é null e fica marcado como PENDENTE.
// Nunca preencha com um valor inventado.

export const site = {
  nome: "SabIA",
  descricao:
    "Antes de decidir, converse com quem já passou por isso. Projeto em validação.",

  // PENDENTE: confirmar com o grupo
  emailEncarregado: null as string | null,

  // Contato manual: o grupo responde por e-mail a cada lead corporativo.
  linkAgendamento: null as string | null,

  // O projeto ainda não tem LinkedIn nem site próprio.
  linkedin: null as string | null,

  vinculoAcademico:
    "Projeto acadêmico em fase de validação, vinculado ao MBA em AI Leadership da FIAP, sem operação comercial.",
} as const;

// Indexação por buscadores fica desligada até o grupo liberar.
export const permiteIndexacao =
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
