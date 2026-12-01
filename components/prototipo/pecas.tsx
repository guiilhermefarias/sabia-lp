import type { ReactNode } from "react";
import type { Imagem } from "@/content/imagens";
import { prototipo } from "@/content/prototipo";
import { Foto } from "@/components/ui/Foto";

// Peças pequenas, repetidas nas telas do protótipo.

// Título da tela. Recebe o foco quando a tela muda, para leitores de tela.
export function TituloTela({
  children,
  ajuda,
}: {
  children: ReactNode;
  ajuda?: string;
}) {
  return (
    <div className="mb-5">
      <h3
        data-titulo-tela
        tabIndex={-1}
        className="text-2xl leading-tight font-extrabold tracking-tight text-balance outline-none"
      >
        {children}
      </h3>
      {ajuda ? <p className="text-tinta-suave mt-2">{ajuda}</p> : null}
    </div>
  );
}

// Retrato com o selo obrigatório por cima. Nunca use retrato sem ele.
export function Retrato({
  imagem,
  className = "",
  tamanhos = "120px",
}: {
  imagem: Imagem;
  className?: string;
  tamanhos?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <Foto imagem={imagem} proporcao="aspect-square" tamanhos={tamanhos} />
      <span className="text-tinta absolute right-1.5 bottom-1.5 left-1.5 rounded-full bg-white/95 px-2 py-1 text-center text-[0.7rem] leading-tight font-bold">
        {prototipo.seloRetrato}
      </span>
    </div>
  );
}

export function BotaoTela({
  children,
  onClick,
  variante = "primario",
  desativado = false,
}: {
  children: ReactNode;
  onClick: () => void;
  variante?: "primario" | "contorno" | "texto";
  desativado?: boolean;
}) {
  const estilos = {
    primario: "bg-petroleo text-white enabled:hover:bg-petroleo-escuro",
    contorno:
      "border-2 border-petroleo text-petroleo enabled:hover:bg-petroleo enabled:hover:text-white",
    texto: "text-petroleo underline underline-offset-4",
  };
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={desativado}
      className={`inline-flex min-h-[48px] w-full items-center justify-center rounded-full px-5 py-2.5 text-center font-bold transition-colors disabled:opacity-40 ${estilos[variante]}`}
    >
      {children}
    </button>
  );
}

// Opção de escolha única (horário, urgência, aderência).
export function Opcao({
  children,
  marcada,
  onClick,
}: {
  children: ReactNode;
  marcada: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={marcada}
      onClick={onClick}
      className={`min-h-[44px] rounded-full border-2 px-4 py-2 font-semibold transition-colors ${
        marcada
          ? "border-petroleo bg-petroleo text-white"
          : "border-linha hover:border-petroleo bg-white"
      }`}
    >
      {children}
    </button>
  );
}

export function Caixa({
  titulo,
  children,
  destaque = false,
}: {
  titulo?: string;
  children: ReactNode;
  destaque?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl p-4 ${destaque ? "bg-petroleo-claro" : "bg-superficie"}`}
    >
      {titulo ? (
        <p className="text-petroleo mb-1 text-sm font-extrabold tracking-wide uppercase">
          {titulo}
        </p>
      ) : null}
      {children}
    </div>
  );
}
