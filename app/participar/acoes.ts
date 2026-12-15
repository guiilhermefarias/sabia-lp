"use server";

import { formularios, type CaminhoId } from "@/content/formularios";
import {
  ehCaminho,
  errosPorCampo,
  esquemaMeta,
  esquemas,
  type Meta,
} from "@/lib/esquemas";
import { passouDoLimite, TEMPO_MINIMO_MS } from "@/lib/antirrobo";
import { banco, bancoConfigurado } from "@/lib/supabase";

// Recebe o envio de um formulário, confere tudo de novo no servidor e grava.
// Roda só no servidor: é aqui que a chave do banco é usada.

export type Resultado =
  | { ok: true }
  | { ok: false; mensagem: string; erros?: Record<string, string> };

const e = formularios.comum.erros;

const tabelas: Record<CaminhoId, string> = {
  decisao: "leads_demanda",
  conselheiro: "leads_mentor",
  empresa: "leads_empresa",
};

export async function enviarCadastro(
  caminho: string,
  valores: unknown,
  metaBruta: Meta,
): Promise<Resultado> {
  if (!ehCaminho(caminho)) return { ok: false, mensagem: e.envio };

  const meta = esquemaMeta.safeParse(metaBruta);
  if (!meta.success) return { ok: false, mensagem: e.envio };

  // Robô: preencheu o campo escondido ou enviou rápido demais.
  // Respondemos "ok" para não ensinar o robô, mas não gravamos nada.
  const rapidoDemais = Date.now() - meta.data.iniciadoEm < TEMPO_MINIMO_MS;
  if (meta.data.armadilha !== "" || rapidoDemais) return { ok: true };

  const dados = esquemas[caminho].safeParse(valores);
  if (!dados.success) {
    return { ok: false, mensagem: e.resumo, erros: errosPorCampo(dados.error) };
  }

  if (!bancoConfigurado()) return { ok: false, mensagem: e.indisponivel };

  try {
    if (await passouDoLimite()) return { ok: false, mensagem: e.excesso };

    const comum = {
      origem_cta: meta.data.origem,
      consentimento: true,
      consentimento_em: new Date().toISOString(),
      sessao_id: meta.data.sessaoId ?? null,
      utm_source: meta.data.utmSource ?? null,
      utm_medium: meta.data.utmMedium ?? null,
      utm_campaign: meta.data.utmCampaign ?? null,
      referrer: meta.data.referrer ?? null,
    };

    const { error } = await banco()
      .from(tabelas[caminho])
      .insert({ ...paraColunas(caminho, dados.data), ...comum });
    if (error) {
      console.error("Erro ao gravar cadastro:", error.message);
      return { ok: false, mensagem: e.envio };
    }

    if (caminho === "empresa") {
      const lead = dados.data as { querConversa: boolean; empresa: string; cargo: string; porte: string };
      if (lead.querConversa) await avisarGrupo(lead);
    }
    return { ok: true };
  } catch (erro) {
    console.error("Erro ao enviar cadastro:", erro);
    return { ok: false, mensagem: e.envio };
  }
}

// Nomes do formulário -> nomes das colunas no banco.
function paraColunas(caminho: CaminhoId, d: Record<string, unknown>) {
  if (caminho === "decisao") {
    return {
      nome: d.nome,
      email: d.email,
      decisao: d.decisao || null,
      categoria: d.categoria ?? null,
      decisao_agora: d.decisaoAgora,
      faixa_preco: d.faixaPreco,
    };
  }
  if (caminho === "conselheiro") {
    return {
      nome: d.nome,
      email: d.email,
      anos_experiencia: d.anosExperiencia,
      areas_vivencia: d.areasVivencia,
      situacao_atual: d.situacaoAtual,
      ja_procurado: d.jaProcurado,
      aceita_repasse: d.aceitaRepasse,
    };
  }
  return {
    nome: d.nome,
    email: d.email,
    empresa: d.empresa,
    cargo: d.cargo,
    porte: d.porte,
    num_liderancas: d.numLiderancas,
    desafio: d.desafio || null,
    quer_conversa: d.querConversa,
  };
}

// Avisa o grupo de que uma empresa pediu conversa. O aviso não leva nome
// nem e-mail: quem recebe abre o painel para ver o contato.
// Se o webhook não estiver configurado ou falhar, o cadastro continua valendo.
async function avisarGrupo(lead: { empresa: string; cargo: string; porte: string }) {
  const url = process.env.NOTIFICACAO_WEBHOOK_URL;
  if (!url) return;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        segredo: process.env.NOTIFICACAO_WEBHOOK_SEGREDO ?? "",
        tipo: "empresa_pediu_conversa",
        empresa: lead.empresa,
        cargo: lead.cargo,
        porte: lead.porte,
      }),
      signal: AbortSignal.timeout(5000),
    });
  } catch (erro) {
    console.error("Aviso ao grupo falhou:", erro);
  }
}
