import { copy } from "@/content/copy";
import { pesquisa } from "@/content/pesquisa";
import { numeroPesquisa } from "@/lib/dados";
import { BigNumber } from "@/components/ui/BigNumber";
import { BarraComposta } from "@/components/ui/BarraComposta";
import { Cartao } from "@/components/ui/Cartao";
import { FonteDado } from "@/components/ui/FonteDado";
import { Secao } from "@/components/ui/Secao";

export function Problema() {
  const { problema, blocoInsatisfacao } = copy;
  return (
    <Secao
      id="problema"
      titulo={problema.titulo}
      intro={problema.abertura}
      fundo="superficie"
      aoLado={
        // Bloco 2: a insatisfação, com a composição do número em gráfico.
        <Cartao variante="escuro" className="md:p-10">
          <BigNumber
            numero={numeroPesquisa(blocoInsatisfacao.dado)}
            frase={blocoInsatisfacao.frase}
            sobreEscuro
          />
          <div className="mt-8">
            <BarraComposta
              descricao={blocoInsatisfacao.graficoDescricao}
              fatias={blocoInsatisfacao.legenda.map((item) => ({
                valor: pesquisa[item.dado].valor,
                numero: numeroPesquisa(item.dado),
                rotulo: item.rotulo,
              }))}
            />
          </div>
          <div className="mt-6 border-t border-white/20 pt-4">
            <FonteDado
              origem={{ tipo: "pesquisa", base: "avaliacaoIa" }}
              sobreEscuro
            />
          </div>
        </Cartao>
      }
    >
      <h3 className="text-xl font-extrabold">{problema.cartoesTitulo}</h3>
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
      <p className="mt-10 text-center text-2xl font-extrabold tracking-tight text-balance md:text-3xl">
        {problema.fecho}
      </p>
    </Secao>
  );
}
