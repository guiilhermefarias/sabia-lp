import { copy } from "@/content/copy";
import { imagens } from "@/content/imagens";
import { site } from "@/content/site";
import { Botao } from "@/components/ui/Botao";
import { Foto } from "@/components/ui/Foto";
import { Simbolo } from "@/components/ui/Simbolo";

const linkTexto =
  "inline-flex min-h-[44px] items-center underline decoration-ambar decoration-2 underline-offset-4 hover:text-petroleo";

export function Hero() {
  const { hero } = copy;
  return (
    <header data-secao="hero" className="px-5 pt-6 pb-16 sm:px-8 md:pb-24">
      <div className="mx-auto max-w-6xl">
        <p className="font-titulo flex items-center gap-3 text-2xl font-medium">
          <Simbolo />
          {site.nome}
        </p>

        <div className="mt-10 grid items-center gap-10 md:mt-16 md:grid-cols-[1.2fr_0.8fr] md:gap-14">
          <div>
            <p className="border-linha text-tinta-suave inline-block border px-3 py-1.5 text-sm font-semibold">
              {hero.selo}
            </p>
            <h1 className="font-titulo mt-6 text-[2.7rem] leading-[1.04] font-medium text-balance sm:text-6xl lg:text-7xl">
              {hero.headline}
            </h1>
            <p className="text-tinta-suave mt-6 max-w-xl text-lg md:text-xl">
              {hero.subheadline}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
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
      </div>
    </header>
  );
}
