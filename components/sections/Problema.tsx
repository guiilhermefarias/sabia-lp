import { copy } from "@/content/copy";
import { numeroPesquisa, valoresCopy } from "@/lib/dados";
import { preencher } from "@/lib/formatar";
import { GrupoNumeros } from "@/components/ui/BigNumber";
import { Secao } from "@/components/ui/Secao";

export function Problema() {
  const { problema, blocoInsatisfacao } = copy;
  return (
    <Secao id="problema" titulo={problema.titulo} largura="larga">
      <div className="max-w-2xl space-y-5 text-xl">
        {problema.paragrafos.map((paragrafo) => (
          <p key={paragrafo}>{paragrafo}</p>
        ))}
      </div>

      {/* Bloco 2: a insatisfação. */}
      <div className="mt-14 max-w-3xl md:mt-20">
        <GrupoNumeros
          origem={{ tipo: "pesquisa", base: "avaliacaoIa" }}
          itens={[
            {
              numero: numeroPesquisa(blocoInsatisfacao.dado),
              frase: blocoInsatisfacao.frase,
            },
          ]}
        >
          <p className="text-tinta-suave mt-6 max-w-2xl">
            {preencher(blocoInsatisfacao.abertura, valoresCopy)}
          </p>
        </GrupoNumeros>
      </div>
    </Secao>
  );
}
