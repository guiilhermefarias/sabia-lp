import { copy } from "@/content/copy";
import { numeroPesquisa, valoresCopy } from "@/lib/dados";
import { preencher } from "@/lib/formatar";
import { GrupoNumeros } from "@/components/ui/BigNumber";
import { Cartao } from "@/components/ui/Cartao";
import { Secao } from "@/components/ui/Secao";

export function Problema() {
  const { problema, blocoInsatisfacao } = copy;
  return (
    <Secao id="problema" titulo={problema.titulo} fundo="superficie">
      <p className="-mt-2 max-w-2xl text-xl md:-mt-6">{problema.abertura}</p>

      <h3 className="mt-12 text-xl font-extrabold">{problema.cartoesTitulo}</h3>
      <ul className="mt-5 grid gap-5 md:grid-cols-3">
        {problema.cartoes.map((cartao, indice) => (
          <li key={cartao}>
            <Cartao className="h-full">
              <span
                aria-hidden="true"
                className="text-petroleo text-sm font-extrabold tracking-widest"
              >
                {String(indice + 1).padStart(2, "0")}
              </span>
              <p className="mt-3 text-2xl leading-snug font-extrabold tracking-tight">
                {cartao}
              </p>
            </Cartao>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-xl font-bold">{problema.fecho}</p>

      {/* Bloco 2: a insatisfação. */}
      <Cartao className="mt-12 md:mt-16 md:p-12">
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
      </Cartao>
    </Secao>
  );
}
