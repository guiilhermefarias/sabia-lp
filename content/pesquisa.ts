// Dados da pesquisa primária do grupo.
// Regra inegociável: nenhum percentual vai ao ar sem base amostral e data.
// Enquanto a base for null, a página esconde os números em produção
// e mostra um aviso de pendência em desenvolvimento.

export type Lado = "demanda" | "oferta";

export type DadoPesquisa = {
  id: string;
  descricao: string;
  percentual: number;
  lado: Lado;
};

export const pesquisa = {
  data: "agosto de 2026",

  // PENDENTE: confirmar com o grupo (número de respondentes de cada formulário)
  base: {
    demanda: null,
    oferta: null,
  } as Record<Lado, number | null>,

  dados: [
    {
      id: "decisao-dificil",
      descricao: "Enfrentaram uma decisão difícil nos últimos 12 meses",
      percentual: 95.8,
      lado: "demanda",
    },
    {
      id: "usou-ia",
      descricao: "Recorreram à IA para ajudar nessa decisão",
      percentual: 66.7,
      lado: "demanda",
    },
    {
      id: "lacuna-vivencia",
      descricao:
        "De quem usou IA, apontou falta de experiência vivida como lacuna",
      percentual: 63.2,
      lado: "demanda",
    },
    {
      id: "encontrou-vivencia",
      descricao: "Encontraram alguém com vivência real no tema",
      percentual: 33.3,
      lado: "demanda",
    },
    {
      id: "pagou-orientacao",
      descricao: "Pagaram por alguma orientação nos últimos 2 anos",
      percentual: 58.3,
      lado: "demanda",
    },
    {
      id: "pagou-mentoria",
      descricao: "Pagaram especificamente por consultoria ou mentoria",
      percentual: 16.7,
      lado: "demanda",
    },
    {
      id: "procurado-informalmente",
      descricao:
        "Profissionais experientes que já são procurados informalmente",
      percentual: 87.5,
      lado: "oferta",
    },
  ] satisfies DadoPesquisa[],
};

export function baseDisponivel(lado: Lado): boolean {
  return pesquisa.base[lado] !== null;
}
