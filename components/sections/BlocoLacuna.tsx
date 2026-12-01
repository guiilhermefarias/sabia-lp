import { copy } from "@/content/copy";
import { numeroPesquisa } from "@/lib/dados";
import { BigNumber } from "@/components/ui/BigNumber";
import { Cartao } from "@/components/ui/Cartao";
import { Simbolo } from "@/components/ui/Simbolo";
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
      className="px-5 pb-16 sm:px-8 md:pb-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-5 md:grid-cols-2">
          <Cartao className="md:p-12">
            <BigNumber
              numero={numeroPesquisa(primeiro.dado)}
              frase={primeiro.frase}
            />
          </Cartao>
          <Cartao variante="escuro" className="md:p-12">
            <BigNumber
              numero={numeroPesquisa(segundo.dado)}
              frase={segundo.frase}
              sobreEscuro
            />
          </Cartao>
        </div>

        <div className="mt-10 flex justify-center md:mt-14">
          <Simbolo tamanho={56} />
        </div>
        <p className="mx-auto mt-5 max-w-4xl text-center text-3xl leading-tight font-extrabold tracking-tight text-balance md:text-5xl">
          {blocoLacuna.ligacao}
        </p>

        <div className="mt-6 flex justify-center">
          <FonteDado origem={{ tipo: "pesquisa", base: "demanda" }} />
        </div>
      </div>
    </section>
  );
}
