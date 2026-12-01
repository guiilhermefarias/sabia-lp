import { copy } from "@/content/copy";
import { numeroPesquisa, valoresCopy } from "@/lib/dados";
import { preencher } from "@/lib/formatar";
import { GrupoNumeros } from "@/components/ui/BigNumber";
import { Cartao } from "@/components/ui/Cartao";
import { IconeEmCaixa, type NomeIcone } from "@/components/ui/Icone";
import { Secao } from "@/components/ui/Secao";

// Um ícone por cartão, na mesma ordem de copy.quemAconselha.cartoes.
const icones: NomeIcone[] = ["verificado", "estrela", "selo"];

export function QuemAconselha() {
  const { quemAconselha, blocoOferta } = copy;
  return (
    <Secao id="quem-aconselha" titulo={quemAconselha.titulo} centralizado>
      <ul className="grid gap-5 md:grid-cols-3">
        {quemAconselha.cartoes.map((cartao, indice) => (
          <li key={cartao.titulo}>
            <Cartao className="h-full">
              <IconeEmCaixa nome={icones[indice]} />
              <h3 className="mt-5 text-xl font-extrabold tracking-tight">
                {cartao.titulo}
              </h3>
              <p className="text-tinta-suave mt-2">{cartao.texto}</p>
            </Cartao>
          </li>
        ))}
      </ul>

      {/* Bloco 5: a oferta que já existe. O terceiro item é uma frase. */}
      <Cartao variante="escuro" className="mt-5 md:p-12">
        <p className="mb-8 max-w-2xl text-xl font-bold md:text-2xl">
          {quemAconselha.fecho}
        </p>
        <GrupoNumeros
          sobreEscuro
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
          <p className="mt-8 max-w-2xl">
            {preencher(blocoOferta.abertura, valoresCopy)}
          </p>
        </GrupoNumeros>
      </Cartao>
    </Secao>
  );
}
