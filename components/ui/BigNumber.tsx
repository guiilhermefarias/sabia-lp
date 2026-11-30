import type { ReactNode } from "react";
import { FonteDado, type OrigemDado } from "@/components/ui/FonteDado";

type ItemProps = {
  numero: string;
  frase: string;
  sobreEscuro?: boolean;
};

// Um número grande, estático, com a frase explicativa logo abaixo.
// No mobile o número tem 64px; no desktop, 102px.
export function BigNumber({ numero, frase, sobreEscuro = false }: ItemProps) {
  return (
    <div>
      <p
        className={`font-titulo text-6xl leading-none font-medium tracking-tight md:text-8xl ${
          sobreEscuro ? "text-ambar-claro" : "text-petroleo"
        }`}
      >
        {numero}
      </p>
      <p className="mt-3 max-w-sm text-lg leading-snug md:text-xl">{frase}</p>
    </div>
  );
}

type GrupoProps = {
  // No máximo três números por bloco.
  itens: readonly ItemProps[];
  // Obrigatória: nenhum número aparece sem crédito.
  origem: OrigemDado;
  sobreEscuro?: boolean;
  children?: ReactNode;
};

const colunas: Record<number, string> = {
  1: "",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
};

export function GrupoNumeros({
  itens,
  origem,
  sobreEscuro = false,
  children,
}: GrupoProps) {
  return (
    <div>
      <div className={`grid gap-10 md:gap-12 ${colunas[itens.length] ?? ""}`}>
        {itens.map((item) => (
          <BigNumber key={item.frase} {...item} sobreEscuro={sobreEscuro} />
        ))}
      </div>
      {children}
      <div
        className={`mt-8 border-t pt-4 ${
          sobreEscuro ? "border-fundo/30" : "border-linha"
        }`}
      >
        <FonteDado origem={origem} sobreEscuro={sobreEscuro} />
      </div>
    </div>
  );
}
