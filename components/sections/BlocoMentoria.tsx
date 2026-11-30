import { copy } from "@/content/copy";
import { deskResearch, ressalvaMentoria } from "@/content/desk-research";
import { valoresCopy } from "@/lib/dados";
import { formatarInteiro, preencher } from "@/lib/formatar";
import { GrupoNumeros } from "@/components/ui/BigNumber";
import { FonteDado } from "@/components/ui/FonteDado";
import { Secao } from "@/components/ui/Secao";

// Bloco 4: o valor da mentoria. Prepara o caminho corporativo.
// As fontes são de nível 5, então a origem aparece dentro do próprio bloco.
export function BlocoMentoria() {
  const { blocoMentoria } = copy;
  const numeros = deskResearch.E4.numeros;
  return (
    <Secao
      id="valor-da-mentoria"
      titulo={copy.blocoMentoriaTitulo}
      largura="larga"
      fundo="superficie"
    >
      <GrupoNumeros
        origem={{ tipo: "desk", id: "E4" }}
        itens={blocoMentoria.itens.map((item) => ({
          numero: formatarInteiro(numeros[item.numero]),
          frase: item.frase,
        }))}
      />

      <div className="mt-10 max-w-2xl space-y-4">
        <p className="text-lg">{preencher(blocoMentoria.reforco, valoresCopy)}</p>
        <FonteDado origem={{ tipo: "desk", id: "E1" }} />
        <FonteDado origem={{ tipo: "desk", id: "E5" }} />
        <p className="border-linha bg-fundo border p-5">
          <strong>{copy.fontes.ressalva}</strong> {ressalvaMentoria}
        </p>
      </div>
    </Secao>
  );
}
