import Link from "next/link";
import { copy } from "@/content/copy";
import { imagens } from "@/content/imagens";
import { Botao } from "@/components/ui/Botao";
import { Foto } from "@/components/ui/Foto";
import { Icone } from "@/components/ui/Icone";
import { Simbolo } from "@/components/ui/Simbolo";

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
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.15fr_0.85fr] md:gap-14">
        <div>
          <h1 className="text-[2.6rem] leading-[1.05] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-[4.2rem]">
            {hero.headline}
          </h1>
          <p className="text-tinta-suave mt-6 max-w-xl text-lg md:text-xl">
            {hero.subheadline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Botao href="/participar/decisao?origem=hero">{hero.ctaPrimario}</Botao>
            <Botao href="#prototipo" variante="contorno">
              {hero.ctaSecundario}
            </Botao>
          </div>

          <ul className="mt-7 space-y-2.5">
            {hero.garantias.map((garantia) => (
              <li key={garantia.texto} className="flex items-center gap-3 font-semibold">
                <span className="bg-petroleo-claro text-petroleo inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
                  <Icone nome={garantia.icone} tamanho={18} />
                </span>
                {garantia.texto}
              </li>
            ))}
          </ul>

          <ul className="mt-5 flex flex-col gap-x-8 sm:flex-row sm:flex-wrap">
            <li>
              <Link href="/participar/conselheiro?origem=hero" className={linkTexto}>
                {hero.linkMentor}
              </Link>
            </li>
            <li>
              <Link href="/participar/empresa?origem=hero" className={linkTexto}>
                {hero.linkEmpresa}
              </Link>
            </li>
          </ul>
        </div>

        <div className="relative pb-10">
          <Foto
            imagem={imagens.hero}
            proporcao="aspect-[4/3] md:aspect-[4/5]"
            tamanhos="(min-width: 768px) 38vw, 100vw"
            foco="object-[center_20%]"
            prioridade
          />
          {/* Cartão sobre a foto: a marca e o que ela promete. */}
          <div className="shadow-cartao absolute bottom-0 left-4 flex max-w-[19rem] items-center gap-3 rounded-2xl bg-white p-4 md:-left-6">
            <Simbolo tamanho={44} />
            <p className="text-sm leading-snug">
              <strong className="block text-base font-extrabold">
                {hero.curadoria.titulo}
              </strong>
              <span className="text-tinta-suave">{hero.curadoria.texto}</span>
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
