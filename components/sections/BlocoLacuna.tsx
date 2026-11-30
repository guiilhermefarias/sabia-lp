import { copy } from "@/content/copy";
import { numeroPesquisa } from "@/lib/dados";
import { BigNumber } from "@/components/ui/BigNumber";
import { FonteDado } from "@/components/ui/FonteDado";

// Bloco 1: a lacuna. O par de números que sustenta a tese, em contraste.
// É o bloco mais importante da página.
export function BlocoLacuna() {
  const { blocoLacuna } = copy;
  const [primeiro, segundo] = blocoLacuna.itens;
  return (
    <section
      data-secao="bloco-lacuna"
      aria-label={blocoLacuna.ligacao}
      className="bg-superficie px-5 py-16 sm:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-2 md:gap-0">
          <div className="md:pr-14">
            <BigNumber
              numero={numeroPesquisa(primeiro.dado)}
              frase={primeiro.frase}
            />
          </div>
          <div className="border-ambar border-t-4 pt-12 md:border-t-0 md:border-l-4 md:pt-0 md:pl-14">
            <BigNumber
              numero={numeroPesquisa(segundo.dado)}
              frase={segundo.frase}
            />
          </div>
        </div>

        <p className="font-titulo mt-14 max-w-4xl text-3xl leading-tight font-medium text-balance italic md:mt-20 md:text-5xl">
          {blocoLacuna.ligacao}
        </p>

        <div className="border-linha mt-10 border-t pt-4">
          <FonteDado origem={{ tipo: "pesquisa", base: "demanda" }} />
        </div>
      </div>
    </section>
  );
}
