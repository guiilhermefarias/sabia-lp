import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { site } from "@/content/site";
import { banco } from "@/lib/supabase";

// Proteção contra envios em massa, usada por todos os formulários.
// Guarda só um código embaralhado do IP, nunca o IP, e apaga os códigos
// antigos a cada envio (prazo em content/site.ts).

const LIMITE_POR_HORA = 5;
export const TEMPO_MINIMO_MS = 3000;

async function ipEmbaralhado(): Promise<string> {
  const cabecalhos = await headers();
  const ip =
    cabecalhos.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "desconhecido";
  const sal = process.env.RATE_LIMIT_SALT ?? "";
  return createHash("sha256").update(`${sal}:${ip}`).digest("hex");
}

// Devolve true se este IP já enviou demais na última hora.
// Se não passou do limite, registra o envio atual.
export async function passouDoLimite(): Promise<boolean> {
  const agora = Date.now();
  const validade = site.privacidade.horasCodigoIp * 60 * 60 * 1000;
  await banco()
    .from("limites_envio")
    .delete()
    .lt("criado_em", new Date(agora - validade).toISOString());

  const ipHash = await ipEmbaralhado();
  const { count } = await banco()
    .from("limites_envio")
    .select("id", { count: "exact", head: true })
    .eq("ip_hash", ipHash)
    .gte("criado_em", new Date(agora - 60 * 60 * 1000).toISOString());
  if ((count ?? 0) >= LIMITE_POR_HORA) return true;
  await banco().from("limites_envio").insert({ ip_hash: ipHash });
  return false;
}
