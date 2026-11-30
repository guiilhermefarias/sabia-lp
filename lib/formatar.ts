// 87.5 -> "87,5%"
export function formatarPercentual(valor: number): string {
  return (
    valor.toLocaleString("pt-BR", {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }) + "%"
  );
}

// Troca trechos entre chaves pelo valor correspondente.
// preencher("Base: {n}", { n: 24 }) -> "Base: 24"
export function preencher(
  texto: string,
  valores: Record<string, string | number>,
): string {
  return texto.replace(/\{(\w+)\}/g, (trecho, chave: string) =>
    chave in valores ? String(valores[chave]) : trecho,
  );
}

export const emDesenvolvimento = process.env.NODE_ENV === "development";
