"use server";

import { z } from "zod";
import { origensExclusao } from "@/content/exclusao";
import { formularios } from "@/content/formularios";
import { passouDoLimite, TEMPO_MINIMO_MS } from "@/lib/antirrobo";
import { errosPorCampo, esquemaExclusao } from "@/lib/esquemas";
import { banco, bancoConfigurado } from "@/lib/supabase";

// Registra um pedido de exclusão de dados. Não apaga nada: o pedido fica na
// tabela pedidos_exclusao e uma pessoa do grupo confere antes de excluir.
// A resposta é sempre a mesma, exista ou não cadastro com o e-mail, para
// não revelar quem está na base.

export type ResultadoExclusao =
  | { ok: true }
  | { ok: false; mensagem: string; erros?: Record<string, string> };

const e = formularios.comum.erros;

const esquemaMetaExclusao = z.object({
  origem: z.enum(origensExclusao).catch("direto"),
  iniciadoEm: z.number(),
  armadilha: z.string().max(200).catch(""),
});

export async function pedirExclusao(
  valores: unknown,
  metaBruta: z.input<typeof esquemaMetaExclusao>,
): Promise<ResultadoExclusao> {
  const meta = esquemaMetaExclusao.safeParse(metaBruta);
  if (!meta.success) return { ok: false, mensagem: e.envio };

  // Robô: respondemos "ok" para não ensinar o robô, mas não gravamos nada.
  const rapidoDemais = Date.now() - meta.data.iniciadoEm < TEMPO_MINIMO_MS;
  if (meta.data.armadilha !== "" || rapidoDemais) return { ok: true };

  const dados = esquemaExclusao.safeParse(valores);
  if (!dados.success) {
    return { ok: false, mensagem: e.resumo, erros: errosPorCampo(dados.error) };
  }

  if (!bancoConfigurado()) return { ok: false, mensagem: e.indisponivel };

  try {
    if (await passouDoLimite()) return { ok: false, mensagem: e.excesso };

    const { error } = await banco()
      .from("pedidos_exclusao")
      .insert({ email: dados.data.email, origem: meta.data.origem });
    if (error) {
      console.error("Erro ao gravar pedido de exclusão:", error.message);
      return { ok: false, mensagem: e.envio };
    }

    await avisarGrupo();
    return { ok: true };
  } catch (erro) {
    console.error("Erro ao pedir exclusão:", erro);
    return { ok: false, mensagem: e.envio };
  }
}

// Avisa o grupo de que chegou um pedido. O aviso não leva o e-mail de quem
// pediu: quem recebe abre a tabela pedidos_exclusao para ver.
// Usa o mesmo webhook dos leads de empresa. Se ele não estiver configurado
// ou falhar, o pedido continua registrado.
async function avisarGrupo() {
  const url = process.env.NOTIFICACAO_WEBHOOK_URL;
  if (!url) return;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        segredo: process.env.NOTIFICACAO_WEBHOOK_SEGREDO ?? "",
        tipo: "pedido_exclusao",
      }),
      signal: AbortSignal.timeout(5000),
    });
  } catch (erro) {
    console.error("Aviso ao grupo falhou:", erro);
  }
}
