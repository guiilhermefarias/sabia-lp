import { z } from "zod";
import {
  aceitesRepasse,
  anosExperiencia,
  categorias,
  faixasPreco,
  formularios,
  frequenciasProcura,
  numerosLiderancas,
  origens,
  portes,
  situacoes,
  type CaminhoId,
  type Opcao,
} from "@/content/formularios";
import { exclusao } from "@/content/exclusao";

// Regras de validação dos formulários. As mesmas regras rodam duas vezes:
// no navegador (para avisar a pessoa na hora) e no servidor (que é quem
// decide de verdade, porque o navegador pode ser burlado).

const e = formularios.comum.erros;

function valores<T extends readonly Opcao[]>(opcoes: T) {
  return opcoes.map((opcao) => opcao.valor) as [string, ...string[]];
}

const nome = z.string({ error: e.obrigatorio }).trim().min(2, e.curto).max(120, e.longo);
const email = z.string({ error: e.obrigatorio }).trim().toLowerCase().pipe(z.email(e.email).max(200, e.longo));
const textoCurto = z.string({ error: e.obrigatorio }).trim().min(2, e.curto).max(160, e.longo);
const textoLivre = z.string().trim().max(2000, e.longo).optional();
const consentimento = z.literal(true, { error: e.consentimento });
const escolha = (opcoes: readonly Opcao[]) =>
  z.enum(valores(opcoes), { error: e.escolha });

export const esquemas = {
  decisao: z.object({
    nome,
    email,
    decisao: textoLivre,
    categoria: escolha(categorias).optional(),
    decisaoAgora: z.boolean(),
    faixaPreco: escolha(faixasPreco),
    consentimento,
  }),
  conselheiro: z.object({
    nome,
    email,
    anosExperiencia: escolha(anosExperiencia),
    areasVivencia: z.array(escolha(categorias)).min(1, e.aoMenosUma),
    situacaoAtual: escolha(situacoes),
    jaProcurado: escolha(frequenciasProcura),
    aceitaRepasse: escolha(aceitesRepasse),
    consentimento,
  }),
  empresa: z.object({
    nome,
    email,
    empresa: textoCurto,
    cargo: textoCurto,
    porte: escolha(portes),
    numLiderancas: escolha(numerosLiderancas),
    desafio: textoLivre,
    querConversa: z.boolean(),
    consentimento,
  }),
} satisfies Record<CaminhoId, z.ZodType>;

// Pedido de exclusão de dados (/excluir-dados): só o e-mail e a concordância.
export const esquemaExclusao = z.object({
  email,
  consentimento: z.literal(true, { error: exclusao.erroConsentimento }),
});

// Informações que acompanham o envio, sem dado pessoal além do que a
// própria pessoa digitou no formulário.
export const esquemaMeta = z.object({
  origem: z.enum(origens).catch("direto"),
  iniciadoEm: z.number(),
  armadilha: z.string().max(200).catch(""),
  sessaoId: z.string().max(80).optional().catch(undefined),
  utmSource: z.string().max(120).optional().catch(undefined),
  utmMedium: z.string().max(120).optional().catch(undefined),
  utmCampaign: z.string().max(120).optional().catch(undefined),
  referrer: z.string().max(300).optional().catch(undefined),
});

export type Meta = z.input<typeof esquemaMeta>;

// Transforma os erros do Zod em { campo: mensagem }.
export function errosPorCampo(erro: z.ZodError): Record<string, string> {
  const saida: Record<string, string> = {};
  for (const problema of erro.issues) {
    const campo = String(problema.path[0] ?? "");
    if (campo && !saida[campo]) saida[campo] = problema.message;
  }
  return saida;
}

export function ehCaminho(valor: string): valor is CaminhoId {
  return valor === "decisao" || valor === "conselheiro" || valor === "empresa";
}
