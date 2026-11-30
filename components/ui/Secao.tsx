import type { ReactNode } from "react";

type Props = {
  id: string;
  titulo?: string;
  children: ReactNode;
  // "texto" para leitura corrida, "larga" para grades e cartões.
  largura?: "texto" | "larga";
  fundo?: "fundo" | "superficie";
};

// Moldura comum das seções. O data-secao é usado pela medição (section_view).
export function Secao({
  id,
  titulo,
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
      className={`scroll-mt-6 px-5 py-16 sm:px-8 md:py-24 ${
        fundo === "superficie" ? "bg-superficie" : ""
      }`}
    >
      <div
        className={`mx-auto ${largura === "larga" ? "max-w-5xl" : "max-w-2xl"}`}
      >
        {titulo ? (
          <h2
            id={tituloId}
            className="font-titulo mb-8 text-4xl leading-[1.1] font-medium text-balance md:text-5xl"
          >
            {titulo}
          </h2>
        ) : null}
        {children}
      </div>
    </section>
  );
}
