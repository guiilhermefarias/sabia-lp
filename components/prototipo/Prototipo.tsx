"use client";

import { useEffect, useReducer, useRef, type KeyboardEvent } from "react";
import { prototipo } from "@/content/prototipo";
import { registrarEvento } from "@/lib/eventos";
import { preencher } from "@/lib/formatar";
import {
  estadoInicial,
  reduzir,
  totalDeTelas,
  type Perspectiva,
} from "@/components/prototipo/machine";
import { TelasAconselha } from "@/components/prototipo/TelasAconselha";
import { TelasDecide } from "@/components/prototipo/TelasDecide";

const lados: Perspectiva[] = ["decide", "aconselha"];

// Moldura do protótipo: alternador de lado, lista de telas, o "aparelho"
// com a tela atual e os botões de voltar e recomeçar.
// Nada aqui faz chamada de rede: é uma simulação dentro do navegador.
export function Prototipo() {
  const [estado, despachar] = useReducer(reduzir, estadoInicial);
  const { perspectiva, passo, iniciado } = estado;
  const total = totalDeTelas[perspectiva];
  const nomes = prototipo[perspectiva].passos;
  const aparelho = useRef<HTMLDivElement>(null);
  const tela = useRef<HTMLDivElement>(null);

  // Guarda o estado mais recente para o aviso de abandono, ao sair da página.
  const recente = useRef(estado);
  recente.current = estado;

  // Medição e foco: a cada mudança de tela depois da primeira interação.
  const jaIniciou = useRef(false);
  useEffect(() => {
    if (!iniciado) return;
    if (!jaIniciou.current) {
      jaIniciou.current = true;
      registrarEvento("prototipo_inicio", { perspectiva });
    }
    registrarEvento("prototipo_passo", { perspectiva, passo: passo + 1 });
    if (passo === totalDeTelas[perspectiva] - 1) {
      registrarEvento("prototipo_conclusao", { perspectiva });
    }
    tela.current?.scrollTo({ top: 0 });
    tela.current
      ?.querySelector<HTMLElement>("[data-titulo-tela]")
      ?.focus({ preventScroll: true });
  }, [iniciado, perspectiva, passo]);

  useEffect(() => {
    const aoSair = () => {
      const atual = recente.current;
      const concluiu = atual.passo === totalDeTelas[atual.perspectiva] - 1;
      if (atual.iniciado && !concluiu) {
        registrarEvento("prototipo_abandono", {
          perspectiva: atual.perspectiva,
          ultimo_passo: atual.passo + 1,
        });
      }
    };
    window.addEventListener("pagehide", aoSair);
    return () => window.removeEventListener("pagehide", aoSair);
  }, []);

  function trocarLado(para: Perspectiva) {
    if (para === perspectiva) return;
    registrarEvento("prototipo_troca_lado", { de: perspectiva, para });
    despachar({ tipo: "trocarLado", para });
  }

  // Setas navegam e Escape tira o foco do protótipo. Dentro de um campo de
  // texto as setas continuam movendo o cursor.
  function aoTeclar(evento: KeyboardEvent<HTMLDivElement>) {
    const alvo = evento.target as HTMLElement;
    const emCampo = ["TEXTAREA", "INPUT", "SELECT"].includes(alvo.tagName);
    if (evento.key === "Escape") {
      (document.activeElement as HTMLElement | null)?.blur();
      return;
    }
    if (emCampo) return;
    if (evento.key === "ArrowRight") despachar({ tipo: "avancar" });
    if (evento.key === "ArrowLeft") despachar({ tipo: "voltar" });
  }

  const avancar = () => despachar({ tipo: "avancar" });
  const reiniciar = () => despachar({ tipo: "reiniciar" });
  const aoClicarCta = () =>
    registrarEvento("prototipo_cta_click", { perspectiva });

  const botaoRodape =
    "enabled:hover:bg-petroleo-claro inline-flex min-h-[44px] items-center rounded-full px-4 font-bold transition-colors disabled:opacity-30";

  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <div
      role="group"
      aria-label={prototipo.regiao}
      onKeyDown={aoTeclar}
      className="grid items-start gap-8 lg:grid-cols-[1fr_420px] lg:gap-14"
    >
      <div>
        <div
          role="group"
          aria-label={prototipo.rotuloLados}
          className="bg-superficie inline-flex w-full flex-col gap-1 rounded-3xl p-1.5 sm:w-auto sm:flex-row sm:rounded-full"
        >
          {lados.map((lado) => (
            <button
              key={lado}
              type="button"
              aria-pressed={perspectiva === lado}
              onClick={() => trocarLado(lado)}
              className={`min-h-[48px] rounded-full px-5 font-bold transition-colors ${
                perspectiva === lado
                  ? "bg-petroleo text-white"
                  : "hover:bg-white"
              }`}
            >
              {prototipo.lados[lado]}
            </button>
          ))}
        </div>

        {/* Lista das telas: só em telas largas. No celular, o aparelho basta. */}
        <nav aria-label={prototipo.controles.passos} className="mt-8 hidden lg:block">
          <ol className="space-y-1">
            {nomes.map((nome, indice) => {
              const atual = indice === passo;
              return (
                <li key={nome}>
                  <button
                    type="button"
                    aria-current={atual ? "step" : undefined}
                    onClick={() => despachar({ tipo: "irPara", passo: indice })}
                    className={`flex min-h-[52px] w-full items-center gap-4 rounded-2xl px-4 text-left text-lg transition-colors ${
                      atual
                        ? "shadow-cartao bg-white font-extrabold"
                        : "hover:bg-superficie font-semibold"
                    }`}
                  >
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${
                        atual
                          ? "bg-petroleo text-white"
                          : indice < passo
                            ? "bg-petroleo-claro text-petroleo"
                            : "bg-superficie text-tinta-suave"
                      }`}
                    >
                      {indice + 1}
                    </span>
                    {nome}
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <p className="bg-petroleo-claro text-petroleo mt-8 rounded-2xl px-4 py-3 text-sm font-bold">
          {prototipo.selo}
        </p>
        <p className="text-tinta-suave mt-3 hidden text-sm lg:block">
          {prototipo.controles.teclado}
        </p>
      </div>

      {/* O "aparelho". No celular ocupa a largura toda, sem moldura. */}
      <div
        ref={aparelho}
        className="shadow-cartao lg:border-tinta flex flex-col overflow-hidden rounded-3xl bg-white lg:h-[720px] lg:rounded-[2.75rem] lg:border-[10px]"
      >
        <div className="border-linha border-b px-5 pt-4 pb-3">
          <p aria-live="polite" className="text-sm font-bold">
            {preencher(prototipo.controles.progresso, {
              atual: passo + 1,
              total,
            })}
            <span className="text-tinta-suave font-semibold"> · {nomes[passo]}</span>
          </p>
          <div aria-hidden="true" className="mt-2 flex gap-1">
            {nomes.map((nome, indice) => (
              <span
                key={nome}
                className={`h-1.5 flex-1 rounded-full ${
                  indice <= passo ? "bg-petroleo" : "bg-linha"
                }`}
              />
            ))}
          </div>
        </div>

        {/* A chave troca a tela inteira, para cada uma começar do zero. */}
        <div ref={tela} className="flex-1 overflow-y-auto p-5">
          {perspectiva === "decide" ? (
            <TelasDecide
              key={`decide-${passo === 0 ? "inicio" : "andamento"}`}
              passo={passo}
              avancar={avancar}
              reiniciar={reiniciar}
              aoClicarCta={aoClicarCta}
            />
          ) : (
            <TelasAconselha
              passo={passo}
              avancar={avancar}
              aoClicarCta={aoClicarCta}
            />
          )}
        </div>

        <div className="border-linha flex items-center justify-between border-t px-3 py-2">
          <button
            type="button"
            className={botaoRodape}
            disabled={passo === 0}
            onClick={() => despachar({ tipo: "voltar" })}
          >
            <span aria-hidden="true" className="mr-2">
              ←
            </span>
            {prototipo.controles.voltar}
          </button>
          <button
            type="button"
            className={botaoRodape}
            disabled={passo === 0}
            onClick={reiniciar}
          >
            {prototipo.controles.reiniciar}
          </button>
        </div>
      </div>
    </div>
  );
}
