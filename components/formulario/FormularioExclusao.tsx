"use client";

import { useRef, useState, type FormEvent } from "react";
import { pedirExclusao } from "@/app/excluir-dados/acoes";
import { exclusao } from "@/content/exclusao";
import { formularios } from "@/content/formularios";
import { errosPorCampo, esquemaExclusao } from "@/lib/esquemas";

// Formulário de pedido de exclusão: um campo (e-mail) e a concordância.
// Depois do envio, mostra a confirmação no mesmo lugar.
export function FormularioExclusao() {
  const comum = formularios.comum;
  const [erros, setErros] = useState<Record<string, string>>({});
  const [mensagem, setMensagem] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [recebido, setRecebido] = useState(false);
  const iniciadoEm = useRef(Date.now());

  async function aoEnviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const dados = new FormData(formulario);
    const respostas = {
      email: String(dados.get("email") ?? "").trim() || undefined,
      consentimento: dados.get("consentimento") === "on",
    };

    const conferido = esquemaExclusao.safeParse(respostas);
    if (!conferido.success) {
      const novos = errosPorCampo(conferido.error);
      setErros(novos);
      setMensagem(comum.erros.resumo);
      formulario
        .querySelector<HTMLElement>(`[name="${Object.keys(novos)[0]}"]`)
        ?.focus();
      return;
    }

    setErros({});
    setMensagem("");
    setEnviando(true);
    const origem =
      new URLSearchParams(window.location.search).get("origem") ?? "direto";
    const resultado = await pedirExclusao(respostas, {
      origem: origem as never,
      iniciadoEm: iniciadoEm.current,
      armadilha: String(dados.get("site") ?? ""),
    });
    setEnviando(false);
    if (resultado.ok) {
      setRecebido(true);
      return;
    }
    setErros(resultado.erros ?? {});
    setMensagem(resultado.mensagem);
  }

  if (recebido) {
    return (
      <div role="status">
        <h2 className="text-2xl font-extrabold tracking-tight">
          {exclusao.recebido.titulo}
        </h2>
        <p className="mt-3 text-lg">{exclusao.recebido.texto}</p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={aoEnviar} className="space-y-7">
      <div>
        <label htmlFor="exclusao-email" className="text-lg font-bold">
          {exclusao.campo}
        </label>
        <input
          id="exclusao-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={Boolean(erros.email)}
          aria-describedby={erros.email ? "exclusao-email-erro" : undefined}
          className="border-linha focus:border-petroleo mt-2 w-full rounded-2xl border-2 bg-white px-4 py-3"
        />
        {erros.email ? (
          <p id="exclusao-email-erro" className="mt-2 text-sm font-bold text-[#a3261b]">
            {erros.email}
          </p>
        ) : null}
      </div>

      {/* Armadilha para robôs: escondida de pessoas e de leitores de tela. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          {exclusao.armadilha}
          <input type="text" name="site" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            name="consentimento"
            aria-invalid={Boolean(erros.consentimento)}
            aria-describedby={
              erros.consentimento ? "exclusao-consentimento-erro" : undefined
            }
            className="accent-petroleo mt-1 h-6 w-6 shrink-0"
          />
          <span>{exclusao.consentimento}</span>
        </label>
        {erros.consentimento ? (
          <p
            id="exclusao-consentimento-erro"
            className="mt-2 text-sm font-bold text-[#a3261b]"
          >
            {erros.consentimento}
          </p>
        ) : null}
      </div>

      <p role="alert" className="min-h-6 font-bold text-[#a3261b]">
        {mensagem}
      </p>

      <button
        type="submit"
        disabled={enviando}
        className="bg-petroleo enabled:hover:bg-petroleo-escuro inline-flex min-h-[52px] w-full items-center justify-center rounded-full px-7 text-lg font-bold text-white transition-colors disabled:opacity-60 sm:w-auto"
      >
        {enviando ? exclusao.enviando : exclusao.enviar}
      </button>
    </form>
  );
}
