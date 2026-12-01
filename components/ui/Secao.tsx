import type { ReactNode } from "react";
import { Simbolo } from "@/components/ui/Simbolo";

type Props = {
  id: string;
  titulo?: string;
  rotulo?: string;
  // Frase curta logo abaixo do título.
  intro?: string;
  // Conteúdo que fica ao lado do título em telas largas (um cartão, um gráfico).
  aoLado?: ReactNode;
  children?: ReactNode;
  fundo?: "fundo" | "superficie" | "petroleo";
  centralizado?: boolean;
  // Mostra o sabiá acima do título.
  comSimbolo?: boolean;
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
  intro,
  aoLado,
  children,
  fundo = "fundo",
  centralizado = false,
  comSimbolo = false,
}: Props) {
  const tituloId = `${id}-titulo`;
  const cabecalho = (
    <div className={centralizado ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {comSimbolo ? (
        <div className={`mb-5 flex ${centralizado ? "justify-center" : ""}`}>
          <Simbolo
            tamanho={56}
            variante={fundo === "petroleo" ? "claro" : "padrao"}
          />
        </div>
      ) : null}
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
          className="text-[2rem] leading-[1.12] font-extrabold tracking-tight text-balance md:text-5xl"
        >
          {titulo}
        </h2>
      ) : null}
      {intro ? (
        <p
          className={`mt-5 text-xl ${
            fundo === "petroleo" ? "" : "text-tinta-suave"
          }`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
  return (
    <section
      id={id}
      data-secao={id}
      aria-labelledby={titulo ? tituloId : undefined}
      className={`scroll-mt-24 px-5 py-16 sm:px-8 md:py-24 ${fundos[fundo]}`}
    >
      <div className="mx-auto max-w-6xl">
        {aoLado ? (
          <div className="mb-10 grid items-center gap-10 md:mb-14 lg:grid-cols-2 lg:gap-14">
            {cabecalho}
            {aoLado}
          </div>
        ) : (
          <div className="mb-8 md:mb-12">{cabecalho}</div>
        )}
        {children}
      </div>
    </section>
  );
}
