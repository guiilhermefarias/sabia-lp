import type { ReactNode } from "react";

type Props = {
  id: string;
  titulo?: string;
  rotulo?: string;
  children: ReactNode;
  // "texto" para leitura corrida, "larga" para grades, fotos e números.
  largura?: "texto" | "larga";
  fundo?: "fundo" | "superficie" | "petroleo";
};

const fundos = {
  fundo: "",
  superficie: "bg-superficie",
  petroleo: "sobre-escuro bg-petroleo text-fundo",
};

// Moldura comum das seções. O data-secao é usado pela medição (section_view).
export function Secao({
  id,
  titulo,
  rotulo,
  children,
  largura = "texto",
  fundo = "fundo",
}: Props) {
  const tituloId = `${id}-titulo`;
  return (
    <section
      id={id}
      data-secao={id}
      aria-labelledby={titulo ? tituloId : undefined}
      className={`scroll-mt-6 px-5 py-16 sm:px-8 md:py-28 ${fundos[fundo]}`}
    >
      <div
        className={`mx-auto ${largura === "larga" ? "max-w-6xl" : "max-w-2xl"}`}
      >
        {rotulo ? (
          <p
            className={`mb-4 text-sm font-semibold tracking-widest uppercase ${
              fundo === "petroleo" ? "text-ambar-claro" : "text-petroleo"
            }`}
          >
            {rotulo}
          </p>
        ) : null}
        {titulo ? (
          <h2
            id={tituloId}
            className="font-titulo mb-8 max-w-3xl text-4xl leading-[1.1] font-medium text-balance md:mb-10 md:text-5xl"
          >
            {titulo}
          </h2>
        ) : null}
        {children}
      </div>
    </section>
  );
}
