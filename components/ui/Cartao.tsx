import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  // "escuro" é o cartão verde-petróleo, usado no caminho corporativo.
  variante?: "claro" | "escuro" | "suave";
  id?: string;
};

const variantes = {
  claro: "bg-white shadow-cartao",
  suave: "bg-petroleo-claro",
  escuro: "sobre-escuro bg-petroleo text-fundo shadow-cartao",
};

// Cartão arredondado: a unidade visual da página.
export function Cartao({ children, className = "", variante = "claro", id }: Props) {
  return (
    <div
      id={id}
      className={`rounded-3xl p-6 md:p-8 ${variantes[variante]} ${className}`}
    >
      {children}
    </div>
  );
}
