"use client";

import { useRef, type ReactNode } from "react";

type Props = {
  rotulo: string; // nome da região, lido por leitores de tela
  anterior: string;
  proximo: string;
  dica: string;
  children: ReactNode;
};

// Faixa de cartões com rolagem lateral. Usa só CSS (scroll-snap) e dois
// botões: sem biblioteca. Funciona por toque, mouse, teclado e botões.
export function Carrossel({ rotulo, anterior, proximo, dica, children }: Props) {
  const faixa = useRef<HTMLDivElement>(null);

  function rolar(direcao: 1 | -1) {
    const elemento = faixa.current;
    if (!elemento) return;
    const semAnimacao = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    elemento.scrollBy({
      left: direcao * elemento.clientWidth * 0.8,
      behavior: semAnimacao ? "auto" : "smooth",
    });
  }

  const botao =
    "bg-white text-petroleo shadow-cartao hover:bg-petroleo hover:text-white inline-flex h-12 w-12 items-center justify-center rounded-full text-2xl font-bold transition-colors";

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="text-tinta-suave text-sm font-semibold">{dica}</p>
        <div className="flex gap-2">
          <button
            type="button"
            className={botao}
            aria-label={anterior}
            onClick={() => rolar(-1)}
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            className={botao}
            aria-label={proximo}
            onClick={() => rolar(1)}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      {/* tabIndex: a região rolável precisa receber foco para rolar por teclado. */}
      <div
        ref={faixa}
        role="region"
        aria-label={rotulo}
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        className="sem-barra -mx-5 flex snap-x snap-mandatory gap-5 scroll-px-5 overflow-x-auto px-5 pb-6 sm:-mx-8 sm:scroll-px-8 sm:px-8"
      >
        {children}
      </div>
    </div>
  );
}
