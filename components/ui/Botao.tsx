import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variante?: "primario" | "contorno" | "claro";
};

const estilos = {
  primario: "bg-petroleo text-white hover:bg-petroleo-escuro",
  contorno:
    "border-2 border-petroleo text-petroleo hover:bg-petroleo hover:text-white",
  // Para usar sobre o fundo verde-petróleo.
  claro: "bg-ambar-claro text-tinta hover:bg-fundo",
};

// Link com aparência de botão. Altura mínima de 48px para toque.
export function Botao({ href, children, variante = "primario" }: Props) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-[48px] items-center justify-center rounded-sm px-6 py-3 text-center text-lg font-semibold transition-colors ${estilos[variante]}`}
    >
      {children}
    </a>
  );
}
