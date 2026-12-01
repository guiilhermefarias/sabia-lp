import type { ReactNode } from "react";

type Props = {
  id: string;
  titulo?: string;
  rotulo?: string;
  children: ReactNode;
  fundo?: "fundo" | "superficie" | "petroleo";
  centralizado?: boolean;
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
  fundo = "fundo",
  centralizado = false,
}: Props) {
  const tituloId = `${id}-titulo`;
  return (
    <section
      id={id}
      data-secao={id}
      aria-labelledby={titulo ? tituloId : undefined}
      className={`scroll-mt-20 px-5 py-16 sm:px-8 md:py-24 ${fundos[fundo]}`}
    >
      <div className="mx-auto max-w-6xl">
        <div className={centralizado ? "mx-auto max-w-3xl text-center" : ""}>
          {rotulo ? (
            <p
              className={`mb-4 inline-block rounded-full px-4 py-1.5 text-sm font-bold ${
                fundo === "petroleo"
                  ? "bg-white/15 text-ambar-claro"
                  : "bg-petroleo-claro text-petroleo"
              }`}
            >
              {rotulo}
            </p>
          ) : null}
          {titulo ? (
            <h2
              id={tituloId}
              className="mb-8 max-w-3xl text-[2rem] leading-[1.12] font-extrabold tracking-tight text-balance md:mb-12 md:text-5xl"
            >
              {titulo}
            </h2>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
