import { copy } from "@/content/copy";
import { Secao } from "@/components/ui/Secao";

export function ComoFunciona() {
  const { comoFunciona } = copy;
  return (
    <Secao id="como-funciona" titulo={comoFunciona.titulo}>
      <ol className="space-y-12">
        {comoFunciona.passos.map((passo, indice) => (
          <li key={passo.titulo} className="grid gap-x-6 sm:grid-cols-[6rem_1fr]">
            <span
              aria-hidden="true"
              className="font-titulo text-ferrugem text-7xl leading-none font-medium md:text-8xl"
            >
              {indice + 1}
            </span>
            <div className="mt-3 sm:mt-0">
              <h3 className="font-titulo text-xl leading-snug font-medium md:text-2xl">
                {passo.titulo}
              </h3>
              <p className="text-tinta-suave mt-2">{passo.texto}</p>
            </div>
          </li>
        ))}
      </ol>

      <figure className="border-ferrugem mt-14 border-l-4 bg-white p-6 shadow-[6px_6px_0_var(--color-linha)] md:p-8">
        <figcaption className="text-tinta-suave text-sm font-semibold">
          {comoFunciona.exemplo.rotulo}
        </figcaption>
        <blockquote className="font-titulo mt-3 text-xl leading-relaxed italic md:text-2xl">
          {comoFunciona.exemplo.texto}
        </blockquote>
      </figure>
    </Secao>
  );
}
