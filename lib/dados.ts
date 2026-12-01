import { deskResearch } from "@/content/desk-research";
import { pesquisa, type DadoPesquisaId } from "@/content/pesquisa";
import { precos } from "@/content/planos";
import {
  formatarInteiro,
  formatarPercentual,
  formatarReais,
} from "@/lib/formatar";

// Valores que preenchem os trechos entre chaves da copy.
// É por aqui que todo número chega ao texto: nenhum é escrito à mão.
const daPesquisa = Object.fromEntries(
  (Object.keys(pesquisa) as DadoPesquisaId[]).map((id) => [
    id,
    formatarPercentual(pesquisa[id].valor),
  ]),
) as Record<DadoPesquisaId, string>;

export const valoresCopy: Record<string, string> = {
  ...daPesquisa,
  g7Antes: formatarInteiro(deskResearch.G7.numeros.antes),
  g7Depois: formatarInteiro(deskResearch.G7.numeros.depois),
  e1Sobreviveram: formatarInteiro(deskResearch.E1.numeros.sobreviveram),
  e5Fracassaram: formatarInteiro(deskResearch.E5.numeros.fracassaram),
  precoMin: formatarReais(precos.sessaoMinimo),
  precoMax: formatarReais(precos.sessaoMaximo),
  repasseMin: formatarInteiro(precos.repasseMinimo),
  repasseMax: formatarInteiro(precos.repasseMaximo),
};

export function numeroPesquisa(id: DadoPesquisaId): string {
  return daPesquisa[id];
}
