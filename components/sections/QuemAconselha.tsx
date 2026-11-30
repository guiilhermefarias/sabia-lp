import { copy } from "@/content/copy";
import { numeroPesquisa, valoresCopy } from "@/lib/dados";
import { preencher } from "@/lib/formatar";
import { GrupoNumeros } from "@/components/ui/BigNumber";
import { Secao } from "@/components/ui/Secao";

export function QuemAconselha() {
  const { quemAconselha, blocoOferta } = copy;
  return (
    <Secao
      id="quem-aconselha"
      titulo={quemAconselha.titulo}
      largura="larga"
      fundo="superficie"
    >
      <div className="max-w-2xl space-y-5 text-xl">
        {quemAconselha.paragrafos.map((paragrafo) => (
          <p key={paragrafo}>{paragrafo}</p>
        ))}
      </div>

      {/* Bloco 5: a oferta que já existe. O terceiro item é uma frase. */}
      <div className="mt-14 md:mt-20">
        <GrupoNumeros
          origem={{ tipo: "pesquisa", base: "oferta" }}
          itens={[
            ...blocoOferta.itens.map((item) => ({
              numero: numeroPesquisa(item.dado),
              frase: item.frase,
            })),
            {
              numero: blocoOferta.destaqueTexto,
              frase: blocoOferta.destaqueFrase,
            },
          ]}
        >
          <p className="text-tinta-suave mt-8 max-w-2xl">
            {preencher(blocoOferta.abertura, valoresCopy)}
          </p>
        </GrupoNumeros>
      </div>
    </Secao>
  );
}
