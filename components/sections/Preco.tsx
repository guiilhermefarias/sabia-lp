import { copy } from "@/content/copy";
import { Cartao } from "@/components/ui/Cartao";
import { Secao } from "@/components/ui/Secao";

// Atenção: a faixa é hipótese em estudo. Nunca apresente como preço vigente.
export function Preco() {
  const { preco } = copy;
  return (
    <Secao id="preco" titulo={preco.titulo} fundo="superficie">
      <Cartao className="max-w-3xl md:p-12">
        <p className="text-petroleo text-3xl font-extrabold tracking-tight md:text-4xl">
          {preco.destaque}
        </p>
        <p className="mt-4 text-lg">{preco.texto}</p>
      </Cartao>
    </Secao>
  );
}
