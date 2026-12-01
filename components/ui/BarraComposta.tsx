type Fatia = {
  valor: number; // percentual
  numero: string; // já formatado, ex.: "63,2%"
  rotulo: string;
};

type Props = {
  descricao: string; // lida por leitores de tela antes das fatias
  fatias: readonly Fatia[];
};

// Cores pensadas para o cartão verde-petróleo: as duas primeiras fatias
// (o destaque) em âmbar, a última apagada.
const cores = ["bg-ambar-claro", "bg-ambar", "bg-white/30"];

// Barra única dividida em fatias proporcionais, com legenda.
// A barra é decorativa: a legenda traz os mesmos números em texto.
export function BarraComposta({ descricao, fatias }: Props) {
  return (
    <div>
      <p className="sr-only">{descricao}</p>
      <div aria-hidden="true" className="flex h-4 gap-1 overflow-hidden rounded-full">
        {fatias.map((fatia, indice) => (
          <span
            key={fatia.rotulo}
            className={cores[indice] ?? cores[2]}
            style={{ flexGrow: fatia.valor, flexBasis: 0 }}
          />
        ))}
      </div>
      <ul className="mt-4 space-y-2">
        {fatias.map((fatia, indice) => (
          <li key={fatia.rotulo} className="flex items-baseline gap-3">
            <span
              aria-hidden="true"
              className={`h-3 w-3 shrink-0 translate-y-0.5 rounded-full ${cores[indice] ?? cores[2]}`}
            />
            <span className="w-16 shrink-0 font-extrabold">{fatia.numero}</span>
            <span>{fatia.rotulo}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
