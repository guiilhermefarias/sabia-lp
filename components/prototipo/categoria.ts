import { prototipo } from "@/content/prototipo";

const { categorias, categoriaPadrao } = prototipo.decide.descrever;

export type CenarioId = keyof typeof prototipo.cenarios;

// Deixa o texto em minúsculas e sem acento, para comparar com as palavras-chave.
function simplificar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

// Reconhece a categoria da decisão pelo que a pessoa escreveu.
// É uma regra simples de palavras-chave, feita no próprio navegador:
// não usa inteligência artificial e não envia o texto a lugar nenhum.
export function identificarCategoria(texto: string): string {
  const limpo = ` ${simplificar(texto)} `;
  let melhor: string = categoriaPadrao;
  let pontos = 0;
  for (const categoria of categorias) {
    const achadas = categoria.palavras.filter((palavra) =>
      limpo.includes(palavra),
    ).length;
    if (achadas > pontos) {
      pontos = achadas;
      melhor = categoria.nome;
    }
  }
  return melhor;
}

// Qual cenário de exemplo mostrar para uma categoria.
export function cenarioDaCategoria(nome: string): CenarioId {
  const categoria = categorias.find((opcao) => opcao.nome === nome);
  return categoria ? categoria.cenario : "sociedade";
}

export function temaReconhecido(nome: string): boolean {
  return nome !== categoriaPadrao;
}
