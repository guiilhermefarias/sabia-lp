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
    <Secao id="valor-da-mentoria" titulo={copy.blocoMentoriaTitulo} centralizado>
      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <Cartao className="md:p-12">
          <GrupoNumeros
            origem={{ tipo: "desk", id: "E4" }}
            itens={blocoMentoria.itens.map((item) => ({
              numero: formatarInteiro(numeros[item.numero]),
              frase: item.frase,
            }))}
          />
        </Cartao>
        <Cartao variante="suave" className="flex flex-col justify-between gap-6">
          <p className="text-lg">{preencher(blocoMentoria.reforco, valoresCopy)}</p>
          <div className="space-y-2">
            <FonteDado origem={{ tipo: "desk", id: "E1" }} />
            <FonteDado origem={{ tipo: "desk", id: "E5" }} />
          </div>
        </Cartao>
      </div>
      <p className="text-tinta-suave mx-auto mt-6 max-w-3xl text-center text-[0.95rem]">
        <strong>{copy.fontes.ressalva}</strong> {ressalvaMentoria}
      </p>
    </Secao>
  );
}
