import { copy } from "@/content/copy";
import { Secao } from "@/components/ui/Secao";

// Atenção: a faixa é hipótese em estudo. Nunca apresente como preço vigente.
export function Preco() {
  const { preco } = copy;
  return (
    <Secao id="preco" titulo={preco.titulo}>
      <div className="space-y-5 text-lg">
        {preco.paragrafos.map((paragrafo) => (
          <p key={paragrafo}>{paragrafo}</p>
        ))}
      </div>
    </Secao>
  );
}
