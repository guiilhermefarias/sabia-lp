"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { enviarCadastro } from "@/app/participar/acoes";
import {
  formularios,
  type Campo,
  type CaminhoId,
} from "@/content/formularios";
import { valoresCopy } from "@/lib/dados";
import { errosPorCampo, esquemas } from "@/lib/esquemas";
import { registrarEvento } from "@/lib/eventos";
import { preencher } from "@/lib/formatar";
import { visita } from "@/lib/sessao";

type Props = {
  caminho: CaminhoId;
};

// De qual botão a pessoa veio: o "?origem=" do endereço. É lido no navegador
// porque a página do formulário é gerada uma vez só, igual para todos.
function lerOrigem(): string {
  return new URLSearchParams(window.location.search).get("origem") ?? "direto";
}

const entrada =
  "border-linha focus:border-petroleo mt-2 w-full rounded-2xl border-2 bg-white px-4 py-3";

// Um formulário genérico: desenha os campos descritos em
// content/formularios.ts, confere as respostas e envia ao servidor.
export function Formulario({ caminho }: Props) {
  const config = formularios[caminho];
  const comum = formularios.comum;
  const campos = config.campos as readonly Campo[];
  const router = useRouter();
  const [erros, setErros] = useState<Record<string, string>>({});
  const [mensagem, setMensagem] = useState("");
  const [enviando, setEnviando] = useState(false);
  const iniciadoEm = useRef(Date.now());
  const comecou = useRef(false);

  function aoComecar() {
    if (comecou.current) return;
    comecou.current = true;
    registrarEvento("form_start", { caminho, origem: lerOrigem() });
  }

  // Lê o formulário e monta as respostas no formato que as regras esperam.
  function lerRespostas(dados: FormData): Record<string, unknown> {
    const respostas: Record<string, unknown> = {
      consentimento: dados.get("consentimento") === "on",
    };
    for (const campo of campos) {
      if (campo.tipo === "caixa") {
        respostas[campo.nome] = dados.get(campo.nome) === "on";
      } else if (campo.tipo === "varias") {
        respostas[campo.nome] = dados.getAll(campo.nome);
      } else {
        const valor = String(dados.get(campo.nome) ?? "").trim();
        respostas[campo.nome] = valor === "" ? undefined : valor;
      }
    }
    return respostas;
  }

  async function aoEnviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const dados = new FormData(evento.currentTarget);
    const origem = lerOrigem();
    const respostas = lerRespostas(dados);

    const conferido = esquemas[caminho].safeParse(respostas);
    if (!conferido.success) {
      const novos = errosPorCampo(conferido.error);
      setErros(novos);
      setMensagem(comum.erros.resumo);
      registrarEvento("form_error", { caminho, campos: Object.keys(novos).join(",") });
      // Leva o foco ao primeiro campo com problema.
      const primeiro = Object.keys(novos)[0];
      evento.currentTarget
        .querySelector<HTMLElement>(`[name="${primeiro}"]`)
        ?.focus();
      return;
    }

    setErros({});
    setMensagem("");
    setEnviando(true);
    registrarEvento("form_submit", { caminho, origem });
    const v = visita();
    const resultado = await enviarCadastro(caminho, respostas, {
      origem: origem as never,
      iniciadoEm: iniciadoEm.current,
      armadilha: String(dados.get("site") ?? ""),
      sessaoId: v.sessaoId,
      utmSource: v.utmSource,
      utmMedium: v.utmMedium,
      utmCampaign: v.utmCampaign,
      referrer: v.referrer,
    });
    if (resultado.ok) {
      registrarEvento("form_success", { caminho, origem });
      router.push(`/obrigado/${caminho}`);
      return;
    }
    setEnviando(false);
    setErros(resultado.erros ?? {});
    setMensagem(resultado.mensagem);
    registrarEvento("form_error", { caminho, campos: "servidor" });
  }

  return (
    <form noValidate onSubmit={aoEnviar} onFocus={aoComecar} className="space-y-7">
      {campos.map((campo) => (
        <CampoDoFormulario
          key={campo.nome}
          campo={campo}
          erro={erros[campo.nome]}
          caminho={caminho}
        />
      ))}

      {/* Armadilha para robôs: escondida de pessoas e de leitores de tela. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          {comum.armadilha}
          <input type="text" name="site" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            name="consentimento"
            aria-invalid={Boolean(erros.consentimento)}
            aria-describedby={erros.consentimento ? "erro-consentimento" : undefined}
            className="accent-petroleo mt-1 h-6 w-6 shrink-0"
          />
          <span>
            {comum.consentimento.antes}
            {/* Nova aba: a pessoa lê o aviso sem perder o que já preencheu. */}
            <a
              href="/privacidade"
              target="_blank"
              rel="noopener"
              className="text-petroleo font-bold underline"
            >
              {comum.consentimento.link}
              <span className="sr-only"> {comum.consentimento.novaAba}</span>
            </a>
            {comum.consentimento.depois}
          </span>
        </label>
        {erros.consentimento ? (
          <Erro id="erro-consentimento">{erros.consentimento}</Erro>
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
        {enviando ? comum.enviando : config.enviar}
      </button>
      <p className="text-tinta-suave text-sm font-medium">{comum.semCobranca}</p>
    </form>
  );
}

function Erro({ id, children }: { id: string; children: string }) {
  return (
    <p id={id} className="mt-2 text-sm font-bold text-[#a3261b]">
      {children}
    </p>
  );
}

function CampoDoFormulario({
  campo,
  erro,
  caminho,
}: {
  campo: Campo;
  erro?: string;
  caminho: CaminhoId;
}) {
  const comum = formularios.comum;
  const id = `${caminho}-${campo.nome}`;
  const idErro = `${id}-erro`;
  const idAjuda = `${id}-ajuda`;
  const rotulo = preencher(campo.rotulo, valoresCopy);
  const ajuda = campo.ajuda ? preencher(campo.ajuda, valoresCopy) : undefined;
  const descritoPor =
    [ajuda ? idAjuda : null, erro ? idErro : null].filter(Boolean).join(" ") ||
    undefined;
  const obrigatorio = campo.tipo !== "caixa" && campo.obrigatorio === true;
  const sufixo =
    campo.tipo === "caixa" || obrigatorio ? null : (
      <span className="text-tinta-suave font-medium"> ({comum.opcional})</span>
    );

  if (campo.tipo === "caixa") {
    return (
      <label className="bg-superficie flex cursor-pointer items-center gap-3 rounded-2xl p-4 font-semibold">
        <input
          type="checkbox"
          name={campo.nome}
          className="accent-petroleo h-6 w-6 shrink-0"
        />
        {rotulo}
      </label>
    );
  }

  if (campo.tipo === "escolha" || campo.tipo === "varias") {
    const tipo = campo.tipo === "escolha" ? "radio" : "checkbox";
    return (
      <fieldset aria-describedby={descritoPor}>
        <legend className="text-lg font-bold">
          {rotulo}
          {sufixo}
        </legend>
        {ajuda ? (
          <p id={idAjuda} className="text-tinta-suave mt-1 text-sm">
            {ajuda}
          </p>
        ) : null}
        <div className="mt-3 flex flex-wrap gap-2">
          {campo.opcoes.map((opcao) => (
            <label
              key={opcao.valor}
              className="border-linha has-checked:border-petroleo has-checked:bg-petroleo has-focus-visible:outline-petroleo inline-flex min-h-[48px] cursor-pointer items-center rounded-full border-2 bg-white px-4 font-semibold has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2"
            >
              <input
                type={tipo}
                name={campo.nome}
                value={opcao.valor}
                className="sr-only"
              />
              {opcao.texto}
            </label>
          ))}
        </div>
        {erro ? <Erro id={idErro}>{erro}</Erro> : null}
      </fieldset>
    );
  }

  const comuns = {
    id,
    name: campo.nome,
    required: obrigatorio,
    "aria-invalid": Boolean(erro),
    "aria-describedby": descritoPor,
    className: entrada,
  };
  return (
    <div>
      <label htmlFor={id} className="text-lg font-bold">
        {rotulo}
        {sufixo}
      </label>
      {ajuda ? (
        <p id={idAjuda} className="text-tinta-suave mt-1 text-sm">
          {ajuda}
        </p>
      ) : null}
      {campo.tipo === "area" ? (
        <textarea {...comuns} rows={5} />
      ) : (
        <input
          {...comuns}
          type={campo.tipo === "email" ? "email" : "text"}
          autoComplete={campo.autocompletar}
        />
      )}
      {erro ? <Erro id={idErro}>{erro}</Erro> : null}
    </div>
  );
}
