import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variante?: "primario" | "contorno" | "claro";
  compacto?: boolean;
};

const estilos = {
  primario: "bg-petroleo text-white hover:bg-petroleo-escuro",
  contorno:
    "border-2 border-petroleo text-petroleo hover:bg-petroleo hover:text-white",
  // Para usar sobre o fundo verde-petróleo.
  claro: "bg-ambar-claro text-tinta hover:bg-white",
};

// Link com aparência de botão. Altura mínima de 48px para toque.
export function Botao({
  href,
  children,
  variante = "primario",
  compacto = false,
}: Props) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-[48px] items-center justify-center rounded-full text-center font-bold transition-colors ${
        compacto ? "px-5 py-2 text-base" : "px-7 py-3 text-lg"
      } ${estilos[variante]}`}
    >
      {children}
    </a>
  );
}
