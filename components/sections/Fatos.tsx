import { copy } from "@/content/copy";

// Três números grandes sobre o formato da sessão. Não são dados de pesquisa.
export function Fatos() {
  const { fatos } = copy;
  return (
    <section
      data-secao="fatos"
      aria-label={fatos.rotulo}
      className="bg-tinta text-fundo px-5 py-14 sm:px-8 md:py-20"
    >
      <ul className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-3">
        {fatos.itens.map((fato) => (
          <li key={fato.unidade}>
            <p className="font-titulo flex items-baseline gap-3 leading-none">
              <span className="text-7xl font-medium md:text-8xl">
                {fato.numero}
              </span>
              <span className="text-2xl italic md:text-3xl">{fato.unidade}</span>
            </p>
            <p className="mt-3 max-w-xs text-lg">{fato.texto}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
