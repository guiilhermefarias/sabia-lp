// Texto da página /excluir-dados.
// {prazo} é preenchido com o prazo de resposta de content/site.ts.

export const origensExclusao = ["privacidade", "rodape", "direto"] as const;

export const exclusao = {
  titulo: "Excluir meus dados",
  intro:
    "Informe o e-mail que você usou no cadastro. Vamos localizar e apagar tudo o que estiver ligado a ele.",
  conferencia:
    "Por segurança, o pedido não apaga nada na hora: ele é conferido por uma pessoa do grupo antes da exclusão. Assim, ninguém consegue apagar o cadastro de outra pessoa só por saber o e-mail dela.",
  campo: "E-mail usado no cadastro",
  consentimento:
    "Concordo que o grupo use este e-mail apenas para localizar e excluir o meu cadastro.",
  erroConsentimento: "Marque a concordância para enviarmos o pedido.",
  enviar: "Pedir exclusão",
  enviando: "Enviando…",
  armadilha: "Não preencha este campo",
  prazo: "Respondemos em até {prazo} dias.",
  prazoPendente: "O prazo de resposta está em definição pelo grupo.",
  linkPrivacidade: "Ler o aviso de privacidade",
  recebido: {
    titulo: "Recebemos o seu pedido.",
    texto:
      "Uma pessoa do grupo vai conferir o pedido e excluir os dados ligados ao e-mail informado, se houver algum cadastro com ele.",
    voltar: "Voltar para a página",
  },
} as const;
