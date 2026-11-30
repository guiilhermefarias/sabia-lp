import { copy } from "@/content/copy";
import { deskResearch, type EvidenciaId } from "@/content/desk-research";
import { bases, campoPesquisa, type BaseId } from "@/content/pesquisa";
import { preencher } from "@/lib/formatar";

export type OrigemDado =
  | { tipo: "pesquisa"; base: BaseId }
  | { tipo: "desk"; id: EvidenciaId };

type Props = {
  origem: OrigemDado;
  sobreEscuro?: boolean;
};

// Crédito padronizado de fonte. O texto nunca é escrito à mão numa seção:
// vem de pesquisa.ts (com base amostral e data) ou de desk-research.ts
// (com a natureza da fonte quando o nível é 4 ou 5).
export function FonteDado({ origem, sobreEscuro = false }: Props) {
  let texto: string;
  if (origem.tipo === "pesquisa") {
    texto = preencher(copy.fontes.pesquisa, {
      base: bases[origem.base].descricao,
      data: campoPesquisa.data,
    });
  } else {
    const evidencia = deskResearch[origem.id];
    texto = preencher(copy.fontes.desk, { fonte: evidencia.fonte });
    if (evidencia.nivel === 4 || evidencia.nivel === 5) {
      texto += ` ${copy.fontes.natureza[evidencia.nivel]}`;
    }
  }
  return (
    <p
      className={`text-[0.9rem] leading-snug ${
        sobreEscuro ? "text-fundo" : "text-tinta-suave"
      }`}
    >
      {texto}
    </p>
  );
}
