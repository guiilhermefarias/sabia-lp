import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Conexão com o banco, usada só no servidor. A chave "service_role" dá
// acesso total e por isso nunca pode chegar ao navegador: a linha
// "server-only" acima faz o build falhar se alguém importar isto no cliente.
let cliente: SupabaseClient | null = null;

export function bancoConfigurado(): boolean {
  return Boolean(
    process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY,
  );
}

export function banco(): SupabaseClient {
  if (!bancoConfigurado()) {
    throw new Error("Faltam SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY.");
  }
  if (!cliente) {
    cliente = createClient(
      process.env.SUPABASE_URL as string,
      process.env.SUPABASE_SERVICE_ROLE_KEY as string,
      { auth: { persistSession: false, autoRefreshToken: false } },
    );
  }
  return cliente;
}
