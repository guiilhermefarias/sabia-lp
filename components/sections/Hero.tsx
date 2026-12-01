import { copy } from "@/content/copy";
import { imagens } from "@/content/imagens";
import { Botao } from "@/components/ui/Botao";
import { Foto } from "@/components/ui/Foto";

const linkTexto =
  "inline-flex min-h-[44px] items-center font-semibold underline decoration-ambar decoration-2 underline-offset-4 hover:text-petroleo";

export function Hero() {
  const { hero } = copy;
  return (
    <header
      id="topo"
      data-secao="hero"
      className="px-5 pt-10 pb-16 sm:px-8 md:pt-16 md:pb-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.15fr_0.85fr] md:gap-14">
        <div>
          <p className="bg-petroleo-claro text-petroleo inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold">
            <span aria-hidden="true" className="bg-ambar h-2 w-2 rounded-full" />
            {hero.selo}
          </p>
          <h1 className="mt-6 text-[2.6rem] leading-[1.05] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-[4.2rem]">
            {hero.headline}
          </h1>
          <p className="text-tinta-suave mt-6 max-w-xl text-lg md:text-xl">
            {hero.subheadline}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {hero.fichas.map((ficha) => (
              <li
                key={ficha}
                className="shadow-cartao rounded-full bg-white px-4 py-2 text-sm font-bold"
              >
                {ficha}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Botao href="#caminho-demanda">{hero.ctaPrimario}</Botao>
            {/* Na Fase 2 este link passa a apontar para o protótipo. */}
            <Botao href="#como-funciona" variante="contorno">
              {hero.ctaSecundario}
            </Botao>
          </div>
          <ul className="mt-5 flex flex-col gap-x-8 sm:flex-row sm:flex-wrap">
            <li>
              <a href="#caminho-mentor" className={linkTexto}>
                {hero.linkMentor}
              </a>
            </li>
            <li>
              <a href="#caminho-empresa" className={linkTexto}>
                {hero.linkEmpresa}
              </a>
            </li>
          </ul>
        </div>

        <Foto
          imagem={imagens.hero}
          proporcao="aspect-[4/3] md:aspect-[4/5]"
          tamanhos="(min-width: 768px) 38vw, 100vw"
          foco="object-[center_20%]"
          prioridade
        />
      </div>
    </header>
  );
}
