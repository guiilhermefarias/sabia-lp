import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variante?: "primario" | "contorno";
};

// Link com aparência de botão. Altura mínima de 44px para toque.
export function Botao({ href, children, variante = "primario" }: Props) {
  const estilo =
    variante === "primario"
      ? "bg-ferrugem text-white hover:bg-ferrugem-escura"
      : "border-2 border-tinta text-tinta hover:bg-tinta hover:text-fundo";
  return (
    <a
      href={href}
      className={`inline-flex min-h-[48px] items-center justify-center rounded-sm px-6 py-3 text-center font-semibold transition-colors ${estilo}`}
    >
      {children}
    </a>
  );
}
