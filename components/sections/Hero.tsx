import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { Botao } from "@/components/ui/Botao";
import { Simbolo } from "@/components/ui/Simbolo";

const linkTexto =
  "inline-flex min-h-[44px] items-center underline decoration-ferrugem decoration-2 underline-offset-4 hover:text-ferrugem";

// Leve desalinhamento dos cartões de decisão, para parecerem bilhetes soltos.
const inclinacoes = [
  "md:-rotate-2",
  "md:rotate-1 md:translate-x-6",
  "md:-rotate-1",
  "md:rotate-2 md:translate-x-4",
];

export function Hero() {
  const { hero } = copy;
  return (
    <header data-secao="hero" className="overflow-hidden px-5 pt-8 pb-16 sm:px-8 md:pb-24">
      <div className="mx-auto max-w-6xl">
        <p className="font-titulo flex items-center gap-3 text-2xl font-medium">
          <Simbolo />
          {site.nome}
        </p>

        <div className="mt-12 grid items-center gap-12 md:mt-20 md:grid-cols-[1.25fr_0.75fr] md:gap-10">
          <div>
            <p className="border-linha text-tinta-suave inline-block border px-3 py-1.5 text-sm font-semibold">
              {hero.selo}
            </p>
            <h1 className="font-titulo mt-6 text-[2.6rem] leading-[1.05] font-medium text-balance sm:text-6xl lg:text-7xl">
              {hero.headline}
            </h1>
            <p className="text-tinta-suave mt-6 max-w-xl text-lg md:text-xl">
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

          <div>
            <p className="text-tinta-suave mb-4 text-sm font-semibold">
              {hero.decisoesRotulo}
            </p>
            <ul className="space-y-4">
              {hero.decisoes.map((decisao, indice) => (
                <li
                  key={decisao}
                  className={`font-titulo border-linha border p-5 text-xl leading-snug italic shadow-[4px_4px_0_var(--color-linha)] md:text-2xl ${
                    indice === 1
                      ? "bg-ferrugem border-ferrugem text-white"
                      : "bg-white"
                  } ${inclinacoes[indice % inclinacoes.length]}`}
                >
                  {decisao}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
