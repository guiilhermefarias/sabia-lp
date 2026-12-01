import { copy } from "@/content/copy";
import { deskResearch, type EvidenciaId } from "@/content/desk-research";
import { bases, campoPesquisa, type BaseId } from "@/content/pesquisa";
import { preencher } from "@/lib/formatar";
import { Icone } from "@/components/ui/Icone";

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
      className={`flex items-start gap-2 text-[0.9rem] leading-snug font-medium ${
        sobreEscuro ? "text-fundo" : "text-tinta-suave"
      }`}
    >
      <span
        className={`mt-px shrink-0 ${sobreEscuro ? "text-ambar-claro" : "text-petroleo"}`}
      >
        <Icone nome={origem.tipo === "pesquisa" ? "grafico" : "estudo"} tamanho={18} />
      </span>
      {texto}
    </p>
  );
}
