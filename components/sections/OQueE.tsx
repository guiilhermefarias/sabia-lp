import { copy } from "@/content/copy";
import { Secao } from "@/components/ui/Secao";

export function OQueE() {
  const { oQueE } = copy;
  return (
    <Secao id="o-que-e" titulo={oQueE.titulo} largura="larga" fundo="superficie">
      <div className="grid gap-10 md:grid-cols-2 md:gap-14">
        <Coluna titulo={oQueE.colunaE} itens={oQueE.e} destaque />
        <Coluna titulo={oQueE.colunaNaoE} itens={oQueE.naoE} />
      </div>
    </Secao>
  );
}

function Coluna({
  titulo,
  itens,
  destaque = false,
}: {
  titulo: string;
  itens: readonly string[];
  destaque?: boolean;
}) {
  return (
    <div>
      <h3
        className={`font-titulo border-b-4 pb-3 text-2xl font-medium ${
          destaque ? "border-petroleo" : "border-linha"
        }`}
      >
        {titulo}
      </h3>
      <ul>
        {itens.map((item) => (
          <li key={item} className="border-linha border-b py-4 text-lg">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
