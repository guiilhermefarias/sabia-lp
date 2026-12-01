import { copy } from "@/content/copy";
import { deskResearch, ressalvaMentoria } from "@/content/desk-research";
import { valoresCopy } from "@/lib/dados";
import { formatarInteiro, preencher } from "@/lib/formatar";
import { GrupoNumeros } from "@/components/ui/BigNumber";
import { Cartao } from "@/components/ui/Cartao";
import { FonteDado } from "@/components/ui/FonteDado";
import { Secao } from "@/components/ui/Secao";

// Bloco 4: o valor da mentoria. Prepara o caminho corporativo.
// As fontes são de nível 5, então a origem aparece dentro do próprio bloco.
export function BlocoMentoria() {
  const { blocoMentoria } = copy;
  const numeros = deskResearch.E4.numeros;
  return (
    <Secao id="valor-da-mentoria" titulo={copy.blocoMentoriaTitulo}>
      <Cartao className="md:p-12">
        <GrupoNumeros
          origem={{ tipo: "desk", id: "E4" }}
          itens={blocoMentoria.itens.map((item) => ({
            numero: formatarInteiro(numeros[item.numero]),
            frase: item.frase,
          }))}
        />
      </Cartao>

      <div className="mt-8 max-w-3xl space-y-3">
        <p>{preencher(blocoMentoria.reforco, valoresCopy)}</p>
        <FonteDado origem={{ tipo: "desk", id: "E1" }} />
        <FonteDado origem={{ tipo: "desk", id: "E5" }} />
        <p className="bg-superficie text-tinta-suave rounded-2xl p-5 text-[0.95rem]">
          <strong>{copy.fontes.ressalva}</strong> {ressalvaMentoria}
        </p>
      </div>
    </Secao>
  );
}
