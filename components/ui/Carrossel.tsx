"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { preencher } from "@/lib/formatar";

type Props = {
  rotulo: string; // nome da região, lido por leitores de tela
  anterior: string;
  proximo: string;
  dica: string;
  contador: string; // ex.: "{atual} de {total}"
  children: ReactNode;
};

// Faixa de slides com rolagem lateral, um por vez. Usa só CSS (scroll-snap)
// e dois botões: sem biblioteca. Funciona por toque, mouse, teclado e botões.
export function Carrossel({
  rotulo,
  anterior,
  proximo,
  dica,
  contador,
  children,
}: Props) {
  const faixa = useRef<HTMLDivElement>(null);
  const [atual, setAtual] = useState(0);
  const total = Children.count(children);

  // Distância entre o início de um slide e o do seguinte.
  function passo(elemento: HTMLDivElement) {
    const slides = elemento.children;
    if (slides.length < 2) return elemento.clientWidth;
    return (
      (slides[1] as HTMLElement).offsetLeft - (slides[0] as HTMLElement).offsetLeft
    );
  }

  useEffect(() => {
    const elemento = faixa.current;
    if (!elemento) return;
    const aoRolar = () => {
      const fim = elemento.scrollWidth - elemento.clientWidth;
      // No fim da faixa o último slide não chega a encostar na esquerda.
      const indice =
        elemento.scrollLeft >= fim - 4
          ? total - 1
          : Math.round(elemento.scrollLeft / passo(elemento));
      setAtual(Math.max(0, Math.min(total - 1, indice)));
    };
    elemento.addEventListener("scroll", aoRolar, { passive: true });
    return () => elemento.removeEventListener("scroll", aoRolar);
  }, [total]);

  function irPara(indice: number) {
    const elemento = faixa.current;
    if (!elemento) return;
    const semAnimacao = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    elemento.scrollTo({
      left: indice * passo(elemento),
      behavior: semAnimacao ? "auto" : "smooth",
    });
  }

  const botao =
    "bg-white text-petroleo shadow-cartao enabled:hover:bg-petroleo enabled:hover:text-white inline-flex h-12 w-12 items-center justify-center rounded-full text-2xl font-bold transition-colors disabled:opacity-40";

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="text-tinta-suave text-sm font-semibold">{dica}</p>
        <div className="flex items-center gap-3">
          <div aria-hidden="true" className="hidden gap-1.5 sm:flex">
            {Array.from({ length: total }, (_, indice) => (
              <span
                key={indice}
                className={`h-2 rounded-full transition-all motion-reduce:transition-none ${
                  indice === atual ? "bg-petroleo w-8" : "bg-linha w-2"
                }`}
              />
            ))}
          </div>
          <p aria-live="polite" className="text-sm font-bold tabular-nums">
            {preencher(contador, { atual: atual + 1, total })}
          </p>
          <button
            type="button"
            className={botao}
            aria-label={anterior}
            disabled={atual === 0}
            onClick={() => irPara(atual - 1)}
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            className={botao}
            aria-label={proximo}
            disabled={atual === total - 1}
            onClick={() => irPara(atual + 1)}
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
        className="sem-barra -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-6 sm:-mx-8 sm:scroll-px-8 sm:px-8"
      >
        {children}
      </div>
    </div>
  );
}
