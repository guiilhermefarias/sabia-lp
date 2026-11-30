import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { Botao } from "@/components/ui/Botao";
import { Simbolo } from "@/components/ui/Simbolo";

const linkTexto =
  "inline-flex min-h-[44px] items-center underline decoration-ferrugem decoration-2 underline-offset-4 hover:text-ferrugem";

export function Hero() {
  const { hero } = copy;
  return (
    <header data-secao="hero" className="px-5 pt-8 pb-16 sm:px-8 md:pb-24">
      <div className="mx-auto max-w-5xl">
        <p className="font-titulo flex items-center gap-3 text-2xl font-medium">
          <Simbolo />
          {site.nome}
        </p>

        <div className="mt-16 max-w-3xl md:mt-24">
          <p className="border-linha text-tinta-suave inline-block border px-3 py-1.5 text-sm font-semibold">
            {hero.selo}
          </p>
          <h1 className="font-titulo mt-6 text-4xl leading-[1.1] font-medium text-balance sm:text-5xl md:text-6xl">
            {hero.headline}
          </h1>
          <p className="text-tinta-suave mt-6 max-w-2xl text-lg md:text-xl">
            {hero.subheadline}
          </p>

          <div className="mt-10">
            <Botao href="#caminho-demanda">{hero.ctaPrimario}</Botao>
          </div>
          <ul className="mt-6 flex flex-col gap-x-8 sm:flex-row sm:flex-wrap">
            <li>
              <a href="#caminho-mentor" className={linkTexto}>
                {hero.ctaMentor}
              </a>
            </li>
            <li>
              <a href="#caminho-empresa" className={linkTexto}>
                {hero.ctaEmpresa}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
